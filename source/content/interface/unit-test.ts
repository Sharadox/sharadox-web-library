import { expect, test } from "vitest";
import { interfaceStyleSheet } from "@sharadox/sharadox-design-web-library/style-sheet";
import { INTERFACE } from "@sharadox/sharadox-web-library/content/interface";

test("the keyboard's focus ring is in the brand color (owner's design, 2026-12-30)", () => {
  expect(INTERFACE.colors.focus).toEqual({ of: "brand" });
  expect(interfaceStyleSheet(INTERFACE)).toContain("--focus-color-rgb:var(--brand-color-rgb)");
});
