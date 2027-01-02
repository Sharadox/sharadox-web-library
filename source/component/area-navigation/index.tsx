import { LocalNavigation } from "@sharadox/sharadox-design-web-library/local-navigation";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { LAYOUT, LAYOUT_STORAGE_KEY } from "@sharadox/sharadox-web-library/content/layout";
import { DOCUMENTATION } from "@sharadox/sharadox-web-library/content/documentation";
import {
  documentationNavigation,
  legalNavigation,
  portfolioNavigation,
} from "@sharadox/sharadox-web-library/content/local-navigation";
import { SECTION } from "@sharadox/sharadox-web-library/content/section";
import type { AreaNavigationProperties } from "@sharadox/sharadox-web-library/component/area-navigation/type";

/** Each area's name and rows. */
const AREAS = {
  portfolio: { label: SECTION.portfolio, items: portfolioNavigation },
  documentation: { label: DOCUMENTATION.title, items: documentationNavigation },
  legal: { label: LAYOUT.legal, items: legalNavigation },
} as const;

/**
 * An area's local navigation on sharadox.com, in its column at the page's start (`LocalNavigation`): the Portfolio's
 * (All Projects, then each project as a submenu), the documentation's (its overview, the design system's submenu, then
 * each library's) or the legal pages' (the privacy policy and the license). One width
 * and state for every area, remembered on the device. `AreaBody` puts it beside the area's pages, kept while they change.
 *
 * @example
 * <ApplicationBody as="div" start={<AreaNavigation locale={locale} area="portfolio" />}>{children}</ApplicationBody>
 */
export function AreaNavigation({ locale, area }: AreaNavigationProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const { label, items } = AREAS[area];
  return (
    <LocalNavigation
      label={t(label)}
      items={items(locale)}
      storageKey={LAYOUT_STORAGE_KEY.localNavigation}
      words={{
        fold: t(LAYOUT.column.fold),
        open: t(LAYOUT.column.open),
        hide: t(LAYOUT.column.hide),
        resize: t(LAYOUT.column.resize),
        close: t(LAYOUT.column.close),
        back: t(LAYOUT.back),
      }}
    />
  );
}
