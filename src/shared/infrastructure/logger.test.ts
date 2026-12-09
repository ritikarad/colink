import { describe, expect, it } from "vitest";
import { redact } from "./logger";

describe("logger redaction", () => {
  it("removes private content at any depth", () => {
    expect(redact({ id: "1", notes: "secret", nested: { answer: "x", ok: true } })).toEqual({
      id: "1",
      notes: "[redacted]",
      nested: { answer: "[redacted]", ok: true },
    });
  });
});
