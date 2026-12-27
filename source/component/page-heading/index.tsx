import { Eyebrow } from "@sharadox/sharadox-web-library/component/eyebrow";
import { Section } from "@sharadox/sharadox-web-library/component/section";
import type { PageHeadingProperties } from "@sharadox/sharadox-web-library/component/page-heading/type";
import styles from "./index.module.scss";

/**
 * A page's opening in the grid frame, below the bar: its eyebrow, its one main heading and the sentence saying what
 * it is for.
 *
 * @example
 * <PageHeading eyebrow="Security" title="How Credentials Protects Your Data" description="The keys in plain words…" />
 */
export function PageHeading({ eyebrow, title, description }: PageHeadingProperties) {
  return (
    <Section className={styles.heading}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>{description}</p>
    </Section>
  );
}
