import type { ReactNode } from "react";
import type { Menu } from "@sharadox/menu-web-library/use-menu/type";
import type { NavigationBarLink } from "@sharadox/sharadox-web-library/component/navigation/bar/type";

export interface NavigationMenuProperties {
  /** Whether the menu shows: it fades in and out with its links. */
  open: boolean;
  links: readonly NavigationBarLink[];
  /** The menu's action under the links (Start a Project), or none. */
  action: ReactNode;
  /** The style and language switches under the action (shown below 720px). */
  switches: ReactNode;
  /** The menu's accessible name. */
  label: string;
  /** The bar's `useMenu` closer: a tap on any link or button in the menu closes it. */
  closer: Menu["closer"];
}
