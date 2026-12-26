// @vitest-environment node
import { expect, test } from "vitest";
import { SHARADOX_ICON } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { MARK_DATA_URL, MARK_SVG } from "@sharadox/sharadox-web-library/content/mark";

test("the mark is the brand's rounded icon in white, filling its square edge to edge", () => {
  expect(MARK_SVG).toContain('viewBox="0 0 32 32"');
  expect(MARK_SVG).toContain('fill="#FFFFFF"');
  expect(MARK_SVG).toContain(`d="${SHARADOX_ICON.paths[0]!.d}"`);
  expect(Buffer.from(MARK_DATA_URL.replace("data:image/svg+xml;base64,", ""), "base64").toString()).toBe(MARK_SVG);
});
