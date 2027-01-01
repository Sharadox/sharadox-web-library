import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface DesignExampleProperties {
  locale: Locale;
  /** The piece's folder in the design system (`button`, `screen-panel`). */
  piece: string;
}
