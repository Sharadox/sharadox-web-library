import type { ReactNode } from "react";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";
import type { StyleConfiguration } from "@sharadox/style-web-library/definition/type";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

/** The account's two places in the bar. */
export interface NavigationAccount {
  /** Before the call to start a project while nobody is signed in: the Sign In button. */
  signedOut: ReactNode;
  /** After it while someone is: the Communication bell and the Avatar with its menu. */
  signedIn: ReactNode;
}

/** A section the bar links to: its id on the home page and its name in each language. */
export interface NavigationLink {
  id: string;
  en: string;
  pt: string;
}

export interface NavigationProperties {
  locale: Locale;
  /**
   * The page's path after the locale, for example "/license"; the home page by default. Section links then point to
   * the home page, and the language links keep the visitor on this page.
   */
  path?: string;
  /** sharadox.com's address on the same branch, on a product's own site (see `PageFrameProperties`). */
  mainSite?: string;
  /** The site's product: a product with a header icon gets its lockup in two links (`Wordmark`), any other the plain logo. */
  product?: SharadoxProduct;
  /** The account's slots; nothing of the account without them. */
  account?: NavigationAccount;
  /** The logo, linking home: Sharadox's `Wordmark` (with the page's section lockup) by default. */
  logo?: ReactNode;
  /** The home page's sections the bar links to: Sharadox's by default; none with `[]`. */
  links?: readonly NavigationLink[];
  /** The bar's action, beside the switches and in the phone menu: Start a Project by default; none with `null`. */
  action?: ReactNode | null;
  /** The site's styles: a "corner" group adds the corner switch beside the color one. Sharadox's by default. */
  styles?: StyleConfiguration;
}
