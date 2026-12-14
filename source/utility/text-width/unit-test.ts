import { expect, test } from "vitest";
import { textWidth } from "@sharadox/sharadox-web-library/utility/text-width";
import { FONT_ADVANCE } from "@sharadox/sharadox-web-library/content/font-advance";

test("adds up Geist's advances at the size, with the letter spacing after each character", () => {
  const expected = ((FONT_ADVANCE[600].A + FONT_ADVANCE[600].b) * 50) / 1000 - 4;
  expect(textWidth("Ab", { size: 50, weight: 600, letterSpacing: -2 })).toBeCloseTo(expected);
  expect(textWidth("Ab", { size: 50, weight: 400 })).toBeCloseTo(
    ((FONT_ADVANCE[400].A + FONT_ADVANCE[400].b) * 50) / 1000,
  );
});

test("counts a character Geist lacks as a wide one, so lines break early rather than late", () => {
  expect(textWidth("漢", { size: 100, weight: 400 })).toBe(60);
});
