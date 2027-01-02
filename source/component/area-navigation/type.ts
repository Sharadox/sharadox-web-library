import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

/** The areas of sharadox.com with a local navigation. */
export type SiteArea = "portfolio" | "documentation" | "legal";

export interface AreaNavigationProperties {
  locale: Locale;
  area: SiteArea;
}
