import type { DesignPageProperties } from "@sharadox/sharadox-web-library/component/design-page/type";
import styles from "./index.module.scss";

/**
 * Every page of `/documentation/design` is one (owner's rule, 2027-01-01: one way): its title, what it is in a sentence, then its
 * parts (`DesignPart`), 16 apart.
 *
 * @example
 * <DesignPage title="Colors" description="The palette."><DesignPart title="Swatches">…</DesignPart></DesignPage>
 */
export function DesignPage({ title, description, children }: DesignPageProperties) {
  return (
    <article className={styles.page}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      {children}
    </article>
  );
}
