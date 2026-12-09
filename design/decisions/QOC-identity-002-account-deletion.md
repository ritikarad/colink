# QOC-identity-002 — Severity of deleting an account

## Question
How hard should it be to delete an account, which permanently removes the member's private
notebook and re-attributes their public posts to "Former member"?

## Criteria
1. Cost of a mistake: months of private 1:1 notes gone with no recovery.
2. Friction acceptable for a rare action.
3. No change to the approved domain model unless the value clearly justifies it.

## Options
1. **irreversible-high-value** — type the account's email address to confirm, explicit "Delete account".
2. **irreversible** — confirm dialog "Delete your account?" with Delete account / Cancel.
3. **Grace period** — deletion takes effect after 14 days with Restore account; needs soft-delete
   and a scheduled purge (architecture change).

## Decision
Option 1, directed by Ritika on 2026-12-08. Surface: dialog with type-to-confirm on the email
address. No domain change.
