import { Box } from "@sharadox/sharadox-design-web-library/box";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { CornerLogo } from "@sharadox/sharadox-web-library/component/corner-logo";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DesignPart } from "@sharadox/sharadox-web-library/component/design-part";
import { Logo } from "@sharadox/sharadox-web-library/component/logo";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import type { DesignBrandProperties } from "@sharadox/sharadox-web-library/component/design-brand/type";
import styles from "./index.module.scss";

/**
 * `/documentation/design`'s brand: Sharadox's logotype, its icon and its products' lockups (Sharadox Calendar, Sharadox
 * Credentials), each in the brand color and the corner style the visitor chose, the same drawings the header shows
 * (`CornerLogo`, `Logo`).
 *
 * @example
 * <DesignBrand locale="en" />
 */
export function DesignBrand({ locale }: DesignBrandProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const page = DESIGN.foundation.brand;
  return (
    <DesignPage title={t(page.title)} description={t(page.description)}>
      <DesignPart title={t(page.logotype)}>
        <Box variant="outlined" padding={16} className={styles.drawing}>
          <CornerLogo part="logotype" />
        </Box>
      </DesignPart>
      <DesignPart title={t(page.icon)}>
        <Box variant="outlined" padding={16} className={styles.drawing}>
          <CornerLogo part="icon" />
        </Box>
      </DesignPart>
      <DesignPart title={t(page.product)}>
        <Box variant="outlined" padding={16} gap={16} wrap="wrap" className={styles.drawing}>
          <Logo product="calendar" />
          <Logo product="credentials" />
        </Box>
      </DesignPart>
    </DesignPage>
  );
}
