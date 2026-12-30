import { SharadoxLogotype } from "@sharadox/sharadox-brand-web-library/sharadox-logotype";
import { SharadoxProductLockup } from "@sharadox/sharadox-brand-web-library/sharadox-product-lockup";
import { hasProductLockup } from "@sharadox/sharadox-web-library/utility/product-lockup-check";
import type { LogoProperties } from "@sharadox/sharadox-web-library/component/logo/type";
import styles from "./index.module.scss";

/**
 * The logo of every Sharadox site, at its one size (32px high) and the same at every width (owner's rule, 2026-12-26):
 * the Sharadox logotype, or a product's lockup, "[icon] / [product icon] Calendar", for the products with a header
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
        <SharadoxLogotype label="" className={styles.logotype} />
      )}
    </span>
  );
}
