import type { ReactNode } from "react";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface ApplicationFrameProperties {
  /** The site's product (`account`); the main site (`index`) by default. */
  product?: string;
  locale: Locale;
  children: ReactNode;
}
