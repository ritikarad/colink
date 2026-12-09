# QOC-growth-001: "Vision" instead of "goal" for the monthly item

## Question
Spec clarification C7 replaced visions with a monthly goal, and the home screen labelled it
"My goal for December". While the home page was being reviewed, a new label was asked for. What
should the monthly item be called?

## Criteria
1. One word per concept (design constitution FP-1). The UI label, spec, model and code must all agree.
2. Cost: growth (Phase 5) has no code yet, so a rename now only touches documents.
3. Keep the agreed behaviour: one per calendar month, at most 500 characters, can be marked achieved, past ones kept.

## Options
1. **Keep "goal".** "My goal for December", `MonthlyGoal`, as recorded in plan revision 2.
2. **Rename to "vision".** Show it on the home page as "Vision for December", and rename it everywhere as
   `MonthlyVision`. Only the word changes; the behaviour stays the same.

## Decision
Option 2, directed by Ritika on 2026-12-08 during the home-page rendering review (Morning brief,
option D). The home page shows the item as a navy card headed "Vision for {month}".

## Consequences
- Seam vocabulary (`architecture/growth.yaml`): **Monthly vision**, shared zone, still `provisional`
  until the next `/waypoint.design-model growth` run ratifies it. "goal" and "monthly goal" are
  banned synonyms.
- Spec S13, PG-FR-3, PG-FR-4 and C7 now say vision. Plan rev 2 gets an amendment note:
  `MonthlyGoal` → `MonthlyVision`, `/api/growth/goals` → `/api/growth/visions`,
  `useCurrentGoal` → `useCurrentVision`.
- Screens: the `frame.colink-home` wireframe and its first-use copy, plus the `identity.account` deletion copy
  ("reminders and visions"). Both mockups are still `proposed`, so no approval goes stale.
- The rejected exploration files (`frame.colink-home.options*.html`) still say "goal". They are kept
  as evidence of what was reviewed and are not edited.
