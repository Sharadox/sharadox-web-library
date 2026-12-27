import type { StepListProperties } from "@sharadox/sharadox-web-library/component/step-list/type";
import styles from "./index.module.scss";

/**
 * Steps in their order, as an ordered list: each with its number (01, 02…), its name and a sentence or two.
 *
 * @example
 * <StepList label="The Keys, in Plain Words" steps={[{ key: "account-key", title: "Your Account Key", text: "…" }]} />
 */
export function StepList({ steps, label }: StepListProperties) {
  return (
    <ol className={styles.list} aria-label={label}>
      {steps.map(({ key, title, text }, index) => (
        <li key={key} className={styles.step}>
          <span className={`${styles.number} monospace`} aria-hidden>
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className={styles.copy}>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
