import { Button } from "@sharadox/sharadox-design-web-library/button";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DesignPart } from "@sharadox/sharadox-web-library/component/design-part";
import { DESIGN, DESIGN_PIECE, designPieceName, type DesignGroup } from "@sharadox/sharadox-web-library/content/design";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import type { DesignOverviewProperties } from "@sharadox/sharadox-web-library/component/design-overview/type";
import styles from "./index.module.scss";

/**
 * `/documentation/design`'s overview: what the design system is, its foundations (colors, fonts, icons, brand), then every piece
 * sharadox.com uses, by group, each an outlined button leading to its page.
 *
 * @example
 * <DesignOverview locale="en" />
 */
export function DesignOverview({ locale }: DesignOverviewProperties) {
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const pieces = Object.keys(DESIGN_SOURCE).sort();
  return (
    <DesignPage title={t(DESIGN.title)} description={t(DESIGN.intro)}>
      <DesignPart title={t(DESIGN.foundations)}>
        <div className={styles.links}>
          {Object.values(DESIGN.foundation).map((page) => (
            <Button key={page.path} variant="outlined" size={32} href={`/${locale}${page.path}`}>
              {t(page.title)}
            </Button>
          ))}
        </div>
      </DesignPart>
      {(Object.keys(DESIGN.group) as DesignGroup[]).map((group) => (
        <DesignPart key={group} title={t(DESIGN.group[group])}>
          <div className={styles.links}>
            {pieces
              .filter((piece) => DESIGN_PIECE[piece]!.group === group)
              .map((piece) => (
                <Button key={piece} variant="outlined" size={32} href={`/${locale}${DESIGN.component.path}/${piece}`}>
                  {designPieceName(piece)}
                </Button>
              ))}
          </div>
        </DesignPart>
      ))}
    </DesignPage>
  );
}
