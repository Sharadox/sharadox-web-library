import { Eyebrow } from "@sharadox/sharadox-web-library/component/eyebrow";
import { Reveal } from "@sharadox/animation-web-library/reveal";
import styles from "./index.module.scss";
import type { SectionHeadProperties } from "@sharadox/sharadox-web-library/component/section-heading/type";

/**
 * Eyebrow and title that open a section, and a sentence or two under the title when there's more to say. The title is
 * the page's own heading (`level={1}`) when the section is the whole page.
 */
export function SectionHeading({ eyebrow, title, text, level = 2 }: SectionHeadProperties) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <Reveal className={styles.heading}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading data-lines={title.includes("\n") || undefined}>{title}</Heading>
      {text && <p className={styles.text}>{text}</p>}
    </Reveal>
  );
}
