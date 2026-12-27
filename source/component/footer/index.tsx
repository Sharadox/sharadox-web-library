import { SectionLink } from "@sharadox/scroll-web-library/section-link";
import Link from "next/link";
import { Icon } from "@sharadox/icon-web-library/icon";
import { BrandIcon } from "@sharadox/icon-web-library/brand-icon";
import { newTab } from "@sharadox/web-library/navigation/new-tab";
import { separated } from "@sharadox/web-library/text/separated";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { Cross } from "@sharadox/sharadox-web-library/component/cross";
import { LocaleLink } from "@sharadox/internationalization-web-library/locale-link";
import { StyleSwitch } from "@sharadox/sharadox-web-library/component/style-switch";
import { CornerSwitch } from "@sharadox/sharadox-web-library/component/corner-switch";
import { SharadoxCredit } from "@sharadox/sharadox-brand-web-library/sharadox-credit";
import { classNames } from "@sharadox/web-library/class-name";
import { Wordmark } from "@sharadox/sharadox-web-library/component/wordmark";
import { Button } from "@sharadox/sharadox-web-library/component/button";
import { PreferencesLink } from "@sharadox/sharadox-web-library/component/consent/preferences-link";
import { ComplaintsBookLink } from "@sharadox/legal-web-library/complaints-book-link";
import { DisputeNotice } from "@sharadox/legal-web-library/dispute-notice";
import { DISPUTE_RESOLUTION_CENTERS } from "@sharadox/legal-web-library/dispute-resolution";
import { ACTION } from "@sharadox/sharadox-web-library/content/action";
import { ACCOUNT } from "@sharadox/sharadox-web-library/content/account";
import { FOOTER } from "@sharadox/sharadox-web-library/content/footer";
import { PRIVACY_PAGE } from "@sharadox/sharadox-web-library/content/privacy";
import { LICENSE } from "@sharadox/sharadox-web-library/content/license";
import { LANGUAGE } from "@sharadox/sharadox-web-library/content/language";
import { SECTION } from "@sharadox/sharadox-web-library/content/section";
import { SLOGAN } from "@sharadox/sharadox-web-library/content/slogan";
import { SERVICES } from "@sharadox/sharadox-web-library/content/services";
import { STYLE, STYLES } from "@sharadox/sharadox-web-library/content/style";
import { CopyrightYears } from "@sharadox/time-web-library/copyright-years";
import { FOUNDED, GOOGLE_REVIEW, SITE, SOCIAL } from "@sharadox/sharadox-web-library/content/site";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import styles from "./index.module.scss";
import type { FooterProperties } from "@sharadox/sharadox-web-library/component/footer/type";
import { consentLabel } from "@sharadox/consent-web-library/consent-copy";

/**
 * The footer, in the grid frame. Four columns: the brand (slogan, email and Start a Project), the services, the
 * studio's sections, and the language and style with the way back up under them. Then everything legal in a centered
 * row of its own: the copyright, the consumer dispute notice, and the links (license, privacy, cookie preferences,
 * Portugal's complaints book, and Account Settings when the site has the account). On a product's own site
 * (`mainSite`), sharadox.com's sections and pages lead there on the same branch, and the logo is the product's lockup.
 * Another site of the family gives its own `brand`, may leave out the home page's `sections` and the `license` link,
 * and adds Sharadox's `credit` line. A site with its own privacy policy or license gives its address
 * (`privacyAddress`, `licenseAddress`).
 *
 * @example
 * <Footer locale="en" brand={{ name: "Micael Pires", logo, email, founded: 2026 }} sections={false} license={false} credit />
 */
export function Footer({
  locale,
  path = "",
  mainSite,
  product,
  account,
  brand,
  sections = true,
  license = true,
  licenseAddress,
  privacyAddress,
  credit = false,
  styles: configuration = STYLES,
}: FooterProperties) {
  const owner = brand ?? {
    name: SITE.name,
    logo: (
      <Wordmark
        href={`/${locale}`}
        home={mainSite && `${mainSite}/${locale}`}
        product={mainSite ? product : undefined}
        locale={locale}
      />
    ),
    email: SITE.email,
    founded: FOUNDED,
    slogan: SLOGAN,
    social: SOCIAL,
    socialLabel: FOOTER.social,
  };
  // On a product's own site, sharadox.com's sections and pages, on the same branch.
  const site = mainSite ?? "";
  const home = mainSite ? `${mainSite}/${locale}` : path ? `/${locale}` : "";
  // A link given by the site is the current page when it is this page's own address.
  const current = (address: string | undefined, page: string) =>
    (address ? address === `/${locale}${path}` : !mainSite && path === page) ? "page" : undefined;
  const studio = [
    SECTION.about,
    SECTION.capabilities,
    SECTION.portfolio,
    SECTION.process,
    SECTION.faq,
    SECTION.contact,
  ];
  return (
    <footer className={styles.footer}>
      <Cross corner="top-left" />
      <Cross corner="top-right" />
      <div className={classNames(styles.columns, !sections && styles.compact)}>
        <div className={styles.brand}>
          {owner.logo}
          {owner.slogan && <p className={styles.slogan}>{translate(owner.slogan, locale)}</p>}
          <a href={`mailto:${owner.email}`} {...newTab(`mailto:${owner.email}`)} className={styles.email}>
            {owner.email}
          </a>
          {sections && (
            <Button href={`${home}#${SECTION.contact.id}`} size="small" arrow className={styles.start}>
              {translate(ACTION.startProject, locale)}
            </Button>
          )}
        </div>
        {sections && (
          <>
            <nav aria-label={translate(SECTION.services, locale)}>
              <h2 className="monospace">{translate(SECTION.services, locale)}</h2>
              {SERVICES.items.map((service) => (
                <SectionLink key={service.key} href={`${home}#${service.key}`}>
                  {translate(service.title, locale)}
                </SectionLink>
              ))}
            </nav>
            <nav aria-label={translate(FOOTER.studio, locale)}>
              <h2 className="monospace">{translate(FOOTER.studio, locale)}</h2>
              {studio.map((section) => (
                <SectionLink key={section.id} href={`${home}#${section.id}`}>
                  {translate(section, locale)}
                </SectionLink>
              ))}
            </nav>
          </>
        )}
        <div className={styles.settings}>
          <h2 className="monospace">{translate(LANGUAGE.label, locale)}</h2>
          <span className={styles.languages}>
            {LOCALES.locales.map((other) => (
              <LocaleLink key={other} locale={other} href={`/${other}${path}`} current={other === locale}>
                {LANGUAGE.names[other]}
              </LocaleLink>
            ))}
          </span>
          <h2 className="monospace">{translate(STYLE.label, locale)}</h2>
          <StyleSwitch locale={locale} className={styles.style} />
          <CornerSwitch locale={locale} configuration={configuration} className={styles.style} />
          <SectionLink href="#top" className={styles.top}>
            {translate(FOOTER.top, locale)}
            <span className={styles.circle} aria-hidden>
              <Icon name="chevron-up" strokeWidth={1.8} />
            </span>
          </SectionLink>
        </div>
      </div>
      {/* Everything legal, in a row of its own: the consumer dispute notice, and the links under it. */}
      <div className={styles.legal}>
        <p className={`monospace ${styles.copyright}`}>
          © <CopyrightYears since={owner.founded} /> {separated(owner.name, translate(FOOTER.rights, locale))}
        </p>
        <p className={styles.disputes}>
          <DisputeNotice center={DISPUTE_RESOLUTION_CENTERS.algarve} locale={locale} />
        </p>
        <nav aria-label={translate(FOOTER.legal, locale)} className={styles.links}>
          {license && (
            <Link
              href={licenseAddress ?? `${site}/${locale}${LICENSE.path}`}
              aria-current={current(licenseAddress, LICENSE.path)}
            >
              {translate(LICENSE.title, locale)}
            </Link>
          )}
          <Link
            href={privacyAddress ?? `${site}/${locale}${PRIVACY_PAGE.path}`}
            aria-current={current(privacyAddress, PRIVACY_PAGE.path)}
          >
            {translate(PRIVACY_PAGE.title, locale)}
          </Link>
          {account && <Link href={account}>{translate(ACCOUNT.account, locale)}</Link>}
          <PreferencesLink label={consentLabel("preferences", locale)} />
          <ComplaintsBookLink locale={locale} />
          {!brand && (
            <a href={GOOGLE_REVIEW} {...newTab(GOOGLE_REVIEW)}>
              {translate(FOOTER.review, locale)}
            </a>
          )}
        </nav>
        {credit && (
          <p className={styles.credit}>
            <SharadoxCredit href={SITE.url}>{translate(FOOTER.credit, locale)}</SharadoxCredit>
          </p>
        )}
        {/* The last line: the owner's profiles, as their marks. */}
        {owner.social && (
          <nav aria-label={translate(owner.socialLabel!, locale)} className={styles.social}>
            {owner.social.map((profile) => (
              <a key={profile.icon} href={profile.url} target="_blank" rel="noopener noreferrer me">
                <BrandIcon name={profile.icon as Parameters<typeof BrandIcon>[0]["name"]} label={profile.name} />
              </a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  );
}
