import { Button } from "@sharadox/sharadox-design-web-library/button";
import { BrandIcon } from "@sharadox/icon-web-library/brand-icon";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { COMPLAINTS_BOOK } from "@sharadox/legal-web-library/complaints-book";
import { DisputeNotice } from "@sharadox/legal-web-library/dispute-notice";
import { DISPUTE_RESOLUTION_CENTERS } from "@sharadox/legal-web-library/dispute-resolution";
import { CopyrightYears } from "@sharadox/time-web-library/copyright-years";
import { newTab } from "@sharadox/web-library/navigation/new-tab";
import { separated } from "@sharadox/web-library/text/separated";
import { CookieSettingsButton } from "@sharadox/sharadox-web-library/component/cookie-settings-button";
import { Wordmark } from "@sharadox/sharadox-web-library/component/wordmark";
import { FOOTER } from "@sharadox/sharadox-web-library/content/footer";
import { LAYOUT } from "@sharadox/sharadox-web-library/content/layout";
import { LICENSE } from "@sharadox/sharadox-web-library/content/license";
import { PRIVACY_PAGE } from "@sharadox/sharadox-web-library/content/privacy";
import { FOUNDED, GOOGLE_REVIEW, SITE, SOCIAL } from "@sharadox/sharadox-web-library/content/site";
import { SLOGAN } from "@sharadox/sharadox-web-library/content/slogan";
import type { SiteFooterProperties } from "@sharadox/sharadox-web-library/component/site-footer/type";
import styles from "./index.module.scss";

/**
 * sharadox.com's footer in the new layout (owner's design, 2026-12-30), today's footer rearranged across the whole
 * width: the logotype with the slogan and the email, and Sharadox's profiles; the legal links (the license, the privacy
 * policy, the cookie settings, Portugal's complaints book and Google's review form); the consumer dispute notice; and
 * © the years. Links leaving the site open in a new tab.
 *
 * @example
 * <SiteFooter locale="en" />
 */
export function SiteFooter({ locale }: SiteFooterProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const email = `mailto:${SITE.email}`;
  return (
    <div className={styles.footer}>
      <div className={styles.row}>
        <div className={styles.brand}>
          <Wordmark href={`/${locale}`} locale={locale} />
          <p className={styles.slogan}>{t(SLOGAN)}</p>
          <a href={email} {...newTab(email)} className={styles.email}>
            {SITE.email}
          </a>
        </div>
        <nav aria-label={t(FOOTER.social)} className={styles.social}>
          {SOCIAL.map((profile) => (
            <Button
              key={profile.icon}
              square
              variant="transparent"
              size={32}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={profile.name}
            >
              <BrandIcon name={profile.icon} />
            </Button>
          ))}
        </nav>
      </div>
      <nav aria-label={t(FOOTER.legal)} className={styles.links}>
        <Button variant="transparent" size={32} href={`/${locale}${LICENSE.path}`}>
          {t(LICENSE.title)}
        </Button>
        <Button variant="transparent" size={32} href={`/${locale}${PRIVACY_PAGE.path}`}>
          {t(PRIVACY_PAGE.title)}
        </Button>
        <CookieSettingsButton label={t(LAYOUT.settings.cookies)} />
        <Button variant="transparent" size={32} href={COMPLAINTS_BOOK.url} {...newTab(COMPLAINTS_BOOK.url)}>
          {COMPLAINTS_BOOK.name[locale]}
        </Button>
        <Button variant="transparent" size={32} href={GOOGLE_REVIEW} {...newTab(GOOGLE_REVIEW)}>
          {t(FOOTER.review)}
        </Button>
      </nav>
      <p className={styles.notice}>
        <DisputeNotice center={DISPUTE_RESOLUTION_CENTERS.algarve} locale={locale} />
      </p>
      <p className={styles.copyright}>
        © <CopyrightYears since={FOUNDED} /> {separated(SITE.name, t(FOOTER.rights))}
      </p>
    </div>
  );
}
