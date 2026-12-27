// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ProductHero } from "@sharadox/sharadox-web-library/component/product-hero";

afterEach(cleanup);

const HERO = {
  eyebrow: "A Product",
  title: "Its Promise",
  description: "What it does, in a sentence.",
  primary: { label: "Open It", href: "https://account.example.com/en/authentication?return=x" },
  secondary: { label: "How It Works", href: "/en/how" },
  note: "Free for now.",
};

test("the page's one main heading, its sentence, and the two ways on: open the product, or read how it works", () => {
  render(<ProductHero {...HERO} visual={<svg data-testid="visual" />} />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Its Promise");
  expect(screen.getByText("What it does, in a sentence.")).toBeTruthy();
  expect(screen.getByText("A Product")).toBeTruthy();
  expect(screen.getByText("Free for now.")).toBeTruthy();
  const open = screen.getByRole("link", { name: "Open It" });
  expect(open.getAttribute("href")).toBe(HERO.primary.href);
  // A Sharadox site: the same tab, as every link between Sharadox's sites.
  expect(open.getAttribute("target")).toBeNull();
  expect(open.dataset.action).toBe("primary");
  expect(screen.getByRole("link", { name: "How It Works" }).getAttribute("href")).toBe("/en/how");
  expect(screen.getByTestId("visual").closest("[aria-hidden]")).toBeTruthy();
});

test("the second link, the note and the picture are optional", () => {
  const minimal = { eyebrow: "E", title: "T", description: "Sentence.", primary: { label: "Go", href: "/go" } };
  const pictured = render(<ProductHero {...minimal} visual={<svg />} />).container.querySelectorAll("[aria-hidden]");
  cleanup();
  const { container } = render(<ProductHero {...minimal} />);
  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(screen.queryByText("Free for now.")).toBeNull();
  expect(container.querySelectorAll("[aria-hidden]")).toHaveLength(pictured.length - 1);
});
