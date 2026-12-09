import { DomainError, type DomainErrorCode } from "../domain/errors";

/** Wire shape for every API error (plan § API Contracts). */
export interface WireError {
  error: { code: WireErrorCode; message: string; field?: string };
}
export type WireErrorCode = DomainErrorCode | "internal";

const STATUS: Record<WireErrorCode, number> = {
  validation: 422,
  unauthenticated: 401,
  forbidden: 403,
  not_found: 404,
  conflict: 409,
  internal: 500,
};

export const statusFor = (code: WireErrorCode): number => STATUS[code];

export function toWireError(error: unknown): { status: number; body: WireError } {
  if (error instanceof DomainError) {
    const field = "field" in error && typeof error.field === "string" ? error.field : undefined;
    return {
      status: statusFor(error.code),
      body: { error: { code: error.code, message: error.message, ...(field ? { field } : {}) } },
    };
  }
  return {
    status: STATUS.internal,
    body: {
      error: {
        code: "internal",
        message: "Something went wrong on our side. Try again in a moment.",
      },
    },
  };
}
