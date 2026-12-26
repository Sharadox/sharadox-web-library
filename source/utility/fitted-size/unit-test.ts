import { expect, test } from "vitest";
import { fittedSize } from "@sharadox/sharadox-web-library/utility/fitted-size";
import { SLOGAN_LINES } from "@sharadox/sharadox-web-library/content/slogan";
import { textWidth } from "@sharadox/sharadox-web-library/utility/text-width";

const SLOGAN = { size: 80, weight: 600, tracking: -0.045, width: 520 } as const;

test("keeps the English slogan at its full size", () => {
  expect(fittedSize(SLOGAN_LINES.en, SLOGAN)).toBe(80);
});

test("shrinks the Portuguese slogan until its widest line fits", () => {
  const size = fittedSize(SLOGAN_LINES.pt, SLOGAN);
  expect(size).toBe(74);
  const widest = (at: number) =>
    Math.max(...SLOGAN_LINES.pt.map((line) => textWidth(line, { size: at, weight: 600, letterSpacing: -0.045 * at })));
  expect(widest(size)).toBeLessThanOrEqual(520);
  expect(widest(size + 1)).toBeGreaterThan(520);
});
