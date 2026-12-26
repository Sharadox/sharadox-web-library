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
   * The page's path after the locale ("/portfolio/…"): a page in a main section (`mainSection`) gets its lockup, as the
   * bar draws it. `pageShareImage` passes it.
   */
  path?: string;
  /**
   * The Sharadox product whose lockup heads the card ("[icon] Sharadox / Design"): the main section of `path` by
   * default, the Sharadox logotype without one.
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
