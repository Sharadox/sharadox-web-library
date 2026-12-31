import { readFileSync } from "node:fs";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SiteFooter } from "@sharadox/sharadox-web-library/component/site-footer";

afterEach(cleanup);

test("the logotype, slogan and email, the profiles, the legal links, the dispute notice and the years", () => {
  render(<SiteFooter locale="en" />);
  expect(screen.getByRole("link", { name: "Sharadox Home" }).getAttribute("href")).toBe("/en");
  expect(screen.getByRole("link", { name: "contact@sharadox.com" }).getAttribute("href")).toBe(
    "mailto:contact@sharadox.com",
  );
  const social = screen.getByRole("navigation", { name: "Sharadox elsewhere" });
  expect(within(social).getByRole("link", { name: "Instagram" }).getAttribute("target")).toBe("_blank");
  const legal = screen.getByRole("navigation", { name: "Legal" });
  expect(within(legal).getByRole("link", { name: "License" }).getAttribute("href")).toBe("/en/license");
  expect(within(legal).getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe("/en/privacy");
  expect(within(legal).getByRole("button", { name: "Cookie Settings" })).toBeTruthy();
  expect(
    within(legal).getByRole("link", { name: "Livro de Reclamações (Complaints Book)" }).getAttribute("target"),
  ).toBe("_blank");
  expect(within(legal).getByRole("link", { name: "Review us on Google" }).getAttribute("target")).toBe("_blank");
  expect(screen.getByText(/All rights reserved/).textContent).toMatch(/^© 2026/);
});

test("in Portuguese", () => {
  render(<SiteFooter locale="pt" />);
  const legal = screen.getByRole("navigation", { name: "Informação legal" });
  expect(within(legal).getByRole("link", { name: "Licença" }).getAttribute("href")).toBe("/pt/license");
  expect(within(legal).getByRole("link", { name: "Livro de Reclamações" })).toBeTruthy();
});

test("its sections keep their arrangement, 16 apart, as the header's are", () => {
  const sheet = readFileSync(`${process.cwd()}/source/component/site-footer/index.module.scss`, "utf8");
  expect(sheet).toMatch(/\.footer \{[^}]*gap: var\(--scale-16, 16px\);/);
  expect(sheet).toMatch(/\.row \{[^}]*gap: var\(--scale-16, 16px\);/);
});
