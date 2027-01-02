import { defineInterface } from "@sharadox/sharadox-design-web-library/interface-configuration";
import { defineStyles } from "@sharadox/style-web-library/definition";
import { STYLES } from "@sharadox/sharadox-web-library/content/style";

/**
 * Sharadox's interface for the design system's pieces (`@sharadox/sharadox-design-web-library`): its colors and
 * corners as the library's own, the keyboard's focus ring in the brand color (owner's design, 2026-12-30), and its
 * fonts as tokens (owner's decision, 2027-01-01; not a visitor's setting): Geist Sans for everything, Geist Mono for
 * code and every mono text, Geist Serif and Geist Pixel ready for a brand that wants them (unused on Sharadox's pages
 * for now; their files load only where their variables are set, `/documentation/design`). Put
 * `<InterfaceStyle configuration={INTERFACE} />` in `<head>` once, after `<StyleScript configuration={SITE_STYLES} />`.
 */
export const INTERFACE = defineInterface({
  values: {
    "font-family": "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
    "monospace-font-family": "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    "serif-font-family": "var(--font-geist-serif), ui-serif, Georgia, serif",
    "pixel-font-family": "var(--font-geist-pixel-square), var(--font-geist-mono), ui-monospace, monospace",
  },
  defaultColorStyle: "inherit",
  colors: { focus: { of: "brand" } },
});

/** The corner styles, in the order the settings show them (owner's order, 2027-01-01): Square, Rounded, Circle. */
export const CORNER_OPTIONS = ["square", "rounded", "circle"] as const;

/**
 * sharadox.com's style groups for the new layout (owner's defaults, 2027-01-01): the color (Black at first, then White
 * or System, following the device; kept under "style", so a choice made before stays) and the corners (Rounded at
 * first), each remembered and applied before the first paint (`StyleScript`) as `data-style-color` and
 * `data-style-corner`, which the design system's pieces follow.
 */
export const SITE_STYLES = defineStyles({
  groups: [
    { ...STYLES.groups[0]!, defaultChoice: "black" },
    {
      name: "corner",
      defaultChoice: "rounded",
      storageKey: "style-corner",
      options: CORNER_OPTIONS.map((name) => ({ name, palette: {} })),
    },
  ],
});
