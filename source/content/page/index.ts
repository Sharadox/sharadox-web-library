import type { ShareCardPage } from "@sharadox/metadata-web-library/share-card/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { ACCOUNT_PAGE } from "@sharadox/sharadox-web-library/content/account-page";
import { DESIGN, DESIGN_PIECE, designPieceName } from "@sharadox/sharadox-web-library/content/design";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import { LICENSE } from "@sharadox/sharadox-web-library/content/license";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import { PORTFOLIO } from "@sharadox/sharadox-web-library/content/portfolio";
import { PRIVACY_PAGE } from "@sharadox/sharadox-web-library/content/privacy";
import { SECTION } from "@sharadox/sharadox-web-library/content/section";

/**
 * Every page of sharadox.com in a language, with its own title and description: the one place the pages' metadata
 * (`siteMetadata`), the sitemap and their share cards (each page segment's `opengraph-image`, `pageShareImage`) read them from. The home page has no title
 * of its own here: its card is the brand's line, and its metadata the site's (the layout's).
 *
 * @example
 * sitePages("pt").map((page) => page.path); // ["", "/portfolio", "/portfolio/…", "/license", "/privacy", "/account", "/design", …]
 */
export function sitePages(locale: Locale): ShareCardPage[] {
  return [
    { path: "" },
    {
      path: PORTFOLIO.path,
      title: translate(SECTION.portfolio, locale),
      description: translate(PORTFOLIO.text, locale),
    },
    ...PORTFOLIO.projects.map((project) => ({
      path: `${PORTFOLIO.path}/${project.key}`,
      title: project.title,
      description: translate(project.text, locale),
    })),
    ...[LICENSE, PRIVACY_PAGE, ACCOUNT_PAGE, DESIGN, ...Object.values(DESIGN.foundation)].map((page) => ({
      path: page.path,
      title: translate(page.title, locale),
      description: translate(page.description, locale),
    })),
    ...Object.keys(DESIGN_SOURCE)
      .sort()
      .map((piece) => ({
        path: `${DESIGN.component.path}/${piece}`,
        title: designPieceName(piece),
        description: translate(DESIGN_PIECE[piece]!.description, locale),
      })),
  ];
}

/**
 * One page of sharadox.com, by its address after the locale, in a language; undefined when there is none.
 *
 * @example
 * sitePage("en", "/privacy"); // { path: "/privacy", title: "Privacy Policy", description: "…" }
 */
export function sitePage(locale: Locale, path: string): ShareCardPage | undefined {
  return sitePages(locale).find((page) => page.path === path);
}
