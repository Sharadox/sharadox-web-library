import { Button } from "@sharadox/sharadox-design-web-library/button";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { COMPLAINTS_BOOK } from "@sharadox/legal-web-library/complaints-book";
import { DisputeNotice } from "@sharadox/legal-web-library/dispute-notice";
import { DISPUTE_RESOLUTION_CENTERS } from "@sharadox/legal-web-library/dispute-resolution";
import { CopyrightYears } from "@sharadox/time-web-library/copyright-years";
import { newTab } from "@sharadox/web-library/navigation/new-tab";
import { separated } from "@sharadox/web-library/text/separated";
import { Wordmark } from "@sharadox/sharadox-web-library/component/wordmark";
import { FOOTER } from "@sharadox/sharadox-web-library/content/footer";
import { FOUNDED, SITE } from "@sharadox/sharadox-web-library/content/site";
import type { SiteFooterProperties } from "@sharadox/sharadox-web-library/component/site-footer/type";
import styles from "./index.module.scss";

/**
 * sharadox.com's footer in the new layout: one way to do each thing (owner's rule, 2027-01-01), so nothing the header
 * already does: the logotype, what the law requires on the site (Portugal's complaints book, opening in a new tab, and
 * the consumer dispute notice), and © the years. The license, the privacy policy and the cookie settings are the
 * header's (Legal, Settings).
 *
 * @example
 * <SiteFooter locale="en" />
 */
export function SiteFooter({ locale }: SiteFooterProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  return (
    <div className={styles.footer}>
      <div className={styles.row}>
        <Wordmark href={`/${locale}`} locale={locale} />
        <nav aria-label={t(FOOTER.legal)} className={styles.links}>
          <Button variant="transparent" size={32} href={COMPLAINTS_BOOK.url} {...newTab(COMPLAINTS_BOOK.url)}>
            {COMPLAINTS_BOOK.name[locale]}
          </Button>
        </nav>
      </div>
      <p className={styles.notice}>
        <DisputeNotice center={DISPUTE_RESOLUTION_CENTERS.algarve} locale={locale} />
      </p>
      <p className={styles.copyright}>
        © <CopyrightYears since={FOUNDED} /> {separated(SITE.name, t(FOOTER.rights))}
      </p>
    </div>
  );
}
