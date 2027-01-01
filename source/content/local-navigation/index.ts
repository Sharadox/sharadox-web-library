import type { LocalNavigationItem } from "@sharadox/sharadox-design-web-library/local-navigation/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DESIGN, DESIGN_PIECE, designPieceName, type DesignGroup } from "@sharadox/sharadox-web-library/content/design";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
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

/** Each design group's icon in the design system's local navigation. */
const DESIGN_GROUP_ICON = {
  layout: "menu",
  control: "switch",
  floating: "more-horizontal",
  communication: "bell",
  foundation: "code",
} as const satisfies Record<DesignGroup, string>;

/** Each foundation page's icon in the design system's local navigation. */
const DESIGN_FOUNDATION_ICON = { color: "sun", font: "align-left", icon: "grip", brand: "tag" } as const;

/**
 * The design system's local navigation (`/design`), in a language: its overview, the colors, fonts, icons and brand,
 * then each group of pieces (Layout, Controls, Floating, Communication, Foundation) as a submenu of its pieces' pages,
 * alphabetical.
 *
 * @example
 * designNavigation("en")[1]; // { label: "Colors", href: "/en/design/color", icon: "sun" }
 */
export function designNavigation(locale: Locale): LocalNavigationItem[] {
  const pieces = Object.keys(DESIGN_SOURCE).sort();
  return [
    { label: translate(DESIGN.overview, locale), href: `/${locale}${DESIGN.path}`, icon: "home" },
    ...(Object.keys(DESIGN_FOUNDATION_ICON) as (keyof typeof DESIGN_FOUNDATION_ICON)[]).map((page) => ({
      label: translate(DESIGN.foundation[page].title, locale),
      href: `/${locale}${DESIGN.foundation[page].path}`,
      icon: DESIGN_FOUNDATION_ICON[page],
    })),
    ...(Object.keys(DESIGN_GROUP_ICON) as DesignGroup[]).map((group) => ({
      label: translate(DESIGN.group[group], locale),
      icon: DESIGN_GROUP_ICON[group],
      items: pieces
        .filter((piece) => DESIGN_PIECE[piece]!.group === group)
        .map((piece) => ({ label: designPieceName(piece), href: `/${locale}${DESIGN.component.path}/${piece}` })),
    })),
  ];
}
