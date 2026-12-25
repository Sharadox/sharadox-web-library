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
  expect(link.className).toBe("wordmark");
  expect(link.firstElementChild!.className).toBe("logo compact");
  const [logotype, icon] = link.querySelectorAll("svg");
  expect(logotype!.getAttribute("class")).toBe("drawing logotype");
  expect(icon!.getAttribute("class")).toBe("drawing icon");
  expect(icon!.getAttribute("viewBox")).toBe("0 0 32 32");
  expect(icon!.getAttribute("aria-hidden")).toBe("true");
  expect(icon!.style.getPropertyValue("--sharadox-brand-color")).toBe("light-dark(#000000, #ffffff)");
});

test("in a product or main section, its lockup links home, named after it", () => {
  render(<Wordmark href="/en" compact product="portfolio" />);
  const link = screen.getByRole("link", { name: "Sharadox Portfolio" });
  expect(link.getAttribute("href")).toBe("/en");
  expect(link.querySelector(".lockup .product")).not.toBeNull();
  expect(link.querySelector(".logotype")).toBeNull();
});

test("on a product's own site, its lockup is two links: the icon and Sharadox home, the product's name its home", () => {
  render(<Wordmark href="/pt" home="https://development.sharadox.com/pt" compact product="account" />);
  const brand = screen.getByRole("link", { name: "Sharadox" });
  expect(brand.getAttribute("href")).toBe("https://development.sharadox.com/pt");
  expect(brand.querySelector(".logotype")).not.toBeNull();
  // Where the bar has no room, the icon alone stands for the logotype ("[icon] / Account").
  expect(brand.querySelector(".icon")!.getAttribute("viewBox")).toBe("0 0 32 32");
  const product = screen.getByRole("link", { name: "Sharadox Account" });
  expect(product.getAttribute("href")).toBe("/pt");
  expect(product.querySelector(".separator svg")).not.toBeNull();
  expect(product.querySelector(".product")!.getAttribute("aria-hidden")).toBe("true");
  expect(brand.parentElement).toBe(product.parentElement);
  expect(brand.parentElement!.className).toBe("lockup compact");
});

test("the footer's two links keep the full logotype", () => {
  render(<Wordmark href="/en" home="https://sharadox.com/en" product="account" />);
  expect(screen.getByRole("link", { name: "Sharadox" }).querySelector(".icon")).toBeNull();
  expect(screen.getByRole("link", { name: "Sharadox" }).parentElement!.className).toBe("lockup");
});
