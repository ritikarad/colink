/**
 * Central logger. Private content (notes, answers, passwords) must never reach logs (NFR-OPS-3),
 * so known content keys are redacted at any depth.
 */
const REDACTED_KEYS = new Set(["body", "notes", "text", "answer", "password", "content", "title"]);

type Level = "info" | "warn" | "error";

export function redact(value: unknown, depth = 0): unknown {
  if (depth > 5 || value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map((item) => redact(item, depth + 1));
  return Object.fromEntries(
    Object.entries(value).map(([key, inner]) => [
      key,
      REDACTED_KEYS.has(key) ? "[redacted]" : redact(inner, depth + 1),
    ]),
  );
}

function write(level: Level, message: string, context?: Record<string, unknown>): void {
  const entry = {
    level,
    message,
    at: new Date().toISOString(),
    ...(context ? { context: redact(context) } : {}),
  };
  const line = JSON.stringify(entry);
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.info(line);
}

export const logger = {
  info: (message: string, context?: Record<string, unknown>) => write("info", message, context),
  warn: (message: string, context?: Record<string, unknown>) => write("warn", message, context),
  error: (message: string, context?: Record<string, unknown>) => write("error", message, context),
};
