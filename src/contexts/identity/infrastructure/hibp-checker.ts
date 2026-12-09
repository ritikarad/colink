import { logger } from "@/shared/infrastructure/logger";
import type { BreachedPasswordChecker } from "../application/breached-password-checker";

const RANGE_URL = "https://api.pwnedpasswords.com/range/";

/**
 * Have I Been Pwned k-anonymity check: only the first 5 hex chars of the SHA-1 leave the server.
 * Fails open (logs and allows) so an outage never blocks sign-up.
 */
export function createHibpChecker(
  options: { fetch?: typeof fetch; timeoutMs?: number } = {},
): BreachedPasswordChecker {
  const doFetch = options.fetch ?? fetch;
  const timeoutMs = options.timeoutMs ?? 2_000;
  return {
    async isBreached(password) {
      const hash = await sha1Hex(password);
      const prefix = hash.slice(0, 5);
      const suffix = hash.slice(5);
      try {
        const response = await doFetch(`${RANGE_URL}${prefix}`, {
          headers: { "Add-Padding": "true" },
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (!response.ok) throw new Error(`HIBP responded ${response.status}`);
        const body = await response.text();
        return body.split("\n").some((line) => {
          const [candidate, count] = line.trim().split(":");
          return candidate === suffix && Number(count) > 0;
        });
      } catch (error) {
        logger.warn("Breached-password check unavailable; allowing", { reason: String(error) });
        return false;
      }
    },
  };
}

async function sha1Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}
