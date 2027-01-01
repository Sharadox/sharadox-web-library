import { Button } from "@sharadox/sharadox-design-web-library/button";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { ACCOUNT_PAGE } from "@sharadox/sharadox-web-library/content/account-page";
import type { AccountNoticeProperties } from "@sharadox/sharadox-web-library/component/account-notice/type";
import styles from "./index.module.scss";

/**
 * The Account page (`/account`), where the header's Account button leads, while sharadox.com has no account yet (owner's decision,
 * 2026-12-30: one layout on sharadox.com first, no subdomain): it says the Sharadox Account is coming, and leads back
 * home.
 *
 * @example
 * <AccountNotice locale="en" />
 */
export function AccountNotice({ locale }: AccountNoticeProperties) {
  return (
    <section className={styles.notice}>
      <h1 className={styles.title}>{translate(ACCOUNT_PAGE.title, locale)}</h1>
      <p className={styles.lead}>{translate(ACCOUNT_PAGE.description, locale)}</p>
      <p>{translate(ACCOUNT_PAGE.text, locale)}</p>
      <Button href={`/${locale}`} variant="outlined" icon="home" className={styles.home}>
        {translate(ACCOUNT_PAGE.home, locale)}
      </Button>
    </section>
  );
}
