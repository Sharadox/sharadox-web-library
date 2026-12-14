import type { FittedSizeOptions } from "@sharadox/sharadox-web-library/utility/fitted-size/type";
import { textWidth } from "@sharadox/sharadox-web-library/utility/text-width";

/**
 * The largest whole font size, up to `size`, at which every line fits in `width`: the slogan's lines keep their size in
 * English and shrink in Portuguese ("que simplificam").
 *
 * @example
 * fittedSize(["Tecnologias", "que simplificam", "o mundo."], { size: 80, weight: 600, tracking: -0.045, width: 520 }); // 74
 */
export function fittedSize(set: readonly string[], { size, weight, tracking, width }: FittedSizeOptions) {
  const widest = Math.max(...set.map((line) => textWidth(line, { size: 100, weight, letterSpacing: tracking * 100 })));
  return Math.min(size, Math.floor((100 * width) / widest));
}
