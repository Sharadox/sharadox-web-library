import type { ReactNode } from "react";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface SiteLayoutProperties {
  locale: Locale;
  /** The page (an `ApplicationBody`, or an area's layout holding them). */
  children: ReactNode;
}
