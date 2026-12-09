/**
 * Structured domain errors (constitution: "structured error types, not generic Error").
 * Each carries a stable `code` that the HTTP layer maps to a status and wire shape.
 */
export type DomainErrorCode =
  | "not_found"
  | "validation"
  | "forbidden"
  | "conflict"
  | "unauthenticated";

export abstract class DomainError extends Error {
  abstract readonly code: DomainErrorCode;
}

/** Also used for another owner's private item, so its existence is never revealed (NFR-SEC-2). */
export class NotFound extends DomainError {
  readonly code = "not_found" as const;
  constructor(what: string) {
    super(`${what} was not found.`);
  }
}

export class ValidationFailed extends DomainError {
  readonly code = "validation" as const;
  constructor(
    readonly field: string,
    message: string,
  ) {
    super(message);
  }
}

export class Forbidden extends DomainError {
  readonly code = "forbidden" as const;
}

export class Conflict extends DomainError {
  readonly code = "conflict" as const;
}

export class Unauthenticated extends DomainError {
  readonly code = "unauthenticated" as const;
  constructor() {
    super("Log in to continue.");
  }
}
