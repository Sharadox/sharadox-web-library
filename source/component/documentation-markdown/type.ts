import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface DocumentationMarkdownProperties {
  /** The page's language: its code blocks' copy buttons speak it. */
  locale: Locale;
  /** A library's own Markdown: a guide, or the words of its JSDoc (never a visitor's). */
  markdown: string;
  /** Draws it as words inside a line (a table's cell), without a paragraph around them. */
  inline?: boolean;
}
