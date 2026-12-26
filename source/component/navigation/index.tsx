"use client";
import { SectionLink } from "@sharadox/scroll-web-library/section-link";
import { classNames } from "@sharadox/web-library/class-name";
import { AnimatePresence, motion } from "motion/react";
import { useMenu } from "@sharadox/menu-web-library/use-menu";
import { Button } from "@sharadox/sharadox-web-library/component/button";
import { LanguageSwitch } from "@sharadox/sharadox-web-library/component/language-switch";
import { StyleSwitch } from "@sharadox/sharadox-web-library/component/style-switch";
import { CornerSwitch } from "@sharadox/sharadox-web-library/component/corner-switch";
import { STYLES } from "@sharadox/sharadox-web-library/content/style";
import { Wordmark } from "@sharadox/sharadox-web-library/component/wordmark";
import { mainSection } from "@sharadox/sharadox-web-library/utility/main-section";
import { NAVIGATION } from "@sharadox/sharadox-web-library/content/navigation";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { SECTION } from "@sharadox/sharadox-web-library/content/section";
import { ACTION } from "@sharadox/sharadox-web-library/content/action";
import styles from "./index.module.scss";
import type { NavigationProperties } from "@sharadox/sharadox-web-library/component/navigation/type";
import { twoDigits } from "@sharadox/web-library/text/two-digit";
import { EASE } from "@sharadox/animation-web-library/ease";
import { useScrolledPast } from "@sharadox/scroll-web-library/scrolled-past";

/** The menu's section links, entering one after another. */
const MotionSectionLink = motion.create(SectionLink);

/** Where the bar has room for every link; below it they move into the menu (keep in step with the styles). */
const WIDE = "(min-width: 1321px)";

/**
 * Fixed top bar that frosts once the page scrolls, with the logo (or a site of the family's own `logo`, `links`,
 * `action` and `styles`) (a main section's lockup on its pages, "[icon] Sharadox / Portfolio": `mainSection`, or the
 * product's on its own site, as two links), the style and language switches, and the account (the Sign In button
 * before the call to start a project, the bell and the Avatar after it). Below 1320px the links open in a menu under
 * the bar (below 720px the style and language switches too), in the bar's frosted background; it scrolls when it
 * doesn't fit (a phone held sideways), and any tap on a link or button in the bar or menu closes it (`useMenu`). The
 * menu sits beside the bar, not in it: the bar's blur would otherwise make the menu the bar's size.
 */
export function Navigation({
  locale,
  path = "",
  mainSite,
  product,
  account,
  logo,
  links: sections = NAVIGATION.links,
  action,
  styles: configuration = STYLES,
}: NavigationProperties) {
  // On a product's own site the sections are sharadox.com's, on the same branch.
  const home = mainSite ? `${mainSite}/${locale}` : path ? `/${locale}` : "";
  const scrolled = useScrolledPast(24);
  const menu = useMenu({ wide: WIDE });
  const links = sections.map((section) => ({
    href: `${home}#${section.id}`,
    name: translate(section, locale),
  }));
  const contact = `${home}#${SECTION.contact.id}`;
  const twoSwitches = configuration.groups.some((group) => group.name === "corner");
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
          {logo ?? (
            <Wordmark
              href={`/${locale}`}
              home={mainSite && `${mainSite}/${locale}`}
              compact
              product={product ?? mainSection(path)}
            />
          )}
          <nav className={styles.links} aria-label={translate(NAVIGATION.main, locale)}>
            {links.map((link) => (
              <SectionLink key={link.href} href={link.href}>
                {link.name}
              </SectionLink>
            ))}
          </nav>
          <div className={styles.end}>
            <StyleSwitch locale={locale} className={styles.style} />
            <CornerSwitch locale={locale} configuration={configuration} className={styles.style} />
            <LanguageSwitch locale={locale} path={path} className={styles.language} />
            {account && (
              <div className={styles.account} data-account="signed-out">
                {account.signedOut}
              </div>
            )}
            {action === undefined ? (
              <Button href={contact} size="small" className={styles.callToAction}>
                {translate(ACTION.startProject, locale)}
              </Button>
            ) : (
              action
            )}
            {account && (
              <div className={styles.account} data-account="signed-in">
                {account.signedIn}
              </div>
            )}
            <button
              type="button"
              className={styles.toggle}
              {...menu.toggle}
              aria-label={translate(menu.open ? NAVIGATION.close : NAVIGATION.menu, locale)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menu.open && (
          <motion.nav
            id="menu"
            // Smooth scrolling leaves the menu alone, so scrolling it never moves the page behind.
            data-lenis-prevent
            className={styles.menu}
            aria-label={translate(NAVIGATION.main, locale)}
            {...menu.closer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {links.map((link, index) => (
              <MotionSectionLink
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.06 + index * 0.05, ease: EASE }}
              >
                <span className="monospace">{twoDigits(index + 1)}</span>
                {link.name}
              </MotionSectionLink>
            ))}
            <motion.div
              className={styles.menuAction}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 + links.length * 0.05, ease: EASE }}
            >
              {action === undefined ? (
                <Button href={contact} arrow>
                  {translate(ACTION.startProject, locale)}
                </Button>
              ) : (
                action
              )}
              {/* Below 720px the style and language switches leave the bar, to keep room for the account and the
                  menu button. */}
              <StyleSwitch locale={locale} className={styles.menuStyle} />
              <CornerSwitch locale={locale} configuration={configuration} className={styles.menuStyle} />
              <LanguageSwitch locale={locale} path={path} className={styles.menuLanguage} />
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
