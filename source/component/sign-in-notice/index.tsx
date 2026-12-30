import { Button } from "@sharadox/sharadox-design-web-library/button";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { SIGN_IN_NOTICE } from "@sharadox/sharadox-web-library/content/sign-in";
import type { SignInNoticeProperties } from "@sharadox/sharadox-web-library/component/sign-in-notice/type";
import styles from "./index.module.scss";

/**
 * The page the header's Account button leads to, signed out, while sharadox.com has no account yet (owner's decision,
 * 2026-12-30: one layout on sharadox.com first, no subdomain): it says the Sharadox Account is coming, and leads back
 * home.
 *
 * @example
 * <SignInNotice locale="en" />
 */
export function SignInNotice({ locale }: SignInNoticeProperties) {
  return (
    <section className={styles.notice}>
      <h1 className={styles.title}>{translate(SIGN_IN_NOTICE.title, locale)}</h1>
      <p className={styles.lead}>{translate(SIGN_IN_NOTICE.description, locale)}</p>
      <p>{translate(SIGN_IN_NOTICE.text, locale)}</p>
      <Button href={`/${locale}`} variant="outlined" icon="home" className={styles.home}>
        {translate(SIGN_IN_NOTICE.home, locale)}
      </Button>
    </section>
  );
}
