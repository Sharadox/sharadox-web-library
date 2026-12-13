import Link from "next/link";
import { classNames } from "@sharadox/web-library/class-name";
import { SharadoxIcon } from "@sharadox/sharadox-brand-web-library/sharadox-icon";
import { SharadoxLogotype } from "@sharadox/sharadox-brand-web-library/sharadox-logotype";
import styles from "./index.module.scss";
import type { WordmarkProperties } from "@sharadox/sharadox-web-library/component/wordmark/type";

/**
 * The Sharadox logotype (the rounded icon and the name) linking home, always in the Sharadox brand color of the color
 * style (black on white, white on black). `compact` (the bar) shows only the icon at the phone menu's width (1200px
 * and below), where the bar has no room for the name; the footer keeps the full logotype. The link is named
 * "Sharadox"; the drawings add nothing for assistive technology.
 *
 * @example
 * <Wordmark href={`/${locale}`} compact />
 */
export function Wordmark({ href, compact = false }: WordmarkProperties) {
  return (
    <Link href={href} className={classNames(styles.wordmark, compact && styles.compact)} aria-label="Sharadox">
      <SharadoxLogotype label="" className={styles.logotype} />
      {compact && <SharadoxIcon label="" className={styles.icon} />}
    </Link>
  );
}
