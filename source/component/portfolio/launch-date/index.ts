import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

/** The day a project went live, the way the language says it: "November 17, 2026", "17 de novembro de 2026". */
export const launchDate = (date: string, locale: Locale) =>
  new Intl.DateTimeFormat(LOCALES.regionalTag(locale), { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
