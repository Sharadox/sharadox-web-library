import type { Locale, Translated } from "@sharadox/sharadox-web-library/content/locale/type";

/** Where in the browser a site keeps something. */
export type ConsentStoragePlace = "local-storage" | "session-storage" | "indexed-database" | "cookie";

/** Something a site keeps in the browser on its own, beyond what every Sharadox site keeps, listed in the panel. */
export interface ConsentStorage {
  /** Its name as the browser shows it (a storage key or a cookie name), or a short description ("Device key"). */
  name: string;
  /** Where it is kept. */
  place: ConsentStoragePlace;
  /** What it is for and how long it is kept, in full sentences. */
  text: Translated;
}

export interface ConsentProperties {
  locale: Locale;
  /** The site's domain, named under Required ("for every site at micaelpires.com"); sharadox.com's by default. */
  domain?: string;
  /** The site's own browser storage, listed under Required after what every Sharadox site keeps. None by default. */
  storage?: readonly ConsentStorage[];
}
