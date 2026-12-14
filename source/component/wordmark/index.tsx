import Link from "next/link";
import { SHARADOX_PRODUCT_LABEL } from "@sharadox/sharadox-brand-web-library/sharadox-product-name";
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
 * @example
 * <Wordmark href={`/${locale}`} compact product={mainSection(path)} />
 */
export function Wordmark({ href, compact = false, product }: WordmarkProperties) {
  return (
    <Link href={href} className={styles.wordmark} aria-label={product ? SHARADOX_PRODUCT_LABEL[product] : "Sharadox"}>
      <Logo product={product} compact={compact} />
    </Link>
  );
}
