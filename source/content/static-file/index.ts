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
