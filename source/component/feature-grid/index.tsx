import { Icon } from "@sharadox/icon-web-library/icon";
import type { FeatureGridProperties } from "@sharadox/sharadox-web-library/component/feature-grid/type";
import styles from "./index.module.scss";

/**
 * Features as cells of sharadox.com's grid, edge to edge inside a section: each its icon in a circle, its name and a
 * sentence; one may stand out (`emphasized`, a warning). Words given, so any product's site can use it.
 *
 * @example
 * <FeatureGrid label="Every Field, End-to-End Encrypted" items={[{ key: "password", icon: "key", title: "Passwords", text: "…" }]} />
 */
export function FeatureGrid({ items, label, emphasized }: FeatureGridProperties) {
  return (
    <ul className={styles.grid} aria-label={label}>
      {items.map(({ key, icon, title, text }) => (
        <li key={key} className={styles.item} data-emphasized={key === emphasized || undefined}>
          <span className={styles.icon}>
            <Icon name={icon} />
          </span>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.text}>{text}</p>
        </li>
      ))}
    </ul>
  );
}
