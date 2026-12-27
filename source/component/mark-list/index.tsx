import { Icon } from "@sharadox/icon-web-library/icon";
import type { MarkListProperties } from "@sharadox/sharadox-web-library/component/mark-list/type";
import styles from "./index.module.scss";

/**
 * A plain list, each line with a mark before it (an icon) and, where the mark means something ("Protected", "Not
 * Protected"), that word too, so no meaning rests on the icon alone.
 *
 * @example
 * <MarkList label="What Sharadox Can See" items={[{ icon: "eye", text: "That your account exists" }]} />
 */
export function MarkList({ items, label }: MarkListProperties) {
  return (
    <ul className={styles.list} aria-label={label}>
      {items.map(({ text, icon, mark }) => (
        <li key={text} className={styles.item}>
          <span className={styles.mark}>
            <Icon name={icon} />
          </span>
          <span className={styles.words}>
            {mark && <strong className={styles.meaning}>{mark}: </strong>}
            {text}
          </span>
        </li>
      ))}
    </ul>
  );
}
