import type { AccountId } from "@/shared/domain/id";

export interface AccountView {
  id: AccountId;
  email: string;
  name: string;
  isAdmin: boolean;
  emailVerified: boolean;
}

/** Port: read and remove accounts. Implemented over the identity tables. */
export interface AccountDirectory {
  find(id: AccountId): Promise<AccountView | null>;
  delete(id: AccountId): Promise<void>;
}
