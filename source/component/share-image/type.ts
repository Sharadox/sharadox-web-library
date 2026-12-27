import type { ShareCardLogo } from "@sharadox/sharadox-web-library/utility/share-card-logo/type";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface ShareImageOptions {
  locale: Locale;
  width: number;
  height: number;
  /** The page's title, in its language, in place of the slogan; the home page has none (its card is the slogan). */
  title?: string;
  /** The page's description, in its language, under its title. */
  description?: string;
  /**
   * The page's path after the locale, which `pageShareImage` passes; the card no longer depends on it (a main section
   * shows the plain logo since the owner's rule of 2026-12-26).
   */
  path?: string;
  /**
   * The site's Sharadox product: a product with a header icon (`hasProductLockup`) heads the card with its lockup,
   * "[icon] / [product icon] Calendar"; any other, or none, with the Sharadox logotype.
   */
  product?: SharadoxProduct;
  /** The site's address under the text: "sharadox.com" by default. */
  site?: string;
  /** Another site of the family's logo, in place of Sharadox's (white, for the black card). */
  logo?: ShareCardLogo;
  /** The home card's lines, in place of the Sharadox slogan. */
  headline?: readonly string[];
  /** The globe behind the words ("Atlas"); plain black without it. Default true. */
  background?: boolean;
}
