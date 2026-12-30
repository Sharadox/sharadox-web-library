import type { ShareCardPage } from "@sharadox/metadata-web-library/share-card/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { LICENSE } from "@sharadox/sharadox-web-library/content/license";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import { PORTFOLIO } from "@sharadox/sharadox-web-library/content/portfolio";
import { PRIVACY_PAGE } from "@sharadox/sharadox-web-library/content/privacy";
import { SECTION } from "@sharadox/sharadox-web-library/content/section";
import { SIGN_IN_NOTICE, SIGN_IN_PATH } from "@sharadox/sharadox-web-library/content/sign-in";

/**
 * Every page of sharadox.com in a language, with its own title and description: the one place the pages' metadata
 * (`siteMetadata`), the sitemap and their share cards (each page segment's `opengraph-image`, `pageShareImage`) read them from. The home page has no title
 * of its own here: its card is the brand's line, and its metadata the site's (the layout's).
 *
 * @example
 * sitePages("pt").map((page) => page.path); // ["", "/portfolio", "/portfolio/…", "/license", "/privacy", "/sign-in"]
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
    ...[LICENSE, PRIVACY_PAGE].map((page) => ({
      path: page.path,
      title: translate(page.title, locale),
      description: translate(page.description, locale),
    })),
    {
      path: SIGN_IN_PATH,
      title: translate(SIGN_IN_NOTICE.title, locale),
      description: translate(SIGN_IN_NOTICE.description, locale),
    },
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
