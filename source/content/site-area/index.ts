import type { SiteArea } from "@sharadox/sharadox-web-library/component/area-navigation/type";

/** The first segment of each area's addresses. */
const AREA_SEGMENTS: Record<string, SiteArea> = {
  portfolio: "portfolio",
  design: "design",
  privacy: "legal",
  license: "legal",
};

/**
 * The area of sharadox.com with a local navigation that an address (after its locale) belongs to: the Portfolio (its
 * index and every project's page), the design system (`/design` and every page under it) or the legal pages (the
 * privacy policy, the license); undefined for any other page.
 *
 * @example
 * siteArea("/portfolio/luis-pires-decor-website-and-rebranding"); // "portfolio"
 * siteArea("/license"); // "legal"
 */
export function siteArea(path: string): SiteArea | undefined {
  return AREA_SEGMENTS[path.split("/")[1] ?? ""];
}
