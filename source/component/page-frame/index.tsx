import { OffscreenLoops } from "@sharadox/animation-web-library/offscreen-loops";
import { Cursor } from "@sharadox/pointer-web-library/cursor";
import { Consent } from "@sharadox/sharadox-web-library/component/consent";
import { Footer } from "@sharadox/sharadox-web-library/component/footer";
import { Navigation } from "@sharadox/sharadox-web-library/component/navigation";
import type { PageFrameProperties } from "@sharadox/sharadox-web-library/component/page-frame/type";

/**
 * Everything around a page of the Sharadox site, the same on every page: the navigation, the page's content in
 * `<main>` and the footer, with the site-wide behavior around them (endless animations rest while their section is off
 * screen). Page-specific pieces go in `before`, `aside` and
 * `after`; another site of the family sets its bar and footer with `navigation` and `footer`.
 *
 * @example
 * <PageFrame locale={locale} path={PRIVACY_PATH}><PrivacyPage locale={locale} /></PageFrame>
 */
export function PageFrame({ locale, path, navigation, footer, before, aside, after, children }: PageFrameProperties) {
  return (
    <>
      <Cursor />
      {before}
      <Navigation {...navigation} locale={locale} path={path} />
      {aside}
      <main>{children}</main>
      <OffscreenLoops />
      <Footer {...footer} locale={locale} path={path} />
      {after}
      <Consent locale={locale} />
    </>
  );
}
