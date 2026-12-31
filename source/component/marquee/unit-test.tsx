import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { Marquee } from "@sharadox/sharadox-web-library/component/marquee";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("its frame runs edge to edge between the column's lines in the one layout (full bleed)", () => {
  const { container } = render(<Marquee />);
  expect((container.firstElementChild as HTMLElement).hasAttribute("data-full-bleed")).toBe(true);
});
