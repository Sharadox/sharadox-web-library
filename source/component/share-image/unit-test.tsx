// @vitest-environment node
import { beforeEach, expect, test, vi } from "vitest";

const shareImage = vi.fn((element: unknown, options: unknown) => ({ element, options }));
vi.mock("@sharadox/metadata-web-library/share-image", () => ({ shareImage }));
const { renderShareImage } = await import("@sharadox/sharadox-web-library/component/share-image");

const NO_BREAK_SPACE = " ";
const drawn = () => JSON.stringify(shareImage.mock.calls[0]![0]);
const images = () => [...drawn().matchAll(/"src":"data:image\/(png|svg\+xml);base64,([^"]+)"/g)];
const svg = (index: number) =>
  Buffer.from(images().filter(([, type]) => type !== "png")[index]![2]!, "base64").toString();
const fontSizes = () => [...drawn().matchAll(/"fontSize":(\d+)/g)].map((match) => Number(match[1]));
beforeEach(() => {
  shareImage.mockClear();
});

test("renders the card at the asked size, in Geist 400 and 600 and Geist Mono", async () => {
  await renderShareImage({ locale: "en", width: 1200, height: 630 });
  const [, options] = shareImage.mock.calls[0]! as [
    unknown,
    { width: number; height: number; fonts: { name: string; weight: number }[] },
  ];
  expect(options).toMatchObject({ width: 1200, height: 630 });
  expect(options.fonts.map(({ name, weight }) => `${name} ${weight}`)).toEqual([
    "Geist 400",
    "Geist 600",
    "GeistMono 400",
  ]);
});

test("draws the globe background behind everything, from the committed picture", async () => {
  await renderShareImage({ locale: "en", width: 1200, height: 630 });
  const [first] = images();
  expect(first![1]).toBe("png");
  expect(Buffer.from(first![2]!, "base64").subarray(1, 4).toString()).toBe("PNG");
});

test("the home card is the slogan in its hero lines, the last one fading, with no rainbow", async () => {
  await renderShareImage({ locale: "en", width: 1200, height: 630 });
  for (const line of ["Technologies", `that${NO_BREAK_SPACE}simplify`, `the${NO_BREAK_SPACE}world.`])
    expect(drawn()).toContain(`"${line}"`);
  expect(drawn()).toContain("linear-gradient(180deg, #ffffff 0%, #8a8a8a 100%)");
  expect(fontSizes()).toContain(80);
  expect(drawn()).not.toMatch(/#ff453a|#30d158|#0a84ff/i);
  expect(drawn()).not.toContain("worldwide");
});

test("sets the Portuguese slogan smaller, so its longest line fits", async () => {
  await renderShareImage({ locale: "pt", width: 1200, height: 630 });
  expect(drawn()).toContain(`"que${NO_BREAK_SPACE}simplificam"`);
  expect(fontSizes()).toContain(74);
});

test("puts the Sharadox logotype in white at the top, and the site's address at the bottom", async () => {
  await renderShareImage({ locale: "en", width: 1200, height: 630 });
  expect(svg(0)).toContain('viewBox="0 0 138.406 32"');
  expect(svg(0).toLowerCase()).toContain("#ffffff");
  expect(drawn()).toContain('"sharadox.com"');
  expect(drawn()).toContain('"fontFamily":"GeistMono"');
});

test("shows a page's title, balanced, and its description in the middleground, ending at a word", async () => {
  await renderShareImage({
    locale: "pt",
    width: 1200,
    height: 630,
    title: "Luis Pires Decor Website & Rebranding",
    description:
      "Uma oficina de estofos e decoração no Algarve desde 1996. Uma marca renovada, e um website bilingue feito para ser encontrado: descrito para os motores de busca e escrito para que os assistentes de IA o compreendam.",
  });
  for (const line of [`Luis${NO_BREAK_SPACE}Pires`, `Decor${NO_BREAK_SPACE}Website`, `&${NO_BREAK_SPACE}Rebranding`])
    expect(drawn()).toContain(`"${line}"`);
  expect(drawn()).toContain(
    `"bilingue${NO_BREAK_SPACE}feito${NO_BREAK_SPACE}para${NO_BREAK_SPACE}ser${NO_BREAK_SPACE}encontrado:${NO_BREAK_SPACE}descrito…"`,
  );
  expect(drawn()).toContain('"color":"#a1a1a1"');
  expect(fontSizes()).toContain(56);
  expect(drawn()).not.toContain("Tecnologias");
  expect(drawn()).not.toContain("linear-gradient");
});

test("sets a short title large and leaves out a missing description", async () => {
  await renderShareImage({ locale: "en", width: 1200, height: 630, title: "Privacy Policy" });
  expect(fontSizes()).toContain(84);
  expect(fontSizes()).not.toContain(22);
});

test("heads a product's card with its lockup, the product's icon in it, and names the site it is drawn for", async () => {
  await renderShareImage({
    locale: "en",
    width: 1200,
    height: 630,
    title: "Folders",
    product: "calendar",
    site: "calendar.sharadox.com",
  });
  // The slash in the middleground, the logo parts in white, and no Sharadox name: "[icon] / [product icon] Calendar".
  expect(svg(0)).toContain('fill="#a1a1a1"');
  expect(svg(0)).not.toContain('viewBox="0 0 138.406 32"');
  expect(drawn()).toContain('"calendar.sharadox.com"');
});

test("every other card, a main section's or a site's that isn't a product, is headed with the plain logotype", async () => {
  await renderShareImage({
    locale: "en",
    width: 1200,
    height: 630,
    title: "Luis Pires Decor",
    path: "/portfolio/house",
  });
  expect(svg(0)).toContain('viewBox="0 0 138.406 32"');
  shareImage.mockClear();
  await renderShareImage({
    locale: "en",
    width: 1200,
    height: 630,
    title: "Profile",
    product: "account",
    site: "account.sharadox.com",
  });
  expect(svg(0)).toContain('viewBox="0 0 138.406 32"');
});

test("a site of the family gives its own logo and headline, on plain black", async () => {
  const logo = { src: "data:image/svg+xml;base64,PHN2Zy8+", width: 200, height: 36 };
  await renderShareImage({
    locale: "en",
    width: 1200,
    height: 630,
    logo,
    headline: ["Micael Pires"],
    background: false,
    site: "micaelpires.com",
  });
  expect(images().filter(([, type]) => type === "png")).toHaveLength(0);
  expect(drawn()).toContain('"src":"data:image/svg+xml;base64,PHN2Zy8+"');
  expect(drawn()).toContain('"Micael\u00a0Pires"');
  expect(drawn()).not.toContain("Technologies");
  expect(drawn()).toContain("micaelpires.com");
});
