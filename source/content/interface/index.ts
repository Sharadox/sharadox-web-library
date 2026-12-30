import { defineInterface } from "@sharadox/sharadox-design-web-library/interface-configuration";
import { defineStyles } from "@sharadox/style-web-library/definition";
import { STYLES } from "@sharadox/sharadox-web-library/content/style";

/**
 * Sharadox's interface for the design system's pieces (`@sharadox/sharadox-design-web-library`): its colors and
 * corners as the library's own, in Geist, following the device's color until the visitor chooses; the keyboard's focus
 * ring in the brand color (owner's design, 2026-12-30). Put
 * `<InterfaceStyle configuration={INTERFACE} />` in `<head>` once, after `<StyleScript configuration={SITE_STYLES} />`.
 */
export const INTERFACE = defineInterface({
  values: { "font-family": "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif" },
  defaultColorStyle: "inherit",
  colors: { focus: { of: "brand" } },
});

/** The corner styles, in the order the settings show them (owner's order, 2026-12-30): Circle, Rounded, Square. */
export const CORNER_OPTIONS = ["circle", "rounded", "square"] as const;

/**
 * sharadox.com's style groups for the new layout (owner's design, 2026-12-30): the color (System at first, following
 * the device, then Black or White; kept under "style", so a choice made before stays) and the corners (Rounded at
 * first), each remembered and applied before the first paint (`StyleScript`) as `data-style-color` and
 * `data-style-corner`, which the design system's pieces follow.
 */
export const SITE_STYLES = defineStyles({
  groups: [
    { ...STYLES.groups[0]!, defaultChoice: "system" },
    {
      name: "corner",
      defaultChoice: "rounded",
      storageKey: "style-corner",
      options: CORNER_OPTIONS.map((name) => ({ name, palette: {} })),
    },
  ],
});
