import { describe, expect, it } from "vitest";
import { parseList } from "./env";

describe("parseList", () => {
  it("trims, lowercases and drops empties", () => {
    expect(parseList(" CoPointAI.com, ,copoint.com ")).toEqual(["copointai.com", "copoint.com"]);
  });
});
