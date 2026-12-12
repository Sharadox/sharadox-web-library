import { SHARADOX_ICON } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { drawingSvg } from "@sharadox/sharadox-brand-web-library/drawing-svg";

/**
 * The Sharadox mark alone: the brand's rounded icon in white on transparent, filling its square edge to edge. The
 * site's app icon master (src/app/icon.svg) draws the same icon, half its side, on black; social images draw it from
 * here.
 */
export const MARK_SVG = drawingSvg(SHARADOX_ICON, { color: "#FFFFFF" });

/** The mark as a data address, for images drawn from JSX (social and share images). */
export const MARK_DATA_URL = `data:image/svg+xml;base64,${Buffer.from(MARK_SVG).toString("base64")}`;
