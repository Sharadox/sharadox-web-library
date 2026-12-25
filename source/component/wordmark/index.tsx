import Link from "next/link";
import type { CSSProperties } from "react";
import { classNames } from "@sharadox/web-library/class-name";
import { Icon } from "@sharadox/icon-web-library/icon";
import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";
import { SharadoxIcon } from "@sharadox/sharadox-brand-web-library/sharadox-icon";
import { SharadoxLogotype } from "@sharadox/sharadox-brand-web-library/sharadox-logotype";
import {
  SHARADOX_PRODUCT_LABEL,
  SharadoxProductName,
} from "@sharadox/sharadox-brand-web-library/sharadox-product-name";
import { Logo } from "@sharadox/sharadox-web-library/component/logo";
import styles from "./index.module.scss";
import type { WordmarkProperties } from "@sharadox/sharadox-web-library/component/wordmark/type";

/**
 * The Sharadox logo (`Logo`, at every Sharadox site's one size) linking home, always in the Sharadox brand color of the
 * color style (black on white, white on black): the logotype, or in a product or main section its lockup ("[icon]
 * Sharadox / Portfolio"). `compact` (the bar) gives way where the bar has no room (the icon alone at the phone menu's
 * width, "[icon] / Portfolio" below 1280px); the footer keeps the full logotype. The link is named "Sharadox" (or
 * "Sharadox Portfolio"); the drawings add nothing for assistive technology.
 *
 * On a product's own site (`home`, sharadox.com's home on the same branch), the lockup is two links, as every
 * application's: "[icon] Sharadox" leads to sharadox.com, "/ Account" to the product's home (`href`), each named and
 * focused on its own; side by side they are the lockup.
 *
 * @example
 * <Wordmark href={`/${locale}`} compact product={mainSection(path)} />
 * <Wordmark href={`/${locale}`} home={`${mainSite}/${locale}`} compact product="account" />
 */
export function Wordmark({ href, home, compact = false, product }: WordmarkProperties) {
  if (home && product) {
    return (
      <span className={classNames(styles.lockup, compact && styles.compact)}>
        <Link href={home} className={styles.part} aria-label="Sharadox">
          <SharadoxLogotype label="" className={styles.logotype} />
          {compact && <SharadoxIcon label="" className={styles.icon} />}
        </Link>
        <Link href={href} className={styles.part} aria-label={SHARADOX_PRODUCT_LABEL[product]}>
          <span
            className={styles.separator}
            style={{ "--sharadox-brand-color": brandColor(undefined, "middleground") } as CSSProperties}
            aria-hidden
          >
            <Icon name="slash" corner="square" />
          </span>
          <SharadoxProductName product={product} label="" className={styles.product} />
        </Link>
      </span>
    );
  }
  return (
    <Link href={href} className={styles.wordmark} aria-label={product ? SHARADOX_PRODUCT_LABEL[product] : "Sharadox"}>
      <Logo product={product} compact={compact} />
    </Link>
  );
}
