import { ValidationFailed } from "@/shared/domain/errors";
import { err, ok, type Result } from "@/shared/domain/result";

export const MIN_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_LENGTH = 128;

/** Shape rules for a password (ID-FR-3). Breach checking is a separate port, see validate-sign-up. */
export const PasswordPolicy = {
  check(password: string): Result<void, ValidationFailed> {
    if (password.length < MIN_PASSWORD_LENGTH) {
      return err(
        new ValidationFailed(
          "password",
          `This password is shorter than ${MIN_PASSWORD_LENGTH} characters. Add more characters.`,
        ),
      );
    }
    if (password.length > MAX_PASSWORD_LENGTH) {
      return err(
        new ValidationFailed(
          "password",
          `This password is too long. Use at most ${MAX_PASSWORD_LENGTH} characters.`,
        ),
      );
    }
    return ok(undefined);
  },
  breached(): ValidationFailed {
    return new ValidationFailed(
      "password",
      "This password appears in a known data breach. Choose a different password.",
    );
  },
} as const;
