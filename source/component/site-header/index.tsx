"use client";
import { ApplicationHeader } from "@sharadox/sharadox-design-web-library/application-header";
import { Button } from "@sharadox/sharadox-design-web-library/button";
import { GlobalNavigation } from "@sharadox/sharadox-design-web-library/global-navigation";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { SettingsMenu } from "@sharadox/sharadox-web-library/component/settings-menu";
import { SiteAnnouncement } from "@sharadox/sharadox-web-library/component/site-announcement";
import { SiteCommunication } from "@sharadox/sharadox-web-library/component/site-communication";
import { Wordmark } from "@sharadox/sharadox-web-library/component/wordmark";
import { globalNavigation } from "@sharadox/sharadox-web-library/content/global-navigation";
import { ACCOUNT_PAGE } from "@sharadox/sharadox-web-library/content/account-page";
import { LAYOUT } from "@sharadox/sharadox-web-library/content/layout";
import { useHeaderHideSetting } from "@sharadox/sharadox-web-library/utility/header-hide-setting";
import type { SiteHeaderProperties } from "@sharadox/sharadox-web-library/component/site-header/type";

/**
 * sharadox.com's header (owner's design, 2026-12-30): Sharadox's announcements over its row (`SiteAnnouncement`), the
 * Sharadox logotype, the global navigation (Home, Portfolio,
 * Legal), and its outlined 32 square icon buttons: Settings, Communications and the Account (its tip "Account", leading
 * to the Account page: for now a page saying the Sharadox Account is coming). It hides on scroll unless the visitor turned
 * that off in Settings (`useHeaderHideSetting`). On a phone the navigation is in the menu its
 * menu button opens, after the same buttons: the whole screen under the header, its pages full-width rows and Legal a
 * submenu row (">") with its way back, as in the local navigation.
 *
 * @example
 * <SiteHeader locale="en" />
 */
export function SiteHeader({ locale }: SiteHeaderProperties) {
  const items = globalNavigation(locale);
  const label = translate(LAYOUT.main, locale);
  const headerHide = useHeaderHideSetting();
  return (
    <ApplicationHeader
      hideOnScroll={headerHide.value}
      announcement={<SiteAnnouncement locale={locale} />}
      start={<Wordmark href={`/${locale}`} locale={locale} />}
      navigation={<GlobalNavigation label={label} items={items} />}
      end={
        <>
          <SettingsMenu locale={locale} />
          <SiteCommunication locale={locale} />
          <Button
            square
            variant="outlined"
            size={32}
            icon="user"
            href={`/${locale}${ACCOUNT_PAGE.path}`}
            aria-label={translate(LAYOUT.account, locale)}
          />
        </>
      }
      menu={
        <GlobalNavigation
          label={label}
          items={items}
          orientation="vertical"
          backLabel={translate(LAYOUT.back, locale)}
        />
      }
      menuLabel={translate(LAYOUT.menu, locale)}
      closeLabel={translate(LAYOUT.closeMenu, locale)}
    />
  );
}
