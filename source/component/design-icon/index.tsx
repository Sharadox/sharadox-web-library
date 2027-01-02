import { Icon } from "@sharadox/icon-web-library/icon";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";
import type { IconName } from "@sharadox/icon-web-library/icon/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import type { DesignIconProperties } from "@sharadox/sharadox-web-library/component/design-icon/type";
import styles from "./index.module.scss";

/**
 * `/documentation/design`'s icons: every icon of `@sharadox/icon-web-library`, drawn in the corner style the visitor chose, over its
 * name (a real list).
 *
 * @example
 * <DesignIcon locale="en" />
 */
export function DesignIcon({ locale }: DesignIconProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const page = DESIGN.foundation.icon;
  return (
    <DesignPage title={t(page.title)} description={t(page.description)}>
      <ul className={styles.icons}>
        {(Object.keys(ICON_PATHS) as IconName[]).map((name) => (
          <li key={name} className={styles.icon}>
            <Icon name={name} />
            {name}
          </li>
        ))}
      </ul>
    </DesignPage>
  );
}
