import { ValidationFailed } from "@/shared/domain/errors";
import { err, ok, type Result } from "@/shared/domain/result";

/** Who may sign up: CoPoint email domains only (ID-FR-1). Immutable value object. */
export class EmailDomainPolicy {
  private readonly domains: ReadonlySet<string>;

  private constructor(domains: readonly string[]) {
    this.domains = new Set(domains.map((d) => d.toLowerCase()));
  }

  static of(domains: readonly string[]): EmailDomainPolicy {
    if (domains.length === 0)
      throw new Error("EmailDomainPolicy needs at least one allowed domain.");
    return new EmailDomainPolicy(domains);
  }

  allows(email: string): boolean {
    const at = email.lastIndexOf("@");
    if (at < 1) return false;
    return this.domains.has(
      email
        .slice(at + 1)
        .trim()
        .toLowerCase(),
    );
  }

  check(email: string): Result<string, ValidationFailed> {
    const normalised = email.trim().toLowerCase();
    if (this.allows(normalised)) return ok(normalised);
    return err(
      new ValidationFailed(
        "email",
        "This email address is not a CoPoint address. Use your CoPoint work email address.",
      ),
    );
  }
}
