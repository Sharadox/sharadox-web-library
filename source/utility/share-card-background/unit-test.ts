// @vitest-environment node
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { inflateSync } from "node:zlib";
import { expect, test } from "vitest";
import { landPoints } from "@sharadox/globe-web-library/land-point-generator";
import {
  SHARE_CARD_BACKGROUND_SIZE,
  shareCardBackground,
} from "@sharadox/sharadox-web-library/utility/share-card-background";
import { pngEncode } from "@sharadox/sharadox-web-library/utility/png-encode";

/** A PNG's pixel rows as stored (its IDAT chunks, inflated). */
function rows(png: Uint8Array) {
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  const parts: Uint8Array[] = [];
  for (let at = 8; at < png.length;) {
    const length = view.getUint32(at);
    if (new TextDecoder().decode(png.subarray(at + 4, at + 8)) === "IDAT")
      parts.push(png.subarray(at + 8, at + 8 + length));
    at += 12 + length;
  }
  return inflateSync(Buffer.concat(parts));
}

test("the committed background is exactly what the generator draws", { timeout: 180_000 }, () => {
  const topology = JSON.parse(
    readFileSync(createRequire(import.meta.url).resolve("world-atlas/land-110m.json"), "utf8"),
  );
  const { width, height } = SHARE_CARD_BACKGROUND_SIZE;
  const drawn = shareCardBackground(landPoints(topology));
  expect(drawn).toHaveLength(width * height);
  const committed = readFileSync(new URL("../../asset/share-card-background/index.png", import.meta.url));
  expect(rows(committed).equals(rows(pngEncode(drawn, width, height)))).toBe(true);
});

test("is black where nothing is drawn, and lights the globe", () => {
  const { width } = SHARE_CARD_BACKGROUND_SIZE;
  const drawn = shareCardBackground(new Float32Array([37.08, -8.03]));
  const pixel = (x: number, y: number) => drawn[y * width + x]!;
  expect(pixel(300, 300)).toBe(0);
  // Almancil's ring, on the globe.
  expect(Math.max(...[...Array(40).keys()].map((step) => pixel(880 + step, 260)))).toBeGreaterThan(100);
});
