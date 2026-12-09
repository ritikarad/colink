import type { ApiError } from "@/shared/ui/lib/api-client";

/** Where an auth error is shown: under one field, or above the form. */
export interface AuthErrorPlacement {
  field?: "name" | "email" | "password";
  message: string;
  /** The error offers "Resend verification link" inline (log-in, not verified). */
  offerResend?: boolean;
}

/**
 * Screen copy for auth failures, from design/screens/identity.*.yaml (copy.errors).
 * Domain validation messages already follow the template and pass through unchanged.
 */
const BY_REASON: Record<string, AuthErrorPlacement> = {
  INVALID_EMAIL_OR_PASSWORD: {
    message: "The email address or password is wrong. Check both, or reset your password.",
  },
  EMAIL_NOT_VERIFIED: {
    message: "This email address is not verified yet. Open the verification link or resend it.",
    offerResend: true,
  },
  USER_ALREADY_EXISTS: {
    field: "email",
    message: "An account already uses this email address. Log in or reset your password.",
  },
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: {
    field: "email",
    message: "An account already uses this email address. Log in or reset your password.",
  },
  INVALID_TOKEN: {
    message: "This reset link is not valid or has expired. Request a new reset link.",
  },
  TOO_MANY_REQUESTS: {
    message: "Too many attempts from this browser. Wait a minute, then try again.",
  },
};

const FALLBACK = "CoLink could not complete that. Try again in a minute.";

export function authErrorCopy(error: ApiError | null | undefined): AuthErrorPlacement | null {
  if (!error) return null;
  const known = error.reason ? BY_REASON[error.reason] : undefined;
  if (known) return known;
  if (error.status === 429) return BY_REASON.TOO_MANY_REQUESTS ?? { message: FALLBACK };
  if (error.code === "validation" && isField(error.field)) {
    return { field: error.field, message: error.message };
  }
  if (error.code === "validation") return { message: error.message };
  return { message: FALLBACK };
}

function isField(field: string | undefined): field is "name" | "email" | "password" {
  return field === "name" || field === "email" || field === "password";
}

/** The message for one field, if the failure belongs there. */
export const fieldError = (
  failure: AuthErrorPlacement | null,
  field: NonNullable<AuthErrorPlacement["field"]>,
): string | undefined => (failure?.field === field ? failure.message : undefined);

/** The form-level message, if the failure belongs to no single field. */
export const formError = (failure: AuthErrorPlacement | null): string | undefined =>
  failure && !failure.field ? failure.message : undefined;
