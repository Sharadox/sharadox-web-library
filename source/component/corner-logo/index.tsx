import type { ComponentType, SVGProps } from "react";
import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";
import { IconCircleInheritBrand } from "@sharadox/sharadox-brand-web-library/icon/circle/inherit/brand";
import { IconRoundedInheritBrand } from "@sharadox/sharadox-brand-web-library/icon/rounded/inherit/brand";
import { IconSquareInheritBrand } from "@sharadox/sharadox-brand-web-library/icon/square/inherit/brand";
import { LogotypeLeftToRightLeftToRightSansSerifEmphasisEmphasisCircleBlackBrand as LogotypeCircle } from "@sharadox/sharadox-brand-web-library/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/circle/black/brand";
import { LogotypeLeftToRightLeftToRightSansSerifEmphasisEmphasisRoundedBlackBrand as LogotypeRounded } from "@sharadox/sharadox-brand-web-library/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand";
import { LogotypeLeftToRightLeftToRightSansSerifEmphasisEmphasisSquareBlackBrand as LogotypeSquare } from "@sharadox/sharadox-brand-web-library/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/square/black/brand";
import { classNames } from "@sharadox/web-library/class-name";
import type { CornerLogoProperties } from "@sharadox/sharadox-web-library/component/corner-logo/type";
import styles from "./index.module.scss";

type Drawing = ComponentType<SVGProps<SVGSVGElement> & { label?: string }>;

/** The brand's drawings in each corner style, in the settings' order: Circle, Rounded, Square. */
const DRAWINGS: Record<CornerLogoProperties["part"], ReadonlyArray<[string, Drawing]>> = {
  logotype: [
    ["circle", LogotypeCircle],
    ["rounded", LogotypeRounded],
    ["square", LogotypeSquare],
  ],
  icon: [
    ["circle", IconCircleInheritBrand],
    ["rounded", IconRoundedInheritBrand],
    ["square", IconSquareInheritBrand],
  ],
};

/**
 * The Sharadox logotype (or the owner's icon alone) following the page's corner style (owner's design, 2026-12-30):
 * its circle, rounded and square drawings from sharadox-brand-web-library, each shown only under its corner style (the
 * design system's icon switches, set before the first paint, so the saved choice shows with no flash; rounded with
 * none), switching at once when the visitor changes Corners. Always in the Sharadox brand color of the color style.
 * Only decoration: the link around it names it.
 *
 * @example
 * <CornerLogo part="logotype" className={styles.logotype} />
 */
export function CornerLogo({ part, className }: CornerLogoProperties) {
  return (
    <>
      {DRAWINGS[part].map(([corner, Drawing]) => (
        <Drawing
          key={corner}
          data-corner={corner}
          className={classNames(className, styles.corner)}
          style={{ fill: brandColor() }}
        />
      ))}
    </>
  );
}
