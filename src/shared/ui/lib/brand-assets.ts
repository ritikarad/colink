/**
 * Brand image files, defined once. Only official CoPoint files go here — never recoloured
 * or generated variants (brand.md § Identity).
 *
 * `heroLogoWhite` stays null until design delivers `copoint-logo-white.svg` (the full lockup in
 * white and light blue for navy backgrounds). The auth hero omits the logo while it is null.
 */
export const brandAssets = {
  /** CoPoint icon only, full colour on white (from revops2/public/copoint-mark.png). */
  mark: "/brand/copoint-mark.png",
  /** Full CoPoint AI lockup, full colour on white. */
  logo: "/brand/copoint-logo.png",
  heroLogoWhite: null as string | null,
} as const;
