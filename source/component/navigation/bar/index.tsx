"use client";
import { SectionLink } from "@sharadox/scroll-web-library/section-link";
import { classNames } from "@sharadox/web-library/class-name";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useMenu } from "@sharadox/menu-web-library/use-menu";
import { useScrolledPast } from "@sharadox/scroll-web-library/scrolled-past";
import styles from "../index.module.scss";
import type { NavigationBarProperties } from "@sharadox/sharadox-web-library/component/navigation/bar/type";

/** The phone menu, with the animation library: loaded only when the menu first opens. */
const NavigationMenu = dynamic(
  () => import("@sharadox/sharadox-web-library/component/navigation/menu").then((module) => module.NavigationMenu),
  { ssr: false },
);

/** Where the bar has room for every link; below it they move into the menu (keep in step with the styles). */
const WIDE = "(min-width: 1321px)";

/**
 * The bar's interactive part, in the browser: it frosts once the page scrolls, and its button opens the phone menu
 * (loaded the first time it opens, then kept so it can fade out). Everything it shows comes drawn from the server
 * (`Navigation`), so the logo, the words and the sections' content never ship as scripts.
 *
 * @example
 * <NavigationBar logo={logo} links={links} switches={switches} action={action} twoSwitches={false} menu={menu} labels={labels} />
 */
export function NavigationBar({
  logo,
  links,
  switches,
  action,
  account,
  twoSwitches,
  menu: inMenu,
  labels,
}: NavigationBarProperties) {
  const scrolled = useScrolledPast(24);
  const menu = useMenu({ wide: WIDE });
  // Once opened, the menu stays mounted, so it can fade out when it closes.
  const [opened, setOpened] = useState(false);
  if (menu.open && !opened) setOpened(true);
  return (
    <>
      <header
        className={classNames(
          styles.navigation,
          scrolled && styles.scrolled,
          menu.open && styles.open,
          twoSwitches && styles["two-switches"],
        )}
        {...menu.closer}
      >
        <div className={styles.inner}>
          {logo}
          <nav className={styles.links} aria-label={labels.main}>
            {links.map((link) => (
              <SectionLink key={link.href} href={link.href}>
                {link.name}
              </SectionLink>
            ))}
          </nav>
          <div className={styles.end}>
            {switches}
            {account && (
              <div className={styles.account} data-account="signed-out">
                {account.signedOut}
              </div>
            )}
            {action && <div className={styles.action}>{action}</div>}
            {account && (
              <div className={styles.account} data-account="signed-in">
                {account.signedIn}
              </div>
            )}
            <button
              type="button"
              className={styles.toggle}
              {...menu.toggle}
              aria-label={menu.open ? labels.close : labels.menu}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      {opened && (
        <NavigationMenu
          open={menu.open}
          links={links}
          action={inMenu.action}
          switches={inMenu.switches}
          label={labels.main}
          closer={menu.closer}
        />
      )}
    </>
  );
}
