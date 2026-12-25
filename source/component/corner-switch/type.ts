import type { StyleConfiguration } from "@sharadox/style-web-library/definition/type";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface CornerSwitchProperties {
  locale: Locale;
  /** The site's styles; the switch shows their "corner" group, and nothing without one. */
  configuration: StyleConfiguration;
  className?: string;
}
