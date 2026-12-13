import { expect, test } from "vitest";
import { STATIC_FILE } from "@sharadox/sharadox-web-library/content/static-file";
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
