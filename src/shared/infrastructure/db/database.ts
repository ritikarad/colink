import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";

/**
 * Driver-neutral database type: repositories accept this, so the same code runs on Neon in
 * production and on PGlite in tests (plan ADR-010).
 */
// biome-ignore lint/suspicious/noExplicitAny: Drizzle's schema generic is erased at this boundary
export type Database = PgDatabase<PgQueryResultHKT, Record<string, any>>;
