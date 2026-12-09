import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { makeDeleteAccount } from "@/contexts/identity/application/delete-account";
import { makeGetMe } from "@/contexts/identity/application/get-me";
import { makeValidateSignUp } from "@/contexts/identity/application/validate-sign-up";
import { EmailDomainPolicy } from "@/contexts/identity/domain/email-domain-policy";
import { type Auth, createAuth } from "@/contexts/identity/infrastructure/auth";
import { createAccountDirectory } from "@/contexts/identity/infrastructure/drizzle-account-directory";
import { createSessionResolver } from "@/contexts/identity/infrastructure/session-resolver";
import { createRouteFactory } from "@/shared/http/define-route";
import type { Database } from "@/shared/infrastructure/db/database";
import { createTestDb } from "../support/test-db";

const BASE = "http://localhost:3000";
const PASSWORD = "orbit-of-colleagues";
const sent: { to: string; subject: string; text: string }[] = [];

let db: Database;
let close: () => Promise<void>;
let auth: Auth;

function buildAuth(breached = false, requireEmailVerification = false): Auth {
  const breachedPasswords = { isBreached: async () => breached };
  return createAuth({
    db,
    secret: "test-secret-test-secret-test-secret-123",
    baseURL: BASE,
    breachedPasswords,
    validateSignUp: makeValidateSignUp({
      emailPolicy: EmailDomainPolicy.of(["copointai.com"]),
      breachedPasswords,
    }),
    emailSender: { send: async (message) => void sent.push(message) },
    requireEmailVerification,
    rateLimit: false,
  });
}

const call = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  auth.handler(
    new Request(`${BASE}/api/auth${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: BASE, ...headers },
      body: JSON.stringify(body),
    }),
  );

const must = <T>(value: T | null | undefined): T => {
  if (value == null) throw new Error("Expected a session");
  return value;
};

const cookieFrom = (res: Response) => (res.headers.get("set-cookie") ?? "").split(";")[0] ?? "";

beforeEach(async () => {
  ({ db, close } = await createTestDb());
  sent.length = 0;
  auth = buildAuth();
});
afterEach(async () => close());

describe("identity: sign up and log in (S1, ID-FR-1..3)", () => {
  it("signs up a CoPoint email, then logs in and resolves the actor", async () => {
    const signUp = await call("/sign-up/email", {
      email: "nisha@copointai.com",
      password: PASSWORD,
      name: "Nisha",
    });
    expect(signUp.status).toBe(200);

    const logIn = await call("/sign-in/email", {
      email: "nisha@copointai.com",
      password: PASSWORD,
    });
    expect(logIn.status).toBe(200);

    const resolve = createSessionResolver(() => auth);
    const actor = await resolve(
      new Request(`${BASE}/api/me`, { headers: { cookie: cookieFrom(logIn) } }),
    );
    expect(actor?.isAdmin).toBe(false);

    const me = await makeGetMe(createAccountDirectory(db))(must(actor));
    expect(me).toMatchObject({ email: "nisha@copointai.com", name: "Nisha", isAdmin: false });
  });

  it("refuses a non-CoPoint email with a fix-it message", async () => {
    const res = await call("/sign-up/email", {
      email: "nisha@gmail.com",
      password: PASSWORD,
      name: "Nisha",
    });
    expect(res.status).toBe(422);
    expect((await res.json()).message).toMatch(/CoPoint work email/);
  });

  it("refuses a short password", async () => {
    const res = await call("/sign-up/email", {
      email: "nisha@copointai.com",
      password: "short",
      name: "Nisha",
    });
    expect(res.status).toBe(422);
  });

  it("refuses a breached password", async () => {
    auth = buildAuth(true);
    const res = await call("/sign-up/email", {
      email: "nisha@copointai.com",
      password: PASSWORD,
      name: "Nisha",
    });
    expect(res.status).toBe(422);
    expect((await res.json()).message).toMatch(/known data breach/);
  });

  it("ignores a client attempt to sign up as admin", async () => {
    await call("/sign-up/email", {
      email: "eve@copointai.com",
      password: PASSWORD,
      name: "Eve",
      role: "admin",
    });
    const logIn = await call("/sign-in/email", { email: "eve@copointai.com", password: PASSWORD });
    const actor = await createSessionResolver(() => auth)(
      new Request(`${BASE}/api/me`, { headers: { cookie: cookieFrom(logIn) } }),
    );
    expect(actor?.isAdmin ?? false).toBe(false);
  });

  it("sends a verification email and blocks log-in until verified (ID-FR-4)", async () => {
    auth = buildAuth(false, true);
    await call("/sign-up/email", {
      email: "nisha@copointai.com",
      password: PASSWORD,
      name: "Nisha",
    });
    expect(sent.some((m) => m.subject === "Verify your CoLink email")).toBe(true);
    const logIn = await call("/sign-in/email", {
      email: "nisha@copointai.com",
      password: PASSWORD,
    });
    expect(logIn.status).toBe(403);
  });
});

describe("/api/me through defineRoute", () => {
  it("returns 401 without a session", async () => {
    const route = createRouteFactory(createSessionResolver(() => auth))({
      auth: "member",
      handler: async ({ actor }) => makeGetMe(createAccountDirectory(db))(actor),
    });
    expect((await route(new Request(`${BASE}/api/me`))).status).toBe(401);
  });
});

describe("delete account (ID-FR-6)", () => {
  it("removes the account and ends its sessions", async () => {
    await call("/sign-up/email", {
      email: "nisha@copointai.com",
      password: PASSWORD,
      name: "Nisha",
    });
    const logIn = await call("/sign-in/email", {
      email: "nisha@copointai.com",
      password: PASSWORD,
    });
    const resolve = createSessionResolver(() => auth);
    const request = () => new Request(`${BASE}/api/me`, { headers: { cookie: cookieFrom(logIn) } });
    const actor = await resolve(request());
    await makeDeleteAccount(createAccountDirectory(db))(must(actor));
    expect(await resolve(request())).toBeNull();
    await expect(makeGetMe(createAccountDirectory(db))(must(actor))).rejects.toThrow(
      "Account was not found.",
    );
  });
});
