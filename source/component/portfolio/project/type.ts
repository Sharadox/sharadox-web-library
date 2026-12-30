import type { Project } from "@sharadox/sharadox-web-library/component/portfolio/type";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface ProjectProperties {
  project: Project;
  /** Its place in the list, shown as "01". */
  index: number;
  locale: Locale;
  /** Its title's heading level: 3 under the home page's Portfolio section (by default), 2 on the Portfolio's own page. */
  level?: 2 | 3;
}
