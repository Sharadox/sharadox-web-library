import type { ReactNode } from "react";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";
import type { StyleConfiguration } from "@sharadox/style-web-library/definition/type";
import type { Locale, Translated } from "@sharadox/sharadox-web-library/content/locale/type";

/** A profile elsewhere: its network's mark (`BrandIcon` name), the network's name, and the address. */
export interface FooterProfile {
  icon: string;
  name: string;
  url: string;
}

/** Who a site of the family belongs to, as its footer shows it. */
export interface FooterBrand {
  /** The copyright holder's name. */
  name: string;
  /** The logo, linking home. */
  logo: ReactNode;
  email: string;
  /** The year the copyright starts. */
  founded: number;
  /** A line under the logo. */
  slogan?: Translated;
  /** The profiles in the last line, as their marks. */
  social?: readonly FooterProfile[];
  /** The profiles' label for screen readers ("Micael Pires elsewhere"). */
  socialLabel?: Translated;
}

export interface FooterProperties {
  locale: Locale;
  /**
   * The page's path after the locale, for example "/license"; the home page by default. Section links then point to
   * the home page, and the language links keep the visitor on this page.
   */
  path?: string;
  /** sharadox.com's address on the same branch, on a product's own site (see `PageFrameProperties`). */
  mainSite?: string;
  /** The product whose lockup the logo is, on its own site. */
  product?: SharadoxProduct;
  /** Account Settings' address, for the Account link; none without it. */
  account?: string;
  /** Another site of the family's own brand; Sharadox's (with its slogan, profiles and review form) by default. */
  brand?: FooterBrand;
  /** The Services and Studio columns and Start a Project (the home page's sections). Default true. */
  sections?: boolean;
  /** The link to the site's license page (/license). Default true. */
  license?: boolean;
  /** Where the License link leads: sharadox.com's license page (on the same branch on a product's site) by default. */
  licenseAddress?: string;
  /**
   * Where the Privacy Policy link leads, for a site with its own (a product's `/<locale>/privacy`): sharadox.com's
   * privacy policy (on the same branch on a product's site) by default.
   */
  privacyAddress?: string;
  /** The credit line, "Website by [Sharadox]", for a site Sharadox made. Default false (sharadox.com itself). */
  credit?: boolean;
  /** The site's styles: a "corner" group adds the corner switch under the color one. Sharadox's by default. */
  styles?: StyleConfiguration;
}
