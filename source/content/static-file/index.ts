/**
 * Where the site's static files are served (owner's rule, 2026-12-13): every one under `/source/`, the site's own in
 * its `public/source/<area>/` folders and the brand's at their generated path, copied from
 * `@sharadox/sharadox-brand-web-library` by the site's `brand-asset-copy` step.
 *
 * @example
 * `${SITE.url}${STATIC_FILE.profilePicture}`; // the JSON-LD logo
 */
export const STATIC_FILE = {
  /** The brand's rounded icon, white on its black square, 1080 pixels: the profile picture and the JSON-LD logo. */
  profilePicture: "/source/icon/rounded/black/brand/add/background/square/black/background/index.png",
  /** The globe's land dots, made by `pnpm globe-points` in the site. */
  globeLandPoints: "/source/globe/land.bin",
} as const;

/**
 * The static files the package ships for every site of the family, by their `STATIC_FILE` name: each one's path in
 * the package's `distribution/`. A site copies them into `public/` at install, so they are served at their
 * `STATIC_FILE` address (`/source/globe/land.bin`).
 *
 * @example
 * // package.json, "prepare": "… && mkdir -p public/source/globe && cp node_modules/@sharadox/sharadox-web-library/distribution/asset/globe/land.bin public/source/globe/"
 * STATIC_FILE_SHIPPED.globeLandPoints; // "asset/globe/land.bin"
 */
export const STATIC_FILE_SHIPPED = {
  /** The globe's land dots (`STATIC_FILE.globeLandPoints`), a byte copy of sharadox.com's `pnpm globe-points` file. */
  globeLandPoints: "asset/globe/land.bin",
} as const;
