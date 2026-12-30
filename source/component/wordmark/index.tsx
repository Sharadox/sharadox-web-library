import Link from "next/link";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { SHARADOX_PRODUCT_LABEL } from "@sharadox/sharadox-brand-web-library/sharadox-product-name";
import { SharadoxProductLockup } from "@sharadox/sharadox-brand-web-library/sharadox-product-lockup";
import { LOGO } from "@sharadox/sharadox-web-library/content/logo";
import { CornerLogo } from "@sharadox/sharadox-web-library/component/corner-logo";
import { Logo } from "@sharadox/sharadox-web-library/component/logo";
import { hasProductLockup } from "@sharadox/sharadox-web-library/utility/product-lockup-check";
import styles from "./index.module.scss";
import type { WordmarkProperties } from "@sharadox/sharadox-web-library/component/wordmark/type";

/**
 * The header's logo (owner's rule, 2026-12-26), at every Sharadox site's one size and the same on phones, always in
 * the Sharadox brand color of the color style.
 *
 * - **An owner's site**, and every site or section that isn't a product (sharadox.com, the account, the Portfolio):
 *   the Sharadox logotype, one link to Sharadox's home (`home`, sharadox.com on the same branch, on another site of
 *   the family; else `href`), named "Sharadox Home".
 * - **A product** with a header icon (`hasProductLockup`: Sharadox Calendar, Sharadox Credentials): its lockup "[icon]
 *   / [product icon] Calendar" in its three parts side by side: the owner's icon (in the page's corner style), one
 *   link to Sharadox's home; the slash, decoration; the product's icon and name, one link to the product's home
 *   (`href`), named "Sharadox Calendar Home". Each link has its own focus ring.
 *
 * @example
 * <Wordmark href={`/${locale}`} locale={locale} />
 * <Wordmark href={`/${locale}`} home={`${mainSite}/${locale}`} product="calendar" locale={locale} />
 */
export function Wordmark({ href, home, product, locale = "en" }: WordmarkProperties) {
  const ownerHome = home ?? href;
  const ownerName = translate(LOGO.home, locale);
  if (!hasProductLockup(product)) {
    return (
      <Link href={ownerHome} className={styles.wordmark} aria-label={ownerName}>
        <Logo />
      </Link>
    );
  }
  return (
    <span className={styles.lockup}>
      <Link href={ownerHome} className={styles.part} aria-label={ownerName}>
        <CornerLogo part="icon" className={styles.owner} />
      </Link>
      <SharadoxProductLockup product={product} part="separator" label="" />
      <Link
        href={href}
        className={styles.part}
        aria-label={translate(LOGO.productHome(SHARADOX_PRODUCT_LABEL[product]), locale)}
      >
        <SharadoxProductLockup product={product} part="product" label="" />
      </Link>
    </span>
  );
}
