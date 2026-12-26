import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";

export interface WordmarkProperties {
  /** This site's home (`/<locale>`): the product's part leads there on a product's site. */
  href: string;
  /** sharadox.com's home on the same branch, on another site of the family: the owner's logo (or part) leads there. */
  home?: string;
  /** The site's product: a lockup for a product with a header icon (`hasProductLockup`), the plain logo otherwise. */
  product?: SharadoxProduct;
  /** The language the links are named in; English by default. */
  locale?: Locale;
}
