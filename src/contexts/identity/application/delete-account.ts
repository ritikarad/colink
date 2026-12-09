import type { Actor } from "@/shared/application/actor";
import type { AccountDirectory } from "./account-directory";

/**
 * Use case: a member deletes their own account (uc:identity.delete-account, ID-FR-6).
 * Sessions and credentials cascade. Public Q&A posts stay as "Former member" (QA-FR-12, Phase 4).
 */
export const makeDeleteAccount =
  (accounts: AccountDirectory) =>
  async (actor: Actor): Promise<void> => {
    await accounts.delete(actor.accountId);
  };
