import { SHARADOX_PRODUCT_NAME } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";

/**
 * The main section a page of a Sharadox site belongs to, by the first segment of its path after the locale, when the
 * brand draws that section's name (sharadox-brand-web-library's `<key>/name`, declared once in its configuration):
 * its pages carry the lockup "[icon] Sharadox / Portfolio" in the bar and on their share cards. Undefined for the home
 * page and every page outside one.
 *
 * @example
 * mainSection("/portfolio/luis-pires-decor-website-and-rebranding"); // "portfolio"
 * mainSection("/privacy"); // undefined
 */
export function mainSection(path: string): SharadoxProduct | undefined {
  const [, segment = ""] = path.split("/");
  return Object.hasOwn(SHARADOX_PRODUCT_NAME, segment) ? (segment as SharadoxProduct) : undefined;
}
