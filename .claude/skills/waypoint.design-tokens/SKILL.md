---
description: "Maintain the DTCG token source and its build outputs"
---

# WayPoint: Design Tokens Action

Maintain the DTCG token source and its build outputs.

## Inputs
- `design/tokens/*.json` (DTCG 2025.10; tiers primitive → semantic → component)
- The stack's token build (Tailwind theme on TS stacks; Style Dictionary →
  CSS custom properties on .NET).

## Workflow
1. Edits happen in the DTCG source only — never in build outputs.
2. Keep the tier discipline: semantic tokens reference primitives; component
   tokens reference semantic; no tier-skipping references.
3. Rebuild outputs; run the token lint; fix any raw values the lint finds by
   introducing or reusing tokens (never by silencing the rule).
4. Contrast: check changed color pairs against WCAG 2.2 AA before commit.
5. Token renames are breaking: search usages across the repo and update in the
   same change; note the rename in the PR description.

## Definition of done
Build outputs regenerated from source; token lint green; contrast checked;
coverage `{context}.tokens` stamp updated when project overrides change.
