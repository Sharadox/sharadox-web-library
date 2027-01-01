import { expect, test } from "vitest";
import { interfaceStyleSheet } from "@sharadox/sharadox-design-web-library/style-sheet";
import { CORNER_OPTIONS, INTERFACE, SITE_STYLES } from "@sharadox/sharadox-web-library/content/interface";

test("Black and Rounded at first, before any choice: the server's page and the script before the first paint read these (owner's defaults, 2027-01-01)", () => {
  expect(SITE_STYLES.groups.map((group) => [group.name, group.defaultChoice])).toEqual([
    ["color", "black"],
    ["corner", "rounded"],
  ]);
  expect(CORNER_OPTIONS).toEqual(["square", "rounded", "circle"]);
  // A choice made before stays where it was kept.
  expect(SITE_STYLES.groups.map((group) => group.storageKey)).toEqual(["style", "style-corner"]);
});

test("the fonts are the design system's tokens: Geist Sans for everything, Geist Mono for code, Geist Serif and Geist Pixel ready", () => {
  expect(INTERFACE.values).toMatchObject({
    "font-family": "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
    "monospace-font-family": "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    "serif-font-family": "var(--font-geist-serif), ui-serif, Georgia, serif",
    "pixel-font-family": "var(--font-geist-pixel-square), var(--font-geist-mono), ui-monospace, monospace",
  });
});

test("the keyboard's focus ring is in the brand color (owner's design, 2026-12-30)", () => {
  expect(INTERFACE.colors.focus).toEqual({ of: "brand" });
  expect(interfaceStyleSheet(INTERFACE)).toContain("--focus-color-rgb:var(--brand-color-rgb)");
});
