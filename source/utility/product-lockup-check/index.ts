import { SHARADOX_PRODUCT_ICON } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";
import type { SharadoxLockupProduct } from "@sharadox/sharadox-web-library/utility/product-lockup-check/type";

/**
 * Whether a Sharadox product carries a lockup in its header, "[icon] / [product icon] Calendar" (owner's rule,
 * 2026-12-26): only the products the brand gives a header icon (`SHARADOX_PRODUCT_ICON`, Sharadox Calendar and Sharadox
 * Credentials). Every other site and section (the account, sharadox.com's Portfolio) shows the plain Sharadox logo.
 *
 * @example
 * hasProductLockup("calendar"); // true
 * hasProductLockup("account"); // false
 */
export function hasProductLockup(product: SharadoxProduct | undefined): product is SharadoxLockupProduct {
  return product !== undefined && Object.hasOwn(SHARADOX_PRODUCT_ICON, product);
}
