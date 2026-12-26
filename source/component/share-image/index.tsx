import { readFile } from "node:fs/promises";
import { shareImage } from "@sharadox/metadata-web-library/share-image";
import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";
import type { ShareImageOptions } from "@sharadox/sharadox-web-library/component/share-image/type";
import { SLOGAN_LINES } from "@sharadox/sharadox-web-library/content/slogan";
import { fittedSize } from "@sharadox/sharadox-web-library/utility/fitted-size";
import { lines } from "@sharadox/sharadox-web-library/utility/line";
import { mainSection } from "@sharadox/sharadox-web-library/utility/main-section";
import { shareCardLogo } from "@sharadox/sharadox-web-library/utility/share-card-logo";

/**
 * Files shipped with the library (distribution/asset), found relative to this compiled file. Each address is written
 * out in full: bundlers resolve a `new URL` built from a template to the wrong file (the mono line came out in Geist).
 */
const FILES = {
  regular: new URL("../../asset/font/Geist-Regular.ttf", import.meta.url),
  semiBold: new URL("../../asset/font/Geist-SemiBold.ttf", import.meta.url),
  monospace: new URL("../../asset/font/GeistMono-Regular.ttf", import.meta.url),
  background: new URL("../../asset/share-card-background/index.png", import.meta.url),
};

/** The space around the words, and the widest a title or the slogan may be (the globe takes the right). */
const MARGIN = 72;
const TEXT_WIDTH = 520;
/** Letter spacing of the title and the slogan, in em. */
const TRACKING = -0.045;
/** The slogan's last line, fading from white to gray like the hero's. */
const FADE = "linear-gradient(180deg, #ffffff 0%, #8a8a8a 100%)";
const NO_BREAK_SPACE = " ";

/**
 * Share card (Open Graph and Twitter), "Atlas": sharadox.com's hero as a card. On black, its dotted globe turned to the
 * Algarve, lit on the rim, with white arcs from Almancil to the world, and its dashed guide lines with a cross at each
 * corner (`asset/share-card-background`, drawn by `share-card-background:build`); on the left, the logotype (or a
 * product's lockup, or the lockup of the main section the page's `path` is in: "[icon] Sharadox / Portfolio"), then the slogan in the hero's lines (the last one fading) on the home page, or the page's title
 * (balanced, up to three lines) and its description (in the middleground, up to three lines, ending at a word), and the
 * site's address in Geist Mono. Another site of the family gives its own `logo` and home `headline`, and may leave
 * the globe out (`background: false`, plain black). Lines are broken here (`lines`), so satori draws even gaps between words.
 *
 * @example
 * renderShareImage({ locale: "en", width: 1200, height: 630, title: "Button", product: "design", site: "design.sharadox.com" });
 */
export async function renderShareImage({
  locale,
  width,
  height,
  title,
  description,
  path = "",
  product = mainSection(path),
  site = "sharadox.com",
  logo: ownLogo,
  headline,
  background: atlas = true,
}: ShareImageOptions) {
  const [regular, semiBold, monospace, background] = await Promise.all([
    readFile(FILES.regular),
    readFile(FILES.semiBold),
    readFile(FILES.monospace),
    readFile(FILES.background),
  ]);
  const logo = ownLogo ?? shareCardLogo(36, product);
  const homeLines = headline ?? SLOGAN_LINES[locale];
  const slogan = homeLines.map((line) => line.replaceAll(" ", NO_BREAK_SPACE));
  const size = title
    ? title.length > 20
      ? 56
      : 84
    : fittedSize(homeLines, { size: 80, weight: 600, tracking: TRACKING, width: TEXT_WIDTH });
  const letterSpacing = TRACKING * size;
  const heading = title
    ? lines(title, { size, weight: 600, letterSpacing, width: TEXT_WIDTH, most: 3, balance: true })
    : slogan;
  const text = description ? lines(description, { size: 22, weight: 400, width: 500, most: 3 }) : [];
  const middleground = brandColor("black", "middleground");
  return shareImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#000",
        color: brandColor("black"),
        fontFamily: "Geist",
      }}
    >
      {atlas && (
        <img
          src={`data:image/png;base64,${background.toString("base64")}`}
          width={1200}
          height={630}
          style={{ position: "absolute", left: 0, top: 0 }}
          alt=""
        />
      )}
      <div
        style={{
          position: "absolute",
          left: MARGIN,
          top: MARGIN,
          bottom: MARGIN,
          width: 540,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <img src={logo.src} width={logo.width} height={logo.height} alt="" />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontWeight: 600,
              fontSize: size,
              lineHeight: title ? 1.04 : 1,
              letterSpacing,
            }}
          >
            {heading.map((line, index) =>
              !title && index === heading.length - 1 ? (
                <span key={index} style={{ backgroundImage: FADE, backgroundClip: "text", color: "transparent" }}>
                  {line}
                </span>
              ) : (
                <span key={index}>{line}</span>
              ),
            )}
          </div>
          {text.length ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 20,
                fontSize: 22,
                lineHeight: 1.45,
                color: middleground,
              }}
            >
              {text.map((line, index) => (
                <span key={index}>{line}</span>
              ))}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", fontFamily: "GeistMono", fontSize: 20, color: middleground }}>{site}</div>
      </div>
    </div>,
    {
      width,
      height,
      fonts: [
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist", data: semiBold, weight: 600 },
        { name: "GeistMono", data: monospace, weight: 400 },
      ],
    },
  );
}
