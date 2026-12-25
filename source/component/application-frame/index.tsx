import { AccountTheme } from "@sharadox/account-web-library/account-theme";
import { ACCOUNT_WORDS, say } from "@sharadox/account-web-library/account-words";
import { ToastProvider } from "@sharadox/interface-web-library/toast";
import { INTERFACE_THEME } from "@sharadox/sharadox-web-library/content/interface-theme";
import type { ApplicationFrameProperties } from "@sharadox/sharadox-web-library/component/application-frame/type";
import styles from "./index.module.scss";

/**
 * What every Sharadox site with account pieces (sharadox.com's bar, and each product's site: the account) puts around
 * its pages, so the bar's account pieces (the Avatar's menu, the bell) and every application screen look and speak the
 * same on each: the interface pieces in Sharadox's look (`AccountTheme` with `INTERFACE_THEME`) and the notifications
 * (`ToastProvider`), marked with the product (`data-product`) for styles that differ. Its box takes no room.
 *
 * @example
 * <body><ApplicationFrame product="account" locale={locale}>{children}</ApplicationFrame></body>
 */
export function ApplicationFrame({ product, locale, children }: ApplicationFrameProperties) {
  return (
    <AccountTheme theme={INTERFACE_THEME} className={styles.frame}>
      <div className={styles.frame} data-product={product ?? "index"}>
        <ToastProvider
          label={say(ACCOUNT_WORDS.common.communications, locale)}
          dismissLabel={say(ACCOUNT_WORDS.common.dismiss, locale)}
        >
          {children}
        </ToastProvider>
      </div>
    </AccountTheme>
  );
}
