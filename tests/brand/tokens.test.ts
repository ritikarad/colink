import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error — plain .mjs build script without type declarations
import { CSS_PATH, flattenTokens, renderCss, TOKENS_PATH } from "../../scripts/tokens-to-css.mjs";

const tokens = JSON.parse(readFileSync(TOKENS_PATH, "utf8"));
const css = readFileSync(CSS_PATH, "utf8");

describe("brand tokens", () => {
  it("tokens.css is regenerated from colink.tokens.json (run: node scripts/tokens-to-css.mjs)", () => {
    expect(css).toBe(renderCss(tokens));
  });

  it("projects every token key into a CSS variable", () => {
    for (const [name] of flattenTokens(tokens) as [string, string, string][]) {
      expect(css).toContain(`${name}:`);
    }
  });

  it("keeps CoPoint navy as the single accent", () => {
    expect(tokens.color.accent.$value).toBe("#132948");
    expect(tokens.font.family.$value).toMatch(/^Cabin/);
  });
});
