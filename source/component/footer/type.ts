import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface FooterProperties {
  locale: Locale;
  /**
   * The page's path after the locale, for example "/license"; the home page by default. Section links then point to
   * the home page, and the language links keep the visitor on this page.
   */
  path?: string;
  /** sharadox.com's address on the same branch, on a product's own site (see `PageFrameProperties`). */
  mainSite?: string;
  /** The product whose lockup the logo is, on its own site. */
  product?: SharadoxProduct;
  /** Account Settings' address, for the Account link; none without it. */
  account?: string;
}
