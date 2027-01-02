import { Box } from "@sharadox/sharadox-design-web-library/box";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DesignPart } from "@sharadox/sharadox-web-library/component/design-part";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import { INTERFACE } from "@sharadox/sharadox-web-library/content/interface";
import type { DesignColorProperties } from "@sharadox/sharadox-web-library/component/design-color/type";
import styles from "./index.module.scss";

/**
 * `/documentation/design`'s colors: every color of sharadox.com's interface as a filled box in that color, named, so it shows the
 * palette of the color style the visitor chose (Settings) as every piece reads it.
 *
 * @example
 * <DesignColor locale="en" />
 */
export function DesignColor({ locale }: DesignColorProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const page = DESIGN.foundation.color;
  return (
    <DesignPage title={t(page.title)} description={t(page.description)}>
      <DesignPart title={t(page.swatch)}>
        <div className={styles.swatches}>
          {Object.keys(INTERFACE.colors).map((name) => (
            <Box
              key={name}
              variant="filled"
              color={name}
              padding={16}
              justify="start"
              align="end"
              className={styles.swatch}
              data-design-color={name}
            >
              {name}
            </Box>
          ))}
        </div>
      </DesignPart>
    </DesignPage>
  );
}
