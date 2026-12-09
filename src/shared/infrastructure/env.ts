import { z } from "zod";

/**
 * The only place environment variables are read (code-structure §2). Validated on first use,
 * so `next build` works without secrets and a misconfigured server fails fast with a clear message.
 */
const schema = z.object({
  DATABASE_URL: z
    .string()
    .url("DATABASE_URL is not a URL. Copy the pooled connection string from Neon."),
  BETTER_AUTH_SECRET: z
    .string()
    .min(32, "BETTER_AUTH_SECRET is too short. Use 32 or more random characters."),
  BETTER_AUTH_URL: z.string().url("BETTER_AUTH_URL is not a URL. Use the app's base URL."),
  ALLOWED_EMAIL_DOMAINS: z
    .string()
    .min(1, "ALLOWED_EMAIL_DOMAINS is empty. List the CoPoint email domains, comma-separated."),
});

export type Env = z.infer<typeof schema>;

let cached: Env | undefined;

export function env(): Env {
  if (cached) return cached;
  const result = schema.safeParse(process.env);
  if (!result.success) {
    const problems = result.error.issues.map(
      (issue) => `- ${issue.path.join(".")}: ${issue.message}`,
    );
    throw new Error(`Environment is not configured:\n${problems.join("\n")}\nSee .env.example.`);
  }
  cached = result.data;
  return cached;
}

/** Comma-separated list → trimmed, lowercased, non-empty entries. */
export const parseList = (value: string): string[] =>
  value
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
