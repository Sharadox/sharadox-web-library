import { expect, test } from "vitest";
import { LAYOUT_STORAGE, LAYOUT_STORAGE_KEY } from "@sharadox/sharadox-web-library/content/layout";

test("the cookie panel lists the announcements closed, kept in the browser's storage", () => {
  expect(LAYOUT_STORAGE_KEY.announcement).toBe("announcement-closed");
  expect(LAYOUT_STORAGE.find((each) => each.name === "announcement-closed")).toEqual({
    name: "announcement-closed",
    place: "local-storage",
    text: { en: "which announcements you closed", pt: "os anúncios que fechou" },
  });
});
