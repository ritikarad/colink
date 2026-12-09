import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { newId } from "@/shared/domain/id";
import type { Database } from "@/shared/infrastructure/db/database";
import type { BreachedPasswordChecker } from "../application/breached-password-checker";
import type { EmailSender } from "../application/email-sender";
import type { ValidateSignUp } from "../application/validate-sign-up";
import {
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  PasswordPolicy,
} from "../domain/password-policy";
import * as tables from "./schema";

export interface AuthConfig {
  db: Database;
  secret: string;
  baseURL: string;
  validateSignUp: ValidateSignUp;
  breachedPasswords: BreachedPasswordChecker;
  emailSender: EmailSender;
  requireEmailVerification?: boolean;
  rateLimit?: boolean;
}

/**
 * Email + password authentication (plan ADR-004). Domain policies run server-side in a
 * before-hook, so the rules hold no matter which client calls the endpoint.
 */
export function createAuth(config: AuthConfig) {
  return betterAuth({
    secret: config.secret,
    baseURL: config.baseURL,
    database: drizzleAdapter(config.db, {
      provider: "pg",
      schema: {
        user: tables.user,
        session: tables.session,
        account: tables.account,
        verification: tables.verification,
        rateLimit: tables.rateLimit,
      },
    }),
    advanced: {
      database: { generateId: () => newId() },
      useSecureCookies: config.baseURL.startsWith("https"),
    },
    user: {
      additionalFields: {
        role: { type: "string", required: false, defaultValue: "member", input: false },
      },
      deleteUser: { enabled: true },
    },
    emailAndPassword: {
      enabled: true,
      minPasswordLength: MIN_PASSWORD_LENGTH,
      maxPasswordLength: MAX_PASSWORD_LENGTH,
      requireEmailVerification: config.requireEmailVerification ?? true,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) =>
        config.emailSender.send({
          to: user.email,
          subject: "Reset your CoLink password",
          text: `Open this link to choose a new password: ${url}`,
        }),
    },
    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ user, url }) =>
        config.emailSender.send({
          to: user.email,
          subject: "Verify your CoLink email",
          text: `Open this link to verify your email: ${url}`,
        }),
    },
    rateLimit: {
      enabled: config.rateLimit ?? true,
      storage: "database",
      window: 60,
      max: 100,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
        "/sign-up/email": { window: 60, max: 5 },
        "/request-password-reset": { window: 300, max: 3 },
      },
    },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path === "/sign-up/email") {
          const result = await config.validateSignUp(
            String(ctx.body?.email ?? ""),
            String(ctx.body?.password ?? ""),
          );
          if (!result.ok) throw refusal(result.error.field, result.error.message);
        }
        if (ctx.path === "/reset-password") {
          const password = String(ctx.body?.newPassword ?? "");
          const shape = PasswordPolicy.check(password);
          if (!shape.ok) throw refusal("password", shape.error.message);
          if (await config.breachedPasswords.isBreached(password)) {
            throw refusal("password", PasswordPolicy.breached().message);
          }
        }
      }),
    },
  });
}

export type Auth = ReturnType<typeof createAuth>;

const refusal = (field: string, message: string) =>
  new APIError("UNPROCESSABLE_ENTITY", { message, code: "VALIDATION", field });
