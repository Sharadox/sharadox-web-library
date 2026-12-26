// @vitest-environment node
import { expect, test } from "vitest";
import { shareCardLogo } from "@sharadox/sharadox-web-library/utility/share-card-logo";
import {
  SHARADOX_ICON,
  SHARADOX_LOGOTYPE,
  SHARADOX_PRODUCT_ICON,
  SHARADOX_PRODUCT_NAME,
} from "@sharadox/sharadox-brand-web-library/brand-drawing";

const svg = (src: string) => Buffer.from(src.replace("data:image/svg+xml;base64,", ""), "base64").toString();

test("draws the Sharadox logotype in white at the height asked", () => {
  const logo = shareCardLogo(36);
  expect(logo.height).toBe(36);
  expect(logo.width).toBeCloseTo((SHARADOX_LOGOTYPE.width * 36) / SHARADOX_LOGOTYPE.height);
  expect(svg(logo.src)).toContain(`viewBox="0 0 ${SHARADOX_LOGOTYPE.width} 32"`);
  expect(svg(logo.src).toLowerCase()).toContain("#ffffff");
});

test("draws a product's lockup as its header does: the owner's icon, the slash in the middleground, the product's icon and name", () => {
  const logo = shareCardLogo(36, "credentials");
  expect(logo.height).toBe(36);
  const drawn = svg(logo.src);
  expect(drawn).toContain('<g fill="#ffffff">');
  expect(drawn).toContain('fill="#a1a1a1"');
  expect(drawn).toContain(`height="36"`);
  // The icon, the glyph and the name: every path of each, and no Sharadox name.
  const paths =
    SHARADOX_ICON.paths.length +
    SHARADOX_PRODUCT_ICON.credentials.paths.length +
    SHARADOX_PRODUCT_NAME.credentials.paths.length;
  expect(drawn.match(/<path /g)).toHaveLength(paths + 1);
});

test("a site or section that isn't a product gets the plain logotype", () => {
  expect(shareCardLogo(36, "design")).toEqual(shareCardLogo(36));
});
