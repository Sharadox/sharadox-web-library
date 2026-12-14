// @vitest-environment node
import { beforeEach, expect, test, vi } from "vitest";

const shareImage = vi.fn((element: unknown, options: unknown) => ({ element, options }));
vi.mock("@sharadox/metadata-web-library/share-image", () => ({ shareImage }));
const { renderShareImage } = await import("@sharadox/sharadox-web-library/component/share-image");

const drawn = () => JSON.stringify(shareImage.mock.calls[0]![0]);
beforeEach(() => {
  shareImage.mockClear();
});

test("renders the card at the asked size with the slogan in Geist", async () => {
  await renderShareImage({ locale: "pt", width: 1200, height: 630 });
  const [, options] = shareImage.mock.calls[0]! as [unknown, { width: number; fonts: { name: string }[] }];
  expect(options.width).toBe(1200);
  expect(options.fonts.map((font) => font.name)).toEqual(["Geist", "GeistMono"]);
  expect(drawn()).toContain("Tecnologias que simplificam o mundo");
  expect(drawn()).toContain("sharadox.com");
});

test("puts the Sharadox logotype at the top, in white, instead of a name in text", async () => {
  await renderShareImage({ locale: "en", width: 1200, height: 630 });
  const logotype = /"src":"data:image\/svg\+xml;base64,([^"]+)"/.exec(drawn())!;
  const svg = Buffer.from(logotype[1]!, "base64").toString();
  expect(svg).toContain('viewBox="0 0 138.406 32"');
  expect(svg).toContain('fill="#FFFFFF"');
  expect(drawn()).not.toContain('"Sharadox"');
});

test("shows a page's own title and description instead of the slogan", async () => {
  await renderShareImage({
    locale: "en",
    width: 1200,
    height: 630,
    title: "Privacy Policy",
    description: "What sharadox.com collects.",
  });
  expect(drawn()).toContain("Privacy Policy");
  expect(drawn()).toContain("What sharadox.com collects.");
  expect(drawn()).not.toContain("Technologies that simplify the world");
});

test("sets a long title smaller, so it stays on the card", async () => {
  const size = async (title: string) => {
    shareImage.mockClear();
    await renderShareImage({ locale: "en", width: 1200, height: 630, title });
    return Number(/"fontSize":(\d+)/.exec(drawn())![1]);
  };
  const short = await size("Short");
  const middle = await size("A".repeat(28));
  expect(middle).toBeLessThan(short);
  expect(await size("A".repeat(60))).toBeLessThan(middle);
});

test("names the site it is drawn for", async () => {
  await renderShareImage({ locale: "en", width: 1200, height: 630, title: "Tokens", site: "design.sharadox.com" });
  expect(drawn()).toContain("design.sharadox.com");
});
