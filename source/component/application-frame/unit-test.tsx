import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ApplicationFrame } from "@sharadox/sharadox-web-library/component/application-frame";

afterEach(cleanup);

test("dresses every application screen as Sharadox, with the notifications, marked with its product", () => {
  const { container } = render(
    <ApplicationFrame product="account" locale="pt">
      <p>Conta</p>
    </ApplicationFrame>,
  );
  const frame = container.querySelector("[data-product]")!;
  expect(frame.getAttribute("data-product")).toBe("account");
  expect(frame.textContent).toBe("Conta");
  expect((container.firstElementChild as HTMLElement).style.getPropertyValue("--interface-background")).toBe(
    "var(--background)",
  );
});

test("the main site's frame is the index product", () => {
  const { container } = render(
    <ApplicationFrame locale="en">
      <p>Home</p>
    </ApplicationFrame>,
  );
  expect(container.querySelector("[data-product]")!.getAttribute("data-product")).toBe("index");
});

test("its notifications are interface-web-library 0.7.1's, the build the account and product pieces use, so one provider serves them all", async () => {
  const { readFile } = await import("node:fs/promises");
  const { createRequire } = await import("node:module");
  const toast = createRequire(import.meta.url).resolve("@sharadox/interface-web-library/toast");
  const manifest = JSON.parse(await readFile(toast.replace(/distribution\/.*$/, "package.json"), "utf8")) as {
    version: string;
  };
  expect(manifest.version).toMatch(/^0\.7\.[1-9]/);
});
