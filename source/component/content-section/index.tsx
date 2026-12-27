import { Eyebrow } from "@sharadox/sharadox-web-library/component/eyebrow";
import { Section } from "@sharadox/sharadox-web-library/component/section";
import type { ContentSectionProperties } from "@sharadox/sharadox-web-library/component/content-section/type";
import styles from "./index.module.scss";

/**
 * A section of the grid frame (`Section`: its rails, the line on top and "+" marks where they meet), named by its
 * heading: an eyebrow, the title and the sentence saying what it is about, then its content edge to edge between the
 * rails. Words given, so any Sharadox product's site can use it.
 *
 * @example
 * <ContentSection id="encrypted" eyebrow="Encrypted" title="Every Field, End-to-End Encrypted" description="…"><FeatureGrid … /></ContentSection>
 */
export function ContentSection({ id, eyebrow, title, description, children }: ContentSectionProperties) {
  return (
    <Section id={id} padded={false} labelledBy={`${id}-heading`}>
      <div className={styles.heading}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={`${id}-heading`} className={styles.title}>
          {title}
        </h2>
        <p className={styles.text}>{description}</p>
      </div>
      {children}
    </Section>
  );
}
