import { afterEach, expect, test, vi } from "vitest";

const given = new Headers();
vi.mock("next/headers", () => ({ headers: async () => given }));
const { readPath } = await import("@sharadox/sharadox-web-library/utility/path-read");

afterEach(() => given.delete("x-path"));

test("the page's path, as the proxy put it in the request; the home page where the proxy doesn't run", async () => {
  expect(await readPath()).toBe("/");
  given.set("x-path", "/pt/old-page");
  expect(await readPath()).toBe("/pt/old-page");
});
