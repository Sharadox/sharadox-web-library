import { Code } from "@sharadox/sharadox-design-web-library/code";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DesignPart } from "@sharadox/sharadox-web-library/component/design-part";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import type { DesignFontProperties } from "@sharadox/sharadox-web-library/component/design-font/type";
import styles from "./index.module.scss";

/** The design system's fonts, each with its token (owner's decision, 2027-01-01). */
const FONTS = [
  ["Geist Sans", "--font-family"],
  ["Geist Mono", "--monospace-font-family"],
  ["Geist Serif", "--serif-font-family"],
  ["Geist Pixel", "--pixel-font-family"],
] as const;

/**
 * `/documentation/design`'s fonts: the four Geist fonts as the design system's tokens, each with its token and a sample set in it.
 * Geist Serif and Geist Pixel are unused on Sharadox's pages for now: their files load only where `/documentation/design` sets their
 * variables.
 *
 * @example
 * <DesignFont locale="en" />
 */
export function DesignFont({ locale }: DesignFontProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const page = DESIGN.foundation.font;
  return (
    <DesignPage title={t(page.title)} description={t(page.description)}>
      {FONTS.map(([name, token]) => (
        <DesignPart key={name} title={name}>
          <p className={styles.sample} style={{ fontFamily: `var(${token})` }} data-design-font="">
            {t(page.sample)}
          </p>
          <Code language="css">{`font-family: var(${token});`}</Code>
        </DesignPart>
      ))}
    </DesignPage>
  );
}
