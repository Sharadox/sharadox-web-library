import { afterEach, expect, test, vi } from "vitest";

const given = new Headers();
vi.mock("next/headers", () => ({ headers: async () => given }));
const { readNonce } = await import("@sharadox/sharadox-web-library/utility/nonce-read");

afterEach(() => given.delete("x-nonce"));

test("the page's nonce, as the proxy put it in the request; none where the proxy doesn't run", async () => {
  expect(await readNonce()).toBeUndefined();
  given.set("x-nonce", "abc");
  expect(await readNonce()).toBe("abc");
});
