import { describe, expect, it, vi } from "vitest";
import { createHibpChecker } from "./hibp-checker";

// SHA-1("password") = 5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8
const SUFFIX = "1E4C9B93F3F0682250B6CF8331B7EE68FD8";

describe("HIBP checker", () => {
  it("sends only the 5-character hash prefix and detects a breached password", async () => {
    const fetchMock = vi.fn(
      async () => new Response(`0000000000000000000000000000000000A:0\n${SUFFIX}:3861493\n`),
    );
    const checker = createHibpChecker({ fetch: fetchMock as unknown as typeof fetch });
    expect(await checker.isBreached("password")).toBe(true);
    const calls = fetchMock.mock.calls as unknown as [string][];
    expect(calls[0]?.[0]).toBe("https://api.pwnedpasswords.com/range/5BAA6");
  });

  it("treats padding entries with count 0 as not breached", async () => {
    const fetchMock = vi.fn(async () => new Response(`${SUFFIX}:0\n`));
    const checker = createHibpChecker({ fetch: fetchMock as unknown as typeof fetch });
    expect(await checker.isBreached("password")).toBe(false);
  });

  it("fails open when the service is unavailable", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetchMock = vi.fn(async () => {
      throw new Error("timeout");
    });
    const checker = createHibpChecker({ fetch: fetchMock as unknown as typeof fetch });
    expect(await checker.isBreached("password")).toBe(false);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});
