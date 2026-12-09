# CoLink auth screens: "Solar system" hero panel

**Reference prototype:** `colink-signin-solar.html` (one self-contained file; open it in a browser).
Rebuild it in the app's own stack. Match it visually; don't copy the prototype-only logo script.

## What to build

Every auth screen (sign in, sign up, reset password, and any others) uses a two-column layout:

- **Left (`.hero`):** the decorative brand panel described below. It's the same on every auth screen.
- **Right (`.auth-main`):** a white card in the same style as RevOps. Only the card contents change between screens.
- **Below 960px wide:** hide the hero and show the card on its own.

## Hero panel contents

1. The CoPoint AI logo in white, top-left, 132px wide.
2. An animated solar system (460×460, centred). It is decorative only: set `aria-hidden="true"` and give it no interaction.
   - **Sun:** the CoPoint mark in a 104px white circle with a soft sky-blue glow that slowly pulses (5s loop).
   - **Three orbits.** Each rotates clockwise at constant speed, and each has a short light trail behind its lead planet:

     | Orbit  | Diameter | One full turn | Start offset | Planets (initials) |
     |--------|----------|---------------|--------------|--------------------|
     | Outer  | 440px    | 120s          | −34s         | NS, SB, RR, US, plus 1 moon |
     | Middle | 330px    | 75s           | −52s         | KT, DB, AK, plus 1 moon     |
     | Inner  | 200px    | 42s           | −9s          | SZ, VG                      |

   - **Planets:** 40px circles with a soft glow, showing initials in bold dark navy. Alternate the two fills (sky and sky-soft). Planets on the same orbit are evenly spaced.
   - **Moons:** 10px glowing dots.
   - **Initials must stay upright** while orbiting. Counter-rotate each planet with the same duration and delay as its orbit (see `.orbit`, `.arm`, `.body` in the prototype).
3. A faint twinkling starfield behind everything (CSS only).
4. Headline: "Everyone in your orbit, in one place." (34px, weight 600, white).
5. Subline: "Your notes stay yours — only you can see them." (17px, sky-soft).
6. Footer: "© 2026 CoPoint AI" (13px, 70% opacity).

Background: a radial gradient from `#1d4374` at the centre, through `#112a4b`, to `#0a1a30` at the edges.

## Design tokens (match RevOps)

| Token      | Value     | Use |
|------------|-----------|-----|
| navy       | `#112a4b` | Hero background, primary button, headings |
| navy-deep  | `#0a1a30` | Hero edge vignette |
| navy-glow  | `#1d4374` | Hero centre glow |
| sky        | `#8fc0e6` | Planets, trails, glow |
| sky-soft   | `#c9e1f5` | Alternate planets, subline on navy |
| ice        | `#f4f7fb` | Page background behind the card |
| muted      | `#5d6b80` | Secondary text |
| line       | `#e3e8ef` | Card border |

Font: Segoe UI / system-ui. Card: 440px max width, 10px radius, 36px padding. Primary button: navy, 6px radius, 15px vertical padding, 17px semibold text.

## Must-haves

- **Reduced motion:** when `prefers-reduced-motion: reduce` is set, stop all animation and show a static frame.
- **Animation:** use CSS transforms only (no JS animation loop, no canvas), so it stays cheap on the GPU.
- **Short screens:** below 820px tall, scale the system down (the prototype uses `scale(.82)`).
- **Logo files:** the prototype makes logo variants at runtime from a JPG on a white background. Don't ship that. Ask design for proper transparent files (SVG preferred) and use:
  - `copoint-logo-white.svg`: the full lockup in white and light blue, for the hero
  - `copoint-mark.svg`: the icon only, in full colour, for the sun and the card header
- The initials are fixed decoration for now. Keep them in a small array or config so they're easy to change later.
