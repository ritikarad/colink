import type { ValidationFailed } from "@/shared/domain/errors";
import { err, ok, type Result } from "@/shared/domain/result";
import type { EmailDomainPolicy } from "../domain/email-domain-policy";
import { PasswordPolicy } from "../domain/password-policy";
import type { BreachedPasswordChecker } from "./breached-password-checker";

export interface ValidateSignUpDeps {
  emailPolicy: EmailDomainPolicy;
  breachedPasswords: BreachedPasswordChecker;
}

/** Use case: may this email + password create an account? (uc:identity.sign-up, ID-FR-1, ID-FR-3) */
export function makeValidateSignUp({ emailPolicy, breachedPasswords }: ValidateSignUpDeps) {
  return async function validateSignUp(
    email: string,
    password: string,
  ): Promise<Result<{ email: string }, ValidationFailed>> {
    const emailResult = emailPolicy.check(email);
    if (!emailResult.ok) return emailResult;
    const shape = PasswordPolicy.check(password);
    if (!shape.ok) return shape;
    if (await breachedPasswords.isBreached(password)) return err(PasswordPolicy.breached());
    return ok({ email: emailResult.value });
  };
}

export type ValidateSignUp = ReturnType<typeof makeValidateSignUp>;
