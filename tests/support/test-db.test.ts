import { sql } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { createTestDb } from "./test-db";

describe("test database harness", () => {
  it("runs real Postgres queries in memory", async () => {
    const { db, close } = await createTestDb();
    const result = await db.execute(sql`select 1 + 1 as two`);
    expect(JSON.stringify(result)).toContain("2");
    await close();
  });
});
