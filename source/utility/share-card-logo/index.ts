import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";
import {
  SHARADOX_ICON,
  SHARADOX_LOGOTYPE,
  SHARADOX_NAME,
  SHARADOX_PRODUCT_NAME,
} from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { drawingSvg } from "@sharadox/sharadox-brand-web-library/drawing-svg";
import type { Drawing } from "@sharadox/sharadox-brand-web-library/drawing-read/type";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";
import type { ShareCardLogo } from "@sharadox/sharadox-web-library/utility/share-card-logo/type";

/**
 * icon-web-library's `slash` (square, on its 32 grid), drawn between the Sharadox name and a product's as
 * `SharadoxProductLockup` draws it. Written out because this library still uses icon-web-library 0.6, which has no
 * `slash`; import `ICON_PATHS.slash.square` once it moves to 0.9.
 */
const SLASH = "M11.36,26.42h2.77l6.51,-18.92h-2.77z";
/** Where the slash's stroke starts and ends across its 32 grid. */
const SLASH_LEFT = 11.36;
/** The gap between the lockup's parts, on the 32 grid. */
const GAP = 8;

const address = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/** A drawing's paths, placed at `x` on the 32 grid. */
const placed = ({ paths }: Drawing, x: number) =>
  paths
    .map(
      (path) =>
        `<path d="${path.d}" transform="translate(${x + path.x} ${path.y})"${path.evenOdd ? ' fill-rule="evenodd"' : ""}/>`,
    )
    .join("");

/**
 * The logo heading a share card, `height` pixels high, white on black (the brand's `black` color style): the Sharadox
 * logotype, or a product's lockup "[icon] Sharadox / Design" as the product's header draws it (the logo parts in the
 * brand color, the slash in the middleground).
 *
 * @example
 * const logo = shareCardLogo(36, "design");
 * <img src={logo.src} width={logo.width} height={logo.height} alt="" />;
 */
export function shareCardLogo(height: number, product?: SharadoxProduct): ShareCardLogo {
  const color = brandColor("black");
  if (!product) {
    const svg = drawingSvg(SHARADOX_LOGOTYPE, { color, height });
    return { src: address(svg), width: (SHARADOX_LOGOTYPE.width * height) / SHARADOX_LOGOTYPE.height, height };
  }
  const name = SHARADOX_ICON.width + GAP;
  const slash = name + SHARADOX_NAME.width + GAP - SLASH_LEFT;
  const productX = slash + 32 - SLASH_LEFT + GAP;
  const total = productX + SHARADOX_PRODUCT_NAME[product].width;
  const width = (total * height) / 32;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} 32" width="${width}" height="${height}">` +
    `<g fill="${color}">${placed(SHARADOX_ICON, 0)}${placed(SHARADOX_NAME, name)}${placed(SHARADOX_PRODUCT_NAME[product], productX)}</g>` +
    `<path d="${SLASH}" transform="translate(${slash} 0)" fill="${brandColor("black", "middleground")}"/></svg>`;
  return { src: address(svg), width, height };
}
