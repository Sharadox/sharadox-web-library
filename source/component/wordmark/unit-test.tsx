import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Wordmark } from "@sharadox/sharadox-web-library/component/wordmark";

afterEach(cleanup);

test("links home with the Sharadox logotype, named Sharadox once", () => {
  render(<Wordmark href="/pt" />);
  const link = screen.getByRole("link", { name: "Sharadox" });
  expect(link.getAttribute("href")).toBe("/pt");
  const logotype = link.querySelector("svg")!;
  expect(logotype.getAttribute("fill")).toBe("currentColor");
  expect(logotype.getAttribute("aria-hidden")).toBe("true");
  expect(link.textContent).toBe("");
});
