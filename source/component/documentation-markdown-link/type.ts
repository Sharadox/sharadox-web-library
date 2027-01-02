import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface DocumentationMarkdownLinkProperties {
  locale: Locale;
  /** The page's address after its locale (`/documentation/icon-web-library`); its Markdown is at `<path>.md`. */
  path: string;
}
