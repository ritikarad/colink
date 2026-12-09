import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error — plain .mjs script without type declarations
import { countLines, findOversized, MAX_LINES } from "./check-size.mjs";

describe("check-size", () => {
  it("allows exactly the limit and flags one line over", () => {
    const dir = mkdtempSync(join(tmpdir(), "colink-size-"));
    const ok = join(dir, "ok.ts");
    const big = join(dir, "big.ts");
    writeFileSync(ok, "x\n".repeat(MAX_LINES));
    writeFileSync(big, "x\n".repeat(MAX_LINES + 1));
    const result = findOversized(dir, [ok, big]);
    expect(result).toEqual([{ file: "big.ts", lines: 466 }]);
  });

  it("counts lines with or without a trailing newline", () => {
    expect(countLines("a\nb\n")).toBe(2);
    expect(countLines("a\nb")).toBe(2);
    expect(countLines("")).toBe(0);
  });
});
