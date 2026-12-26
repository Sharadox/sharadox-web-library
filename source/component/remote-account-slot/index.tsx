import { RemoteAccountBar, RemoteAccountButton } from "@sharadox/account-web-library/remote-account";
import { accountWords } from "@sharadox/sharadox-web-library/content/account-rule";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import type { PageFrameAccount } from "@sharadox/sharadox-web-library/component/page-frame/type";

/**
 * The account's part of a Sharadox site's frame that keeps no account data itself (sharadox.com, static and without a
 * database), exactly as on the account site (one sign-in for every sharadox.com site): the Sign In button while nobody
 * is signed in on this browser (signing in comes back to this page), else the bell and the Avatar with its menu, all
 * read in the browser from the account site at `address` (the same branch's) through the browser's own cookies. The
 * footer's Account link leads to Account Settings there.
 *
 * @example
 * <PageFrame locale={locale} account={remoteAccount(locale, branchAddress(SITE.accountUrl))}>…</PageFrame>
 */
export function remoteAccount(locale: Locale, address: string): PageFrameAccount {
  return {
    href: `${address}/${locale}`,
    signedOut: <RemoteAccountButton locale={locale} address={address} />,
    signedIn: <RemoteAccountBar locale={locale} address={address} words={accountWords(locale)} />,
  };
}
