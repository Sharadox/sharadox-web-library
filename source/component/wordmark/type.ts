import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";

export interface WordmarkProperties {
  href: string;
  /**
   * On a product's own site, sharadox.com's home on the same branch: with `product`, the lockup becomes two links,
   * "[icon] Sharadox" there and "/ Account" to `href`.
   */
  home?: string;
  /** Only the icon (or "[icon] / Portfolio") where the bar has no room; the full logo everywhere else. */
  compact?: boolean;
  /** The product or main section the page is in (`mainSection(path)`): its lockup in place of the logotype. */
  product?: SharadoxProduct;
}
