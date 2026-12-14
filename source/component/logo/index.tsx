import { classNames } from "@sharadox/web-library/class-name";
import { SharadoxIcon } from "@sharadox/sharadox-brand-web-library/sharadox-icon";
import { SharadoxLogotype } from "@sharadox/sharadox-brand-web-library/sharadox-logotype";
import { SharadoxProductLockup } from "@sharadox/sharadox-brand-web-library/sharadox-product-lockup";
import type { LogoProperties } from "@sharadox/sharadox-web-library/component/logo/type";
import styles from "./index.module.scss";

/**
 * The logo of every Sharadox site, at its one size (28px high): the Sharadox logotype, or in a product or main section
 * its lockup, "[icon] Sharadox / Portfolio" (see `mainSection`), always in the Sharadox brand color of the color style.
 * `compact` (the bar) gives way where the bar has no room: the logotype becomes the icon at the phone menu's width, a
 * lockup "[icon] / Portfolio" below 1280px. Only decoration: the link around it names it.
 *
 * @example
 * <Link href="/en" aria-label="Sharadox Portfolio"><Logo product="portfolio" compact /></Link>
 */
export function Logo({ product, compact = false }: LogoProperties) {
  return (
    <span className={classNames(styles.logo, compact && styles.compact)} aria-hidden>
      {product ? (
        <SharadoxProductLockup product={product} label="" className={styles.lockup} />
      ) : (
        <>
          <SharadoxLogotype label="" className={styles.logotype} />
          {compact && <SharadoxIcon label="" className={styles.icon} />}
        </>
      )}
    </span>
  );
}
