import { defineStyles } from "@sharadox/style-web-library/definition";

/** Black: the Sharadox dark style. White is its inverse, except where text must keep WCAG AA contrast (4.5:1) on
 * every ground (foreground-3). */
const BLACK = {
  background: "#000000",
  foreground: "#ffffff",
  "foreground-2": "#a1a1a1",
  "foreground-3": "#7d7d7d",
  line: "rgba(255, 255, 255, 0.09)",
  "line-2": "rgba(255, 255, 255, 0.16)",
  card: "#0a0a0a",
  surface: "#121212",
  error: "#ff8a8a",
  "globe-body": "#050505",
  "globe-rim": "#525252",
};
const WHITE = {
  background: "#ffffff",
  foreground: "#000000",
  "foreground-2": "#5e5e5e",
  "foreground-3": "#6b6b6b",
  line: "rgba(0, 0, 0, 0.09)",
  "line-2": "rgba(0, 0, 0, 0.16)",
  card: "#f5f5f5",
  surface: "#ededed",
  error: "#c62828",
  "globe-body": "#fafafa",
  "globe-rim": "#adadad",
};

/**
 * Every Sharadox style (what other projects call a theme), as style groups. The color group holds Black (dark,
 * where the site opens) and White (its exact inverse); add a dark or light option there — name, scheme and the same
 * palette keys — and it appears in the style switch. `systemDefaults` picks what "System" uses for each scheme;
 * set `defaultChoice` to "system" to follow the device from the start. More groups (corners, fonts…) go next to it.
 * The color choice stays under the "style" storage key, so visitors keep the choice they made before.
 */
export const STYLES = defineStyles({
  groups: [
    {
      name: "color",
      defaultChoice: "black",
      systemDefaults: { dark: "black", light: "white" },
      fallbackScheme: "dark",
      storageKey: "style",
      options: [
        { name: "black", scheme: "dark", palette: BLACK },
        { name: "white", scheme: "light", palette: WHITE },
      ],
    },
  ],
});

/** Names shown in the style switch. Style names are proper names, the same in every language. */
export const STYLE = {
  label: { en: "Style", pt: "Estilo" },
  system: { en: "System", pt: "Sistema" },
  names: { black: "Black", white: "White" } as Record<string, string>,
} as const;

/**
 * Sharadox's color styles with a corner style group beside them (square, rounded, circle), for the sites of the
 * family whose brand comes in those corners (micaelpires.com): the choice goes to `<html data-style-corner>`, its
 * radius to `--corner-radius`, and `CornerSwitch` picks it. Rounded at first; remembered under "style-corner".
 */
export const CORNER_STYLES = defineStyles({
  groups: [
    STYLES.groups[0]!,
    {
      name: "corner",
      defaultChoice: "rounded",
      options: [
        { name: "square", palette: { "corner-radius": "0px" } },
        { name: "rounded", palette: { "corner-radius": "12px" } },
        { name: "circle", palette: { "corner-radius": "999px" } },
      ],
    },
  ],
});

/** Names shown in the corner switch. */
export const CORNER = {
  label: { en: "Corners", pt: "Cantos" },
  names: {
    square: { en: "Square", pt: "Quadrado" },
    rounded: { en: "Rounded", pt: "Redondo" },
    circle: { en: "Circle", pt: "Círculo" },
  } as Record<string, { en: string; pt: string }>,
} as const;
