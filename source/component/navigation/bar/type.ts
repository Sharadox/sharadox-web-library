import type { ReactNode } from "react";
import type { NavigationAccount } from "@sharadox/sharadox-web-library/component/navigation/type";

/** One of the bar's section links: its address and its name in the page's language. */
export interface NavigationBarLink {
  href: string;
  name: string;
}

export interface NavigationBarProperties {
  /** The logo, linking home. */
  logo: ReactNode;
  links: readonly NavigationBarLink[];
  /** The style and language switches beside the links. */
  switches: ReactNode;
  /** The bar's action (Start a Project), or none. */
  action: ReactNode;
  /** The account's slots; nothing of the account without them. */
  account?: NavigationAccount;
  /** Two style switches need more room: the links move into the menu at a wider width. */
  twoSwitches: boolean;
  /** The phone menu's action and switches, under its links. */
  menu: { action: ReactNode; switches: ReactNode };
  /** The bar's words in the page's language: the links' name, and the menu button's while closed and open. */
  labels: { main: string; menu: string; close: string };
}
