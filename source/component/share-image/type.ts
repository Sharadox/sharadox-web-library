import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface ShareImageOptions {
  locale: Locale;
  width: number;
  height: number;
  /** The page's title, in its language, in place of the slogan; the home page has none (its card is the slogan). */
  title?: string;
  /** The page's description, in its language, under its title. */
  description?: string;
  /** The site's address under the text: "sharadox.com" by default. */
  site?: string;
}
