import type { PageOutlineItem } from "@sharadox/sharadox-design-web-library/page-outline/type";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface SiteOutlineProperties {
  locale: Locale;
  /** The page's headings; read from the page (its `h2` and `h3`) when not given. */
  items?: readonly PageOutlineItem[];
  /** The headings to read from the page instead of its `h2` and `h3`. */
  selector?: string;
}
