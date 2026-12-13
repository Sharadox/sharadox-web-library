import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Wordmark } from "@sharadox/sharadox-web-library/component/wordmark";

afterEach(cleanup);

test("links home with the Sharadox logotype in the brand color of the color style, named Sharadox once", () => {
  render(<Wordmark href="/pt" />);
  const link = screen.getByRole("link", { name: "Sharadox" });
  expect(link.getAttribute("href")).toBe("/pt");
  const drawings = link.querySelectorAll("svg");
  // The footer's: the full logotype only.
  expect(drawings).toHaveLength(1);
  const logotype = drawings[0]!;
  expect(logotype.getAttribute("class")).toBe("drawing logotype");
  expect(logotype.style.getPropertyValue("--sharadox-brand-color")).toBe("light-dark(#000000, #ffffff)");
  expect(logotype.getAttribute("aria-hidden")).toBe("true");
  expect(link.textContent).toBe("");
});

test("compact, it also has the icon alone, which the bar shows instead at the phone menu's width", () => {
  render(<Wordmark href="/en" compact />);
  const link = screen.getByRole("link", { name: "Sharadox" });
  expect(link.className).toBe("wordmark compact");
  const [logotype, icon] = link.querySelectorAll("svg");
  expect(logotype!.getAttribute("class")).toBe("drawing logotype");
  expect(icon!.getAttribute("class")).toBe("drawing icon");
  expect(icon!.getAttribute("viewBox")).toBe("0 0 32 32");
  expect(icon!.getAttribute("aria-hidden")).toBe("true");
  expect(icon!.style.getPropertyValue("--sharadox-brand-color")).toBe("light-dark(#000000, #ffffff)");
});
