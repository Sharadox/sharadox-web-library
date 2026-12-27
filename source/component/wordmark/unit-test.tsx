import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Wordmark } from "@sharadox/sharadox-web-library/component/wordmark";

afterEach(cleanup);

// Owner's rule (2026-12-26): an owner's site shows the owner's logo, the same on phones; only a product (Sharadox
// Calendar, Sharadox Credentials) shows "[icon] / [product icon] Calendar", its owner part and its product part two links.

test("an owner's site: the Sharadox logotype, the same on phones, one link to Sharadox's home", () => {
  render(<Wordmark href="/pt" locale="pt" />);
  const link = screen.getByRole("link", { name: "Página Inicial da Sharadox" });
  expect(link.getAttribute("href")).toBe("/pt");
  const drawings = link.querySelectorAll("svg");
  // The logotype alone: no icon swapped in on phones.
  expect(drawings).toHaveLength(1);
  const logotype = drawings[0]!;
  expect(logotype.getAttribute("class")).toBe("drawing logotype");
  expect(logotype.style.getPropertyValue("--sharadox-brand-color")).toBe("light-dark(#000000, #ffffff)");
  expect(logotype.getAttribute("aria-hidden")).toBe("true");
  expect(link.textContent).toBe("");
});

test("a site that isn't a product (the account, a main section): the owner's plain logo, leading to sharadox.com's home", () => {
  render(<Wordmark href="/en" home="https://development.sharadox.com/en" product="account" />);
  const link = screen.getByRole("link", { name: "Sharadox Home" });
  expect(link.getAttribute("href")).toBe("https://development.sharadox.com/en");
  expect(link.querySelectorAll("svg")).toHaveLength(1);
  expect(link.querySelector(".logotype")).not.toBeNull();
  expect(screen.getAllByRole("link")).toHaveLength(1);
  render(<Wordmark href="/en" product="portfolio" />);
  expect(screen.getAllByRole("link", { name: "Sharadox Home" })[1]!.querySelector(".product")).toBeNull();
});

test("a product: the owner's icon to sharadox.com, the slash between, the product's icon and name to its own home", () => {
  render(<Wordmark href="/en" home="https://development.sharadox.com/en" product="calendar" />);
  const owner = screen.getByRole("link", { name: "Sharadox Home" });
  expect(owner.getAttribute("href")).toBe("https://development.sharadox.com/en");
  expect(owner.querySelectorAll("svg")).toHaveLength(1);
  expect(owner.querySelector(".icon")!.getAttribute("viewBox")).toBe("0 0 32 32");
  const product = screen.getByRole("link", { name: "Sharadox Calendar Home" });
  expect(product.getAttribute("href")).toBe("/en");
  expect(product.querySelector(".glyph")).not.toBeNull();
  expect(product.querySelector(".product")).not.toBeNull();
  // Side by side in one box: owner, separator (decoration, no link), product.
  const box = owner.parentElement!;
  expect(product.parentElement).toBe(box);
  expect(box.children).toHaveLength(3);
  const separator = box.children[1]!;
  expect(separator.tagName).not.toBe("A");
  expect(separator.querySelector(".separator svg")).not.toBeNull();
});

test("in Portuguese, a product's links are named in Portuguese; without sharadox.com's address the owner part leads home", () => {
  render(<Wordmark href="/pt" locale="pt" product="credentials" />);
  expect(screen.getByRole("link", { name: "Página Inicial da Sharadox" }).getAttribute("href")).toBe("/pt");
  expect(screen.getByRole("link", { name: "Página Inicial do Sharadox Credentials" }).getAttribute("href")).toBe("/pt");
});
