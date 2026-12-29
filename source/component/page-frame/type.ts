import type { ReactNode } from "react";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import type { NavigationAccount, NavigationProperties } from "@sharadox/sharadox-web-library/component/navigation/type";
import type { ConsentStorage } from "@sharadox/sharadox-web-library/component/consent/type";
import type { FooterProperties } from "@sharadox/sharadox-web-library/component/footer/type";

/** The account's part of the frame: the bar's slots, and Account Settings' address for the footer's link. */
export interface PageFrameAccount extends NavigationAccount {
  /** Account Settings (the account site's `/<locale>`). */
  href: string;
}

export interface PageFrameProperties {
  locale: Locale;
  /** The page's path after the locale ("/privacy"); the home page by default. */
  path?: string;
  /**
   * On a product's own site (account.sharadox.com): sharadox.com's address on the same branch
   * (`https://development.sharadox.com`). The bar's and the footer's sections, the call to start a project, the
   * license and the privacy policy then lead there, in the same tab (Sharadox's sites are one site), and the logo's
   * icon and name lead to its home. This site's own pages by default.
   */
  mainSite?: string;
  /** The product whose lockup the logo is ("[icon] Sharadox / Account"); by default the page's main section's. */
  product?: SharadoxProduct;
  /**
   * The account in the bar (its slots) and the footer (Account Settings' address): by default read in the browser
   * from the account site on the same branch (`remoteAccount`), none on another site of the family; the account site
   * passes its own.
   */
  account?: PageFrameAccount;
  /** The bar's settings for another site of the family (its logo, links, action, styles); Sharadox's by default. */
  navigation?: Omit<NavigationProperties, "locale" | "path" | "mainSite" | "product" | "account">;
  /** The footer's settings for another site of the family (its brand, sections, credit…); Sharadox's by default. */
  footer?: Omit<FooterProperties, "locale" | "path" | "mainSite" | "product" | "account">;
  /** Before the navigation (a notice above the bar). */
  before?: ReactNode;
  /** Right after the navigation, outside the page's content (a section indicator). */
  aside?: ReactNode;
  /** After the footer (a bar fixed to the bottom of the screen). */
  after?: ReactNode;
  /** The site's domain, named in the cookie panel under Required (see `Consent`); sharadox.com by default. */
  domain?: string;
  /** The site's own browser storage, listed in the cookie panel under Required (see `Consent`). None by default. */
  storage?: readonly ConsentStorage[];
  /** The page's own content, inside `<main>`. */
  children: ReactNode;
}
