import { db } from "@/shared/infrastructure/db/client";
import { env, parseList } from "@/shared/infrastructure/env";
import { makeDeleteAccount } from "../application/delete-account";
import { makeGetMe } from "../application/get-me";
import { makeValidateSignUp } from "../application/validate-sign-up";
import { EmailDomainPolicy } from "../domain/email-domain-policy";
import { type Auth, createAuth } from "./auth";
import { consoleEmailSender } from "./console-email-sender";
import { createAccountDirectory } from "./drizzle-account-directory";
import { createHibpChecker } from "./hibp-checker";
import { createSessionResolver } from "./session-resolver";

/**
 * Identity composition root: the only file presentation code imports from this context's
 * infrastructure (rule:colink.presentation-thin). Built lazily so `next build` needs no secrets.
 */
let auth: Auth | undefined;

export function getAuth(): Auth {
  if (!auth) {
    const config = env();
    const breachedPasswords = createHibpChecker();
    auth = createAuth({
      db: db(),
      secret: config.BETTER_AUTH_SECRET,
      baseURL: config.BETTER_AUTH_URL,
      breachedPasswords,
      validateSignUp: makeValidateSignUp({
        emailPolicy: EmailDomainPolicy.of(parseList(config.ALLOWED_EMAIL_DOMAINS)),
        breachedPasswords,
      }),
      emailSender: consoleEmailSender,
    });
  }
  return auth;
}

export const resolveActor = createSessionResolver(getAuth);

export const identity = {
  getMe: (...args: Parameters<ReturnType<typeof makeGetMe>>) =>
    makeGetMe(createAccountDirectory(db()))(...args),
  deleteAccount: (...args: Parameters<ReturnType<typeof makeDeleteAccount>>) =>
    makeDeleteAccount(createAccountDirectory(db()))(...args),
};
