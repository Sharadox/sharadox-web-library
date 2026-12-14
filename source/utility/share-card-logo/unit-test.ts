// @vitest-environment node
import { expect, test } from "vitest";
import { shareCardLogo } from "@sharadox/sharadox-web-library/utility/share-card-logo";
import { SHARADOX_LOGOTYPE } from "@sharadox/sharadox-brand-web-library/brand-drawing";

const svg = (src: string) => Buffer.from(src.replace("data:image/svg+xml;base64,", ""), "base64").toString();

test("draws the Sharadox logotype in white at the height asked", () => {
  const logo = shareCardLogo(36);
  expect(logo.height).toBe(36);
  expect(logo.width).toBeCloseTo((SHARADOX_LOGOTYPE.width * 36) / SHARADOX_LOGOTYPE.height);
  expect(svg(logo.src)).toContain(`viewBox="0 0 ${SHARADOX_LOGOTYPE.width} 32"`);
  expect(svg(logo.src).toLowerCase()).toContain("#ffffff");
});

test("draws a product's lockup, the slash in the middleground, wider than the logotype", () => {
  const logo = shareCardLogo(36, "design");
  expect(logo.height).toBe(36);
  expect(logo.width).toBeGreaterThan(shareCardLogo(36).width);
  const drawn = svg(logo.src);
  expect(drawn).toContain('<g fill="#ffffff">');
  expect(drawn).toContain('fill="#a1a1a1"');
  expect(drawn).toContain(`height="36"`);
});
