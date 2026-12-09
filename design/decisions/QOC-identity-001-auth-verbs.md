# QOC-identity-001 — Labels on the authentication buttons

## Question
Which verbs label the sign-up, log-in, log-out and password-reset buttons, given that button
verbs must come from the canonical verb set?

## Criteria
1. A first-time visitor recognises the label instantly (most-seen buttons in the app).
2. Stays inside the canonical verb set without org-tier approval.
3. One word per concept — the losing synonyms are banned.

## Options
1. **Auth verb group** — Sign up · Log in · Log out · Reset password. Best on 1; fails 2 for four verbs.
2. **Canonical only** — Create account · Start session · End session · Edit password. Passes 2;
   weak on 1 ("session" is not how people think about logging in) and leaks a domain-only noun.
3. **Hybrid** — Create account · Log in · Log out · Reset password. "Create account" is canonical
   and natural; the extension shrinks to log in / log out / reset (plus resend for the
   verification link).

## Decision
Option 3, directed by Ritika on 2026-12-08. Banned: sign in, sign out, register, sign up (as a
button), "Forgot password" as a button (it stays a link). The verb extension is recorded in
`design/glossary/_shared.yaml` as provisional; org-tier ratification is open debt.
