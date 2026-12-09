import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import type { Database } from "@/shared/infrastructure/db/database";
import * as schema from "@/shared/infrastructure/db/schema";

const MIGRATIONS = fileURLToPath(new URL("../../drizzle", import.meta.url));

/** A fresh in-memory Postgres with every migration applied (plan ADR-010). */
export async function createTestDb(): Promise<{
  db: Database;
  client: PGlite;
  close: () => Promise<void>;
}> {
  const client = new PGlite();
  const db = drizzle(client, { schema });
  if (existsSync(`${MIGRATIONS}/meta/_journal.json`)) {
    await migrate(db, { migrationsFolder: MIGRATIONS });
  }
  return { db: db as unknown as Database, client, close: () => client.close() };
}
