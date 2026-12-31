import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Cross } from "@sharadox/sharadox-web-library/component/cross";

afterEach(cleanup);

test("a mark never heard, saying its corner, so a frame can leave out the ones on a line already drawn", () => {
  const { container } = render(<Cross corner="top-left" className="mine" />);
  const cross = container.firstElementChild!;
  expect(cross.getAttribute("aria-hidden")).toBe("true");
  expect(cross.getAttribute("data-cross")).toBe("top-left");
  expect(cross.classList.contains("mine")).toBe(true);
});
