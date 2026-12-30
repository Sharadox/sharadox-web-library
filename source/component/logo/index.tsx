import { SharadoxProductLockup } from "@sharadox/sharadox-brand-web-library/sharadox-product-lockup";
import { CornerLogo } from "@sharadox/sharadox-web-library/component/corner-logo";
import { hasProductLockup } from "@sharadox/sharadox-web-library/utility/product-lockup-check";
import type { LogoProperties } from "@sharadox/sharadox-web-library/component/logo/type";
import styles from "./index.module.scss";

/**
 * The logo of every Sharadox site, at its one size (24px high) and the same at every width (owner's rule, 2026-12-30):
 * the Sharadox logotype in the page's corner style (`CornerLogo`), or a product's lockup, "[icon] / [product icon] Calendar", for the products with a header
 * icon (`hasProductLockup`), always in the Sharadox brand color of the color style. Only decoration: the link around
 * it names it (`Wordmark` makes a product's lockup two links).
 *
 * @example
 * <Link href="/en" aria-label="Sharadox Home"><Logo /></Link>
 */
export function Logo({ product }: LogoProperties) {
  return (
    <span className={styles.logo} aria-hidden>
      {hasProductLockup(product) ? (
        <SharadoxProductLockup product={product} label="" className={styles.lockup} />
      ) : (
        <CornerLogo part="logotype" className={styles.logotype} />
      )}
    </span>
  );
}
