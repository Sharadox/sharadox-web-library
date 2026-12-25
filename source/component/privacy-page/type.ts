import type { PrivacyOptions } from "@sharadox/privacy-web-library/privacy-policy/type";
import type { Locale, Translated } from "@sharadox/sharadox-web-library/content/locale/type";

export interface PrivacyPageProperties {
  locale: Locale;
  /** The whole policy of another site of the family (its controller, what it collects); sharadox.com's by default. */
  policy?: PrivacyOptions;
  /** What else this site keeps in the browser, after the language and style. */
  remembered?: readonly Translated[];
}
