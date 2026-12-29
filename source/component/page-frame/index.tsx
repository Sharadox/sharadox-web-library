import { OffscreenLoops } from "@sharadox/animation-web-library/offscreen-loops";
import { Consent } from "@sharadox/sharadox-web-library/component/consent";
import { Footer } from "@sharadox/sharadox-web-library/component/footer";
import { Navigation } from "@sharadox/sharadox-web-library/component/navigation";
import { remoteAccount } from "@sharadox/sharadox-web-library/component/remote-account-slot";
import { SITE } from "@sharadox/sharadox-web-library/content/site";
import { branchAddress } from "@sharadox/metadata-web-library/branch-address";
import type { PageFrameProperties } from "@sharadox/sharadox-web-library/component/page-frame/type";

/**
 * Everything around a page of the Sharadox site, the same on every page: the navigation, the page's content in
 * `<main>` and the footer, with the site-wide behavior around them (endless animations rest while their section is off
 * screen). The pointer is the system's own: Sharadox's sites have no custom cursor. Page-specific pieces go in `before`, `aside` and
 * `after`; another site of the family sets its bar and footer with `navigation` and `footer`. The account is in the
 * bar and the footer on every page of a Sharadox site: read in the browser from the account site on the same branch
 * (`remoteAccount`), unless the site passes its own (the account site, `account`, with `mainSite` and its
 * `product`). Another site of the family (one that sets `navigation` or `footer`) has no account unless it passes one:
 * its own domain signs in apart, and names that domain in the cookie panel (`domain`). A site that keeps something of
 * its own in the browser lists it in the cookie panel (`storage`).
 *
 * @example
 * <PageFrame locale={locale} path={PRIVACY_PATH}><PrivacyPage locale={locale} /></PageFrame>
 */
export function PageFrame({
  locale,
  path,
  mainSite,
  product,
  account: given,
  navigation,
  footer,
  before,
  aside,
  after,
  storage,
  domain,
  children,
}: PageFrameProperties) {
  const family = navigation !== undefined || footer !== undefined;
  const account = given ?? (family ? undefined : remoteAccount(locale, branchAddress(SITE.accountUrl)));
  return (
    <>
      {before}
      <Navigation {...navigation} locale={locale} path={path} mainSite={mainSite} product={product} account={account} />
      {aside}
      <main>{children}</main>
      <OffscreenLoops />
      <Footer {...footer} locale={locale} path={path} mainSite={mainSite} product={product} account={account?.href} />
      {after}
      <Consent locale={locale} storage={storage} {...(domain ? { domain } : {})} />
    </>
  );
}
