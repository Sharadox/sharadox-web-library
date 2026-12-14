import { shareImage } from "@sharadox/metadata-web-library/share-image";
import { readFile } from "node:fs/promises";
import { horizonDots } from "@sharadox/sharadox-web-library/utility/horizon-dots";
import { translate } from "@sharadox/internationalization-web-library/translate";
import type { ShareImageOptions } from "@sharadox/sharadox-web-library/component/share-image/type";
import { SLOGAN } from "@sharadox/sharadox-web-library/content/slogan";
import { SHARADOX_LOGOTYPE } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { drawingSvg } from "@sharadox/sharadox-brand-web-library/drawing-svg";

/**
 * Fonts ship with the library (distribution/asset/font), found relative to this compiled file. Each address is
 * written out in full: bundlers resolve a `new URL` built from a template to the wrong file (the mono line came out in
 * Geist).
 */
const FONTS = {
  semiBold: new URL("../../asset/font/Geist-SemiBold.ttf", import.meta.url),
  monospace: new URL("../../asset/font/GeistMono-Regular.ttf", import.meta.url),
};

/** The Sharadox logotype in white, 44 high (its name as tall as 30 pixel text), as a data address. */
const LOGOTYPE_HEIGHT = 44;
const LOGOTYPE_WIDTH = Math.round((SHARADOX_LOGOTYPE.width / SHARADOX_LOGOTYPE.height) * LOGOTYPE_HEIGHT);
const LOGOTYPE = `data:image/svg+xml;base64,${Buffer.from(drawingSvg(SHARADOX_LOGOTYPE, { color: "#FFFFFF", height: LOGOTYPE_HEIGHT })).toString("base64")}`;

/**
 * A page title's size: the slogan's 84 for a short one, smaller as it grows, so that it stays on two lines above the
 * planet's horizon.
 */
function titleSize(title: string) {
  if (title.length <= 20) return 84;
  if (title.length <= 32) return 68;
  return 54;
}

/**
 * Share card (Open Graph and Twitter): black canvas, a dotted planet rising from the bottom, the logotype, then the
 * slogan in Geist, or a page's own title (and its description, in grey), and the site's address in Geist Mono.
 *
 * @example
 * renderShareImage({ locale: "en", width: 1200, height: 630, title: "Privacy Policy", description: "…" });
 */
export async function renderShareImage({
  locale,
  width,
  height,
  title,
  description,
  site = "sharadox.com",
}: ShareImageOptions) {
  const fontSize = title ? titleSize(title) : 84;
  const [semiBold, monospace] = await Promise.all([readFile(FONTS.semiBold), readFile(FONTS.monospace)]);
  return shareImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#000",
        color: "#fff",
        padding: 72,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -150,
          right: -150,
          top: 420,
          height: 1100,
          borderRadius: 9999,
          background: "#000",
          border: "1.5px solid rgba(255,255,255,0.55)",
          boxShadow: "0 -30px 140px rgba(255,255,255,0.22)",
          display: "flex",
        }}
      />
      {horizonDots().map((dot, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: dot.x,
            top: dot.y,
            width: 3,
            height: 3,
            borderRadius: 3,
            background: `rgba(255,255,255,${dot.opacity})`,
            display: "flex",
          }}
        />
      ))}
      <img src={LOGOTYPE} width={LOGOTYPE_WIDTH} height={LOGOTYPE_HEIGHT} alt="" />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: title ? 56 : 70,
          fontFamily: "Geist",
          fontSize,
          lineHeight: 1.02,
          letterSpacing: (-2.6 * fontSize) / 84,
          maxWidth: 980,
        }}
      >
        {title ?? translate(SLOGAN, locale)}
      </div>
      {description ? (
        <div
          style={{
            display: "block",
            marginTop: 20,
            fontFamily: "Geist",
            fontSize: 26,
            lineHeight: 1.3,
            color: "#a1a1a1",
            maxWidth: 900,
            lineClamp: 2,
          }}
        >
          {description}
        </div>
      ) : null}
      <div style={{ display: "flex", marginTop: 26, fontFamily: "GeistMono", fontSize: 22, color: "#8f8f8f" }}>
        {site}
      </div>
    </div>,
    {
      width,
      height,
      fonts: [
        { name: "Geist", data: semiBold, weight: 600 },
        { name: "GeistMono", data: monospace, weight: 400 },
      ],
    },
  );
}
