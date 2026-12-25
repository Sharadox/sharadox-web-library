import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface LanguageSwitchProperties {
  locale: Locale;
  /**
   * The page's path after the locale, for example "/license"; the home page by default. Section links then point to
   * the home page, and the language links keep the visitor on this page.
   */
  path?: string;
  /** A class for the switch's box, for the place it sits in (the bar, or the phone menu). */
  className?: string;
}
