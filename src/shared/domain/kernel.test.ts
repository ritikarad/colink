import { describe, expect, it } from "vitest";
import { fixedClock } from "./clock";
import { NotFound, ValidationFailed } from "./errors";
import { asAccountId, isId, newId, ownerOf } from "./id";
import { longText, shortText } from "./text";

describe("newId", () => {
  it("produces RFC 9562 version 7 UUIDs", () => {
    const id = newId();
    expect(isId(id)).toBe(true);
    expect(id.charAt(14)).toBe("7");
    expect(["8", "9", "a", "b"]).toContain(id.charAt(19));
  });

  it("sorts by creation time", () => {
    const earlier = newId(1_700_000_000_000);
    const later = newId(1_700_000_000_001);
    expect(earlier < later).toBe(true);
  });
});

describe("bounded text", () => {
  it("trims and accepts text within bounds", () => {
    const r = shortText("team", "  Data  ");
    expect(r.ok && r.value.value).toBe("Data");
  });

  it("rejects empty required text with a fix-it message", () => {
    const r = shortText("displayName", "   ", true);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.error).toBeInstanceOf(ValidationFailed);
      expect(r.error.field).toBe("displayName");
      expect(r.error.message).toBe("Display name is empty. Enter display name.");
    }
  });

  it("rejects text over the maximum", () => {
    const r = longText("notes", "x".repeat(11), 10);
    expect(r.ok).toBe(false);
  });

  it("compares by value", () => {
    const a = shortText("team", "Data");
    const b = shortText("team", " Data");
    expect(a.ok && b.ok && a.value.equals(b.value)).toBe(true);
  });
});

describe("errors and ids", () => {
  it("not-found never says whose item it was", () => {
    expect(new NotFound("Person").message).toBe("Person was not found.");
    expect(new NotFound("Person").code).toBe("not_found");
  });

  it("an owner id is derived from an account id", () => {
    expect(ownerOf(asAccountId("a")) as string).toBe("a");
  });

  it("fixed clock returns copies", () => {
    const clock = fixedClock("2026-12-08T00:00:00Z");
    clock.now().setFullYear(2000);
    expect(clock.now().getFullYear()).toBe(2026);
  });
});
