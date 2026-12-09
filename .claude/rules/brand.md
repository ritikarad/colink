# CoPoint brand — binding for every colink screen

> Source: the CoPoint brand as recorded in `../revops2` (`PRODUCT.md` § Brand Commitments,
> `design/direction.md`, `design/tokens/revops2.tokens.json`). Copied here 2026-12-08 so colink
> uses the exact same brand. Where WayPoint's generic `design/tokens/waypoint.tokens.json`
> disagrees, **this file and `design/tokens/colink.tokens.json` win**. The design constitution
> still governs budgets, verbs, language and approvals.

## Identity
- **Logo:** CoPoint AI logo, `design/brand/copoint-logo.png`, top of the left menu rail with the
  product name "CoLink". Never recoloured, stretched or redrawn.
- **Feel:** the category standard played straight — craft level of Attio and Linear, unmistakably
  CoPoint through the logo, navy and Cabin. Never a generic SaaS template, never gamified or playful,
  never spreadsheet-dense, never a dark terminal.

## Colour
- White ground and surfaces, hairline neutral borders (`#e3e8ef`).
- **Official CoPoint palette (brand sheet p.06; adopted 2026-12-08, QOC-brand-001, option A):**
  Navy `#132948` (PMS 2767) · Carolina Blue `#489CD3` (PMS 542) · Black `#151515` · White `#FFFFFF`
  · Grey `#F8F8F8`. These values replace the RevOps approximations (`#102a4c`, mist `#f5f8fb`).
- **CoPoint Navy `#132948` is the single accent**: primary button, selected menu item, active
  toggles, selection outlines, focus ring. Navy-deep `#0e1e36` (Navy at 72%) for hover/pressed.
- Navy is also the ink for headings and figures; body text `#3d4a5c`; muted `#5c6b7e`.
- **Pale sky `#e0ecf5`** only for hover, selected rows and drop targets. Grey `#F8F8F8` as the
  secondary neutral.
- **Carolina Blue `#489CD3`** for charts, illustration and the auth hero planets — never text
  (3.0:1 on white) and never a second accent. Lighter tints for fills: website `#9cc9e9 #a2cdeb #c1dcf0 #d4e6f3 #e0ecf5 #f0f3f6`;
  profile sky-500 `#5B9BC9`, sky-400 `#7AB0D6`, sky-200 `#B9D4E9`, sky-100 `#DCE9F4`, sky-50 `#EDF4FA`.
- Semantic good `#2e7d4f`, warn `#b7791f`, critical `#c62828` only for status, never as accents,
  and **never alone** — always with a word or number.
- Every colour comes from the token file via CSS variables. A raw hex in a component fails review.

## Type
- **Cabin**, weights **400 and 600 only**. Cabin Condensed (600) only where a label must be narrow.
  (Poppins for display is permitted by the brand but not used unless a design review approves it.)
- Sizes from the token scale only (12/13/14/16/20/26 px). Tabular numerals for every figure.
- Sentence case everywhere.

## Shape & depth
- Radius 6 px on cards, inputs and buttons; 8 px on panels, drawers and dialogs.
- Two elevations only: flat (hairline border) and raised (`0 8px 24px rgba(16,42,76,0.12)`) for
  drawers and dialogs.
- Spacing from the 4 px scale (4/8/12/16/20/24/32).

## Buttons
- The main action of each view, card, dialog or empty state: filled navy, white text.
- Supporting actions: outlined or quiet. Delete: red text/outline, never filled navy.

## Accessibility
- WCAG 2.2 AA (spec NFR-A11Y-1); contrast checked on navy. Colour is never the only signal.
