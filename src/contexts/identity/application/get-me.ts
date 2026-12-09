import type { Actor } from "@/shared/application/actor";
import { NotFound } from "@/shared/domain/errors";
import type { AccountDirectory, AccountView } from "./account-directory";

/** Use case: the signed-in member's account (GET /api/me). */
export const makeGetMe =
  (accounts: AccountDirectory) =>
  async (actor: Actor): Promise<AccountView> => {
    const account = await accounts.find(actor.accountId);
    if (!account) throw new NotFound("Account");
    return account;
  };
