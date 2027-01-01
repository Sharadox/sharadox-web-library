import type { GlobalNavigationItem } from "@sharadox/sharadox-design-web-library/global-navigation/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import { LAYOUT } from "@sharadox/sharadox-web-library/content/layout";
import { LICENSE } from "@sharadox/sharadox-web-library/content/license";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import { PORTFOLIO } from "@sharadox/sharadox-web-library/content/portfolio";
import { PRIVACY_PAGE } from "@sharadox/sharadox-web-library/content/privacy";
import { SECTION } from "@sharadox/sharadox-web-library/content/section";

/**
 * The header's global navigation on sharadox.com, in a language: Home (marked only on itself), Portfolio (on it and
 * every project's page), Design (the design system, on it and every page under it) and Legal, a dropdown with the privacy policy and the license.
 *
 * @example
 * globalNavigation("en")[1]; // { label: "Portfolio", href: "/en/portfolio" }
 */
export function globalNavigation(locale: Locale): GlobalNavigationItem[] {
  return [
    { label: translate(LAYOUT.home, locale), href: `/${locale}`, exact: true },
    { label: translate(SECTION.portfolio, locale), href: `/${locale}${PORTFOLIO.path}` },
    { label: translate(DESIGN.title, locale), href: `/${locale}${DESIGN.path}` },
    {
      label: translate(LAYOUT.legal, locale),
      items: [
        { label: translate(PRIVACY_PAGE.title, locale), href: `/${locale}${PRIVACY_PAGE.path}` },
        { label: translate(LICENSE.title, locale), href: `/${locale}${LICENSE.path}` },
      ],
    },
  ];
}
