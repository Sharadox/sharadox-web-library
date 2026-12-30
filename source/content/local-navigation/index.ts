import type { LocalNavigationItem } from "@sharadox/sharadox-design-web-library/local-navigation/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { LICENSE } from "@sharadox/sharadox-web-library/content/license";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import { PORTFOLIO } from "@sharadox/sharadox-web-library/content/portfolio";
import { PRIVACY_PAGE } from "@sharadox/sharadox-web-library/content/privacy";

/** The local navigations' own words. */
export const LOCAL_NAVIGATION = {
  allProjects: { en: "All Projects", pt: "Todos os Projetos" },
  overview: { en: "Overview", pt: "Visão Geral" },
  website: { en: "Website", pt: "Website" },
} as const;

/**
 * The Portfolio's local navigation, in a language: All Projects, then each project as a submenu (its page, and its
 * website, which opens in a new tab).
 *
 * @example
 * portfolioNavigation("en")[0]; // { label: "All Projects", href: "/en/portfolio", icon: "home" }
 */
export function portfolioNavigation(locale: Locale): LocalNavigationItem[] {
  return [
    { label: translate(LOCAL_NAVIGATION.allProjects, locale), href: `/${locale}${PORTFOLIO.path}`, icon: "home" },
    ...PORTFOLIO.projects.map((project): LocalNavigationItem => ({
      label: project.client,
      icon: "image",
      items: [
        {
          label: translate(LOCAL_NAVIGATION.overview, locale),
          href: `/${locale}${PORTFOLIO.path}/${project.key}`,
          icon: "information",
        },
        { label: translate(LOCAL_NAVIGATION.website, locale), href: project.url, icon: "external" },
      ],
    })),
  ];
}

/**
 * The legal pages' local navigation, in a language: the privacy policy and the license.
 *
 * @example
 * legalNavigation("pt")[0].label; // "Política de Privacidade"
 */
export function legalNavigation(locale: Locale): LocalNavigationItem[] {
  return [
    { label: translate(PRIVACY_PAGE.title, locale), href: `/${locale}${PRIVACY_PAGE.path}`, icon: "shield" },
    { label: translate(LICENSE.title, locale), href: `/${locale}${LICENSE.path}`, icon: "document-check" },
  ];
}
