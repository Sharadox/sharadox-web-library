import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { STATIC_FILE, STATIC_FILE_SHIPPED } from "@sharadox/sharadox-web-library/content/static-file";
import { PORTFOLIO } from "@sharadox/sharadox-web-library/content/portfolio";

test("every static file the site serves sits in its /source/ folder, the brand's at their generated path", () => {
  expect(STATIC_FILE).toEqual({
    profilePicture: "/source/icon/rounded/black/brand/add/background/square/black/background/index.png",
    globeLandPoints: "/source/globe/land.bin",
  });
  const images = PORTFOLIO.projects.flatMap((project) => Object.values(project.screens).map((screen) => screen.src));
  expect(images.length).toBeGreaterThan(0);
  for (const src of images) expect(src).toMatch(/^\/source\/portfolio\/[a-z-]+\/[a-z-]+\.webp$/);
});

const root = `${process.cwd()}/`;

test("the globe's land dots ship in the package, for every site to serve at the same address", () => {
  expect(STATIC_FILE_SHIPPED).toEqual({ globeLandPoints: "asset/globe/land.bin" });
  const bytes = readFileSync(`${root}source/${STATIC_FILE_SHIPPED.globeLandPoints}`);
  // sharadox.com's file, made by its `pnpm globe-points`: a byte copy.
  expect(createHash("sha256").update(bytes).digest("hex")).toBe(
    "56f498a5b576c113ba7ed05f0595b290028fbef5fb6138bcfca6950402411ab5",
  );
  expect(STATIC_FILE.globeLandPoints).toBe(`/source/globe/land.bin`);
  // The build copies it beside the other assets (library-build copies no .bin file itself).
  const { scripts } = JSON.parse(readFileSync(`${root}package.json`, "utf8")) as { scripts: Record<string, string> };
  expect(scripts.build).toContain(`cp source/${STATIC_FILE_SHIPPED.globeLandPoints} distribution/asset/globe/`);
});
