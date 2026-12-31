import { classNames } from "@sharadox/web-library/class-name";
import { Cross } from "@sharadox/sharadox-web-library/component/cross";
import styles from "./index.module.scss";
import type { SectionProperties } from "@sharadox/sharadox-web-library/component/section/type";

/**
 * A page section inside the grid frame: the side rails every section shares, a line on top that draws itself in,
 * and "+" marks where they meet. Named by its heading (`labelledBy`, the heading's id), it is a region of the page.
 *
 * @example
 * <Section id="encrypted" labelledBy="encrypted-heading"><h2 id="encrypted-heading">Every Field</h2></Section>
 */
export function Section({ id, className, padded = true, crosses = true, labelledBy, children }: SectionProperties) {
  return (
    <section
      id={id}
      className={classNames(styles.section, padded && styles.padded, className)}
      data-full-bleed=""
      aria-labelledby={labelledBy}
    >
      <span className={styles.line} aria-hidden />
      {crosses && (
        <>
          <Cross corner="top-left" />
          <Cross corner="top-right" />
        </>
      )}
      {children}
    </section>
  );
}
