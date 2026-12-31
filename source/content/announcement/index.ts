import type { Announcement } from "@sharadox/sharadox-design-web-library/announcement-bar/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import { PORTFOLIO } from "@sharadox/sharadox-web-library/content/portfolio";

/**
 * Sharadox's announcements to every visitor (news and warnings, over the header's row), first shown first. A new one
 * gets a new `id`, so it shows again to everyone who closed the others. For now one sample, for the owner's review.
 */
const ANNOUNCEMENTS = [
  {
    id: "announcement-sample-2026-12-31",
    text: {
      en: "Announcements like this one bring news and warnings. Close it with the X.",
      pt: "Anúncios como este trazem novidades e avisos. Feche-o com o X.",
    },
    link: { path: PORTFOLIO.path, label: { en: "See Our Work", pt: "Ver o Nosso Trabalho" } },
  },
] as const;

/**
 * Sharadox's announcements in a language, each link leading to its page in it.
 *
 * @example
 * siteAnnouncements("en")[0].link; // { href: "/en/portfolio", label: "See Our Work" }
 */
export function siteAnnouncements(locale: Locale): Announcement[] {
  return ANNOUNCEMENTS.map((announcement) => ({
    id: announcement.id,
    text: translate(announcement.text, locale),
    link: { href: `/${locale}${announcement.link.path}`, label: translate(announcement.link.label, locale) },
  }));
}
