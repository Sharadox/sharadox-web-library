import type { ReactNode } from "react";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import type { NavigationProperties } from "@sharadox/sharadox-web-library/component/navigation/type";
import type { FooterProperties } from "@sharadox/sharadox-web-library/component/footer/type";

export interface PageFrameProperties {
  locale: Locale;
  /** The page's path after the locale ("/privacy"); the home page by default. */
  path?: string;
  /** The bar's settings for another site of the family (its logo, links, action, styles); Sharadox's by default. */
  navigation?: Omit<NavigationProperties, "locale" | "path">;
  /** The footer's settings for another site of the family (its brand, sections, credit…); Sharadox's by default. */
  footer?: Omit<FooterProperties, "locale" | "path">;
  /** Before the navigation (a notice above the bar). */
  before?: ReactNode;
  /** Right after the navigation, outside the page's content (a section indicator). */
  aside?: ReactNode;
  /** After the footer (a bar fixed to the bottom of the screen). */
  after?: ReactNode;
  /** The page's own content, inside `<main>`. */
  children: ReactNode;
}
