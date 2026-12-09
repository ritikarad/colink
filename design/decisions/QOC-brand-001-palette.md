# QOC-brand-001 — Adopting the official CoPoint colour palette

## Question
The official CoPoint brand sheet (Colour Palette, page 06) gives Navy `#132948`, Carolina Blue
`#489CD3`, Black `#151515`, White `#FFFFFF` and Grey `#F8F8F8`. CoLink's tokens were copied from
RevOps, which approximates them (`#102a4c` navy, `#f5f8fb` mist, `#9cc9e9` sky). How much of the
sheet does CoLink adopt?

## Criteria
1. Brand fidelity: exact official values, no "close enough" drift between products.
2. The design-constitution budget of one accent hue per screen.
3. WCAG 2.2 AA: text at 4.5:1, UI graphics at 3:1.
4. Cost: values only versus structural restyling.

## Options
1. **A — correct the values, keep the rules.** Navy → `#132948` (accent + heading ink), hover
   navy derived (`#0e1e36`), secondary neutral → Grey `#F8F8F8`, Carolina Blue → sky, charts and
   hero planets, never text. Body and muted text stay blue-grey.
2. **B — adopt the whole sheet.** A, plus Black `#151515` body text, grey borders, and Carolina
   Blue as a second accent for links and selection — needs a recorded exception to the one-accent
   budget.

## Decision
Option A, directed by Ritika on 2026-12-08. The sheet's Grey is inconsistent (HEX `#F8F8F8`,
RGB 218,218,218 = `#DADADA`); Ritika chose `#F8F8F8`. The sheet's prose naming "CONTEG",
Tangerine, Viridian, Night Forrest and Platinum is treated as template residue and ignored. Typeface
stays Cabin (brand.md), not the sheet's Poppins.

## Consequences
- `design/tokens/colink.tokens.json` v2 and `src/shared/styles/tokens.css` regenerated.
- `.claude/rules/brand.md` § Colour updated.
- Every surface shifts slightly; mockups re-rendered for approval.
