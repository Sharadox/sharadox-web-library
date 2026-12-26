import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";

export interface LogoProperties {
  /**
   * The site's product: a product with a header icon (`hasProductLockup`: Sharadox Calendar, Sharadox Credentials)
   * draws its lockup; any other (the account, a main section) the plain Sharadox logotype.
   */
  product?: SharadoxProduct;
}
