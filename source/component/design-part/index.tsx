import type { DesignPartProperties } from "@sharadox/sharadox-web-library/component/design-part/type";
import styles from "./index.module.scss";

/**
 * A part of a `/documentation/design` page (`DesignPage`): its title (a second-level heading, listed in On This Page) over its
 * content.
 *
 * @example
 * <DesignPart title="Example">…</DesignPart>
 */
export function DesignPart({ title, children }: DesignPartProperties) {
  return (
    <section className={styles.part}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </section>
  );
}
