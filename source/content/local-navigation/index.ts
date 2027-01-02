import type { LocalNavigationItem } from "@sharadox/sharadox-design-web-library/local-navigation/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DESIGN, DESIGN_PIECE, designPieceName, type DesignGroup } from "@sharadox/sharadox-web-library/content/design";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import {
  DOCUMENTATION,
  documentationLibraries,
  documentationLibraryPath,
  documentationModulePath,
} from "@sharadox/sharadox-web-library/content/documentation";
import { DOCUMENTATION_INDEX } from "@sharadox/sharadox-web-library/content/documentation-index";
import type { DocumentationRepository } from "@sharadox/sharadox-web-library/content/documentation-root";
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
 * The design system's rows in the documentation's local navigation, in a language: its overview, its guide, the
 * colors, fonts, icons and brand, then each group of pieces (Layout, Controls, Floating, Communication, Foundation) as
 * a submenu of its pieces' pages, alphabetical, then its other modules (More Modules).
 *
 * @example
 * designNavigation("en")[2]; // { label: "Colors", href: "/en/documentation/design/color", icon: "sun" }
 */
export function designNavigation(locale: Locale): LocalNavigationItem[] {
  const pieces = Object.keys(DESIGN_SOURCE).sort();
  const repository = "sharadox-design-web-library";
  return [
    { label: translate(DESIGN.overview, locale), href: `/${locale}${DESIGN.path}`, icon: "home" },
    { label: translate(DESIGN.guide.title, locale), href: `/${locale}${DESIGN.guide.path}`, icon: "document-check" },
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
    {
      label: translate(DOCUMENTATION.moreModules, locale),
      icon: "more-vertical",
      items: DOCUMENTATION_INDEX[repository].modules
        .filter((module) => !(module in DESIGN_SOURCE))
        .map((module) => ({ label: module, href: `/${locale}${documentationModulePath(repository, module)}` })),
    },
  ];
}

/**
 * A library's rows in the documentation's local navigation, in a language: its overview, then its modules, those in
 * a folder (`component/logo`) as a submenu per folder.
 *
 * @example
 * libraryNavigation("en", "icon-web-library")[1]; // { label: "brand-icon", href: "/en/documentation/icon-web-library/brand-icon" }
 */
function libraryNavigation(locale: Locale, repository: DocumentationRepository): LocalNavigationItem[] {
  const row = (module: string, label: string) => ({
    label,
    href: `/${locale}${documentationModulePath(repository, module)}`,
  });
  const rows: LocalNavigationItem[] = [];
  for (const module of DOCUMENTATION_INDEX[repository].modules) {
    const [folder, ...rest] = module.split("/");
    if (rest.length === 0) {
      rows.push(row(module, module));
      continue;
    }
    const group = rows.find((item) => item.items && item.label === folder);
    const item = row(module, rest.join("/"));
    if (group) (group.items as LocalNavigationItem[]).push(item);
    else rows.push({ label: folder!, icon: "code", items: [item] });
  }
  return [
    {
      label: translate(DOCUMENTATION.overview, locale),
      href: `/${locale}${documentationLibraryPath(repository)}`,
      icon: "home",
    },
    ...rows,
  ];
}

/**
 * The documentation's local navigation (`/documentation`), in a language: its overview, the design system's submenu
 * (`designNavigation`), then each library's (`libraryNavigation`), named after its repository.
 *
 * @example
 * documentationNavigation("en")[1].label; // "Design"
 */
export function documentationNavigation(locale: Locale): LocalNavigationItem[] {
  return [
    { label: translate(DOCUMENTATION.overview, locale), href: `/${locale}${DOCUMENTATION.path}`, icon: "home" },
    { label: translate(DESIGN.title, locale), icon: "grip", items: designNavigation(locale) },
    ...documentationLibraries().map((repository) => ({
      label: repository,
      icon: "code" as const,
      items: libraryNavigation(locale, repository),
    })),
  ];
}
