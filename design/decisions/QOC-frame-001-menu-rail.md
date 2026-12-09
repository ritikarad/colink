# QOC-frame-001 — Structure of the menu rail

## Question
How is the menu rail organised so a member can tell public from private areas and reach daily
items in one click?

## Criteria
1. Public vs private is obvious at a glance (core privacy promise, NFR-SEC-1).
2. Daily items (reminders, to-dos, questions for people) are one click away.
3. Reads cleanly as the app grows to Phase 5.

## Options
1. **Grouped by zone** — "Everyone at CoPoint" / "Only you" headings over object lists.
2. **Flat list, lock per page** — shortest rail; privacy carried by an icon plus page-header text.
3. **Two spaces with a switch** — Everyone | Only me; strongest separation, extra switch per hop.
4. **Developer direction: five destinations** — CoLink (home: reminders, to-dos, questions for
   people, monthly goal), My Introduction, People, CoAsk, Orbit Map. Private items live on the
   home page and inside each person's page instead of in their own rail entries.

## Decision
Option 4, directed by Ritika on 2026-12-08. Criterion 1 is carried on the page, not the rail:
private sections (questions for a person, notes) carry an "Only you" label wherever they appear.
Open points are listed in the design-model report of 2026-12-08 and go to /waypoint.clarify.
