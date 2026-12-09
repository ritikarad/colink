import type { AccountId } from "../domain/id";

/** Who is making a request. Resolved from the session at the HTTP boundary; never from client input. */
export interface Actor {
  readonly accountId: AccountId;
  readonly isAdmin: boolean;
}
