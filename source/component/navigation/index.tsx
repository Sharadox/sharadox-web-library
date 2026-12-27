import { Button } from "@sharadox/sharadox-web-library/component/button";
import { LanguageSwitch } from "@sharadox/sharadox-web-library/component/language-switch";
import { StyleSwitch } from "@sharadox/sharadox-web-library/component/style-switch";
import { CornerSwitch } from "@sharadox/sharadox-web-library/component/corner-switch";
import { NavigationBar } from "@sharadox/sharadox-web-library/component/navigation/bar";
import { STYLES } from "@sharadox/sharadox-web-library/content/style";
import { Wordmark } from "@sharadox/sharadox-web-library/component/wordmark";
import { NAVIGATION } from "@sharadox/sharadox-web-library/content/navigation";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { SECTION } from "@sharadox/sharadox-web-library/content/section";
import { ACTION } from "@sharadox/sharadox-web-library/content/action";
import styles from "./index.module.scss";
import type { NavigationProperties } from "@sharadox/sharadox-web-library/component/navigation/type";

/**
 * Fixed top bar that frosts once the page scrolls, with the logo (or a site of the family's own `logo`, `links`,
 * `action` and `styles`) (the owner's logo, the same on phones, or a product's lockup in two links: `Wordmark`), the
 * style and language switches, and the account (the Sign In button before the call to start a project, the bell and
 * the Avatar after it). Below 1320px the links open in a menu under the bar (below 720px the style and language
 * switches too), in the bar's frosted background; it scrolls when it doesn't fit (a phone held sideways), and any tap
 * on a link or button in the bar or menu closes it (`useMenu`). The menu sits beside the bar, not in it: the bar's
 * blur would otherwise make the menu the bar's size. Drawn on the server, so only the bar's behavior (`NavigationBar`)
 * runs in the browser, and the menu's code loads when it first opens.
 *
 * @example
 * <Navigation locale="en" path="/privacy" />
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
  const links = sections.map((section) => ({
    href: `${home}#${section.id}`,
    name: translate(section, locale),
  }));
  const contact = `${home}#${SECTION.contact.id}`;
  return (
    <NavigationBar
      logo={
        logo ?? (
          <Wordmark href={`/${locale}`} home={mainSite && `${mainSite}/${locale}`} product={product} locale={locale} />
        )
      }
      links={links}
      switches={
        <>
          <StyleSwitch locale={locale} className={styles.style} />
          <CornerSwitch locale={locale} configuration={configuration} className={styles.style} />
          <LanguageSwitch locale={locale} path={path} className={styles.language} />
        </>
      }
      action={
        action === undefined ? (
          <Button href={contact} size="small" className={styles.callToAction}>
            {translate(ACTION.startProject, locale)}
          </Button>
        ) : (
          action
        )
      }
      account={account}
      twoSwitches={configuration.groups.some((group) => group.name === "corner")}
      menu={{
        action:
          action === undefined ? (
            <Button href={contact} arrow>
              {translate(ACTION.startProject, locale)}
            </Button>
          ) : (
            action
          ),
        // Below 720px the style and language switches leave the bar, to keep room for the account and the menu
        // button.
        switches: (
          <>
            <StyleSwitch locale={locale} className={styles.menuStyle} />
            <CornerSwitch locale={locale} configuration={configuration} className={styles.menuStyle} />
            <LanguageSwitch locale={locale} path={path} className={styles.menuLanguage} />
          </>
        ),
      }}
      labels={{
        main: translate(NAVIGATION.main, locale),
        menu: translate(NAVIGATION.menu, locale),
        close: translate(NAVIGATION.close, locale),
      }}
    />
  );
}
