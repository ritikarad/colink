import { describe, expect, it } from "vitest";
import { ApiError } from "@/shared/ui/lib/api-client";
import { authErrorCopy } from "./auth-error-copy";

describe("authErrorCopy", () => {
  it("maps wrong credentials to a form-level message that names the fix", () => {
    const copy = authErrorCopy(
      new ApiError(401, "unauthenticated", "x", undefined, "INVALID_EMAIL_OR_PASSWORD"),
    );
    expect(copy).toEqual({
      message: "The email address or password is wrong. Check both, or reset your password.",
    });
  });

  it("offers resend when the email address is not verified", () => {
    const copy = authErrorCopy(
      new ApiError(403, "forbidden", "x", undefined, "EMAIL_NOT_VERIFIED"),
    );
    expect(copy?.offerResend).toBe(true);
  });

  it("places a taken email address under the email field", () => {
    const copy = authErrorCopy(
      new ApiError(422, "validation", "x", undefined, "USER_ALREADY_EXISTS"),
    );
    expect(copy?.field).toBe("email");
  });

  it("passes domain validation messages through to their field", () => {
    const copy = authErrorCopy(
      new ApiError(422, "validation", "This password is too short.", "password"),
    );
    expect(copy).toEqual({ field: "password", message: "This password is too short." });
  });

  it("never shows a raw server message for unknown failures", () => {
    const copy = authErrorCopy(new ApiError(500, "internal", "stack trace here"));
    expect(copy?.message).not.toContain("stack trace");
  });

  it("returns null when there is no error", () => {
    expect(authErrorCopy(null)).toBeNull();
  });
});
