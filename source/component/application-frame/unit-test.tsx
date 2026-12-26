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
