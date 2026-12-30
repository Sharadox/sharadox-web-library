import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import type { PORTFOLIO } from "@sharadox/sharadox-web-library/content/portfolio";

/** One project of the portfolio. */
export type Project = (typeof PORTFOLIO.projects)[number];

export interface PortfolioProperties {
  locale: Locale;
  /** Its title's heading level: 2 as a section of the home page, 1 as the Portfolio's own page. */
  level?: 1 | 2;
}
