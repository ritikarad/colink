import { describe, expect, it } from "vitest";
import { EmailDomainPolicy } from "../domain/email-domain-policy";
import { makeValidateSignUp } from "./validate-sign-up";

const build = (breached: boolean) =>
  makeValidateSignUp({
    emailPolicy: EmailDomainPolicy.of(["copointai.com"]),
    breachedPasswords: { isBreached: async () => breached },
  });

describe("validateSignUp", () => {
  it("accepts a CoPoint email with a long, unbreached password", async () => {
    const r = await build(false)("Nisha@copointai.com", "orbit-of-colleagues");
    expect(r).toEqual({ ok: true, value: { email: "nisha@copointai.com" } });
  });

  it("refuses a non-CoPoint email before checking the password", async () => {
    const r = await build(true)("nisha@gmail.com", "short");
    expect(!r.ok && r.error.field).toBe("email");
  });

  it("refuses a breached password", async () => {
    const r = await build(true)("nisha@copointai.com", "password1234");
    expect(!r.ok && r.error.message).toMatch(/known data breach/);
  });
});
