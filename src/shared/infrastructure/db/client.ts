import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { env } from "../env";
import type { Database } from "./database";
import * as schema from "./schema";

/**
 * The single production database client (code-structure §2). Neon's pooled serverless driver
 * supports transactions (needed for votes) and suits Vercel functions (plan R6).
 */
let instance: Database | undefined;

export function db(): Database {
  if (!instance) {
    instance = drizzle(new Pool({ connectionString: env().DATABASE_URL }), {
      schema,
    }) as unknown as Database;
  }
  return instance;
}
