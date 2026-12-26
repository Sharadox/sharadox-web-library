import { expect, test } from "vitest";
import { STYLE, STYLES } from "@sharadox/sharadox-web-library/content/style";

test("every color style has a display name and the same palette keys", () => {
  const [color] = STYLES.groups;
  const keys = Object.keys(color.options[0].palette).sort();
  for (const option of color.options) {
    expect(STYLE.names[option.name]).toBeTruthy();
    expect(Object.keys(option.palette).sort()).toEqual(keys);
  }
});

/** WCAG's relative luminance of a #rrggbb color. */
function luminance(hex: string) {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red! + 0.7152 * green! + 0.0722 * blue!;
}
const contrast = (one: string, other: string) => {
  const [light, dark] = [luminance(one), luminance(other)].sort((a, b) => b - a);
  return (light! + 0.05) / (dark! + 0.05);
};

test("every text color reads at WCAG AA (4.5:1) on the background, cards and surfaces of every color style", () => {
  const [color] = STYLES.groups;
  for (const { name, palette } of color.options)
    for (const text of ["foreground", "foreground-2", "foreground-3"] as const)
      for (const ground of ["background", "card", "surface"] as const)
        expect(contrast(palette[text], palette[ground]), `${name} ${text} on ${ground}`).toBeGreaterThanOrEqual(4.5);
});
