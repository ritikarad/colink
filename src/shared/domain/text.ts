import { ValidationFailed } from "./errors";
import { err, ok, type Result } from "./result";

/** Trimmed, length-bounded text. Immutable value object compared by value. */
export class BoundedText {
  private constructor(readonly value: string) {}

  static create(
    field: string,
    raw: string,
    { min = 0, max }: { min?: number; max: number },
  ): Result<BoundedText, ValidationFailed> {
    const value = raw.trim();
    if (value.length < min) {
      return err(
        new ValidationFailed(
          field,
          min === 1
            ? `${label(field)} is empty. Enter ${label(field).toLowerCase()}.`
            : `${label(field)} is too short. Use at least ${min} characters.`,
        ),
      );
    }
    if (value.length > max) {
      return err(
        new ValidationFailed(field, `${label(field)} is too long. Use at most ${max} characters.`),
      );
    }
    return ok(new BoundedText(value));
  }

  equals(other: BoundedText): boolean {
    return this.value === other.value;
  }

  get isEmpty(): boolean {
    return this.value.length === 0;
  }
}

export const SHORT_TEXT_MAX = 80;

export const shortText = (field: string, raw: string, required = false) =>
  BoundedText.create(field, raw, { min: required ? 1 : 0, max: SHORT_TEXT_MAX });

export const longText = (field: string, raw: string, max: number, required = false) =>
  BoundedText.create(field, raw, { min: required ? 1 : 0, max });

function label(field: string): string {
  const words = field
    .replace(/([A-Z])/g, " $1")
    .toLowerCase()
    .trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
