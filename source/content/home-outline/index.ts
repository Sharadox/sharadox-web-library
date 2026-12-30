import type { PageOutlineItem } from "@sharadox/sharadox-design-web-library/page-outline/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import { NAVIGATION } from "@sharadox/sharadox-web-library/content/navigation";

/**
 * The home page's On This Page, in a language: its sections (About, Services, Capabilities, Portfolio, Process,
 * Questions, Contact), each leading to its own element.
 *
 * @example
 * homeOutline("en")[0]; // { id: "about", label: "About", level: 2 }
 */
export function homeOutline(locale: Locale): PageOutlineItem[] {
  return NAVIGATION.links.map((section) => ({ id: section.id, label: translate(section, locale), level: 2 }));
}
