import { eq } from "drizzle-orm";
import { type AccountId, asAccountId } from "@/shared/domain/id";
import type { Database } from "@/shared/infrastructure/db/database";
import type { AccountDirectory } from "../application/account-directory";
import { user } from "./schema";

export const createAccountDirectory = (db: Database): AccountDirectory => ({
  async find(id: AccountId) {
    const [row] = await db.select().from(user).where(eq(user.id, id)).limit(1);
    if (!row) return null;
    return {
      id: asAccountId(row.id),
      email: row.email,
      name: row.name,
      isAdmin: row.role === "admin",
      emailVerified: row.emailVerified,
    };
  },
  async delete(id: AccountId) {
    await db.delete(user).where(eq(user.id, id));
  },
});
