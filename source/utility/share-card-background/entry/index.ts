// share-card-background:build (after library-build, from the package's root): draws the share card's background and
// writes source/asset/share-card-background/index.png. It runs from the build, as dependencies (globe-web-library) ship
// no source.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { landPoints } from "@sharadox/globe-web-library/land-point-generator";
import { pngEncode } from "@sharadox/sharadox-web-library/utility/png-encode";
import {
  SHARE_CARD_BACKGROUND_SIZE,
  shareCardBackground,
} from "@sharadox/sharadox-web-library/utility/share-card-background";

const topology = JSON.parse(readFileSync(createRequire(import.meta.url).resolve("world-atlas/land-110m.json"), "utf8"));
const { width, height } = SHARE_CARD_BACKGROUND_SIZE;
const output = "source/asset/share-card-background/index.png";
writeFileSync(output, pngEncode(shareCardBackground(landPoints(topology)), width, height));
console.log(`The share card's background written to ${output}`);
