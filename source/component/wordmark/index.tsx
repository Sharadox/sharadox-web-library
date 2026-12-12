import Link from "next/link";
import { SharadoxLogotype } from "@sharadox/sharadox-brand-web-library/sharadox-logotype";
import styles from "./index.module.scss";
import type { WordmarkProperties } from "@sharadox/sharadox-web-library/component/wordmark/type";

/**
 * The Sharadox logotype (the rounded icon and the name) linking home, in the text's color so it follows the color
 * styles. The link is named "Sharadox"; the drawing adds nothing for assistive technology.
 *
 * @example
 * <Wordmark href={`/${locale}`} />
 */
export function Wordmark({ href }: WordmarkProperties) {
  return (
    <Link href={href} className={styles.wordmark} aria-label="Sharadox">
      <SharadoxLogotype label="" className={styles.logotype} />
    </Link>
  );
}
