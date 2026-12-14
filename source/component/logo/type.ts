import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";

export interface LogoProperties {
  /** The product or main section whose lockup it is ("[icon] Sharadox / Portfolio"); the Sharadox logotype without one. */
  product?: SharadoxProduct;
  /**
   * The bar's: where it has no room, the logotype leaves only the icon (at sharadox.com's phone menu width, 1200px and
   * below) and a lockup only "[icon] / Portfolio" (below 1280px, where the design site's menu folds).
   */
  compact?: boolean;
}
