import { readFileSync } from "node:fs";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SiteFooter } from "@sharadox/sharadox-web-library/component/site-footer";

afterEach(cleanup);

test("one way: only the logotype, the legally required details and the years; nothing the header already does", () => {
  render(<SiteFooter locale="en" />);
  expect(screen.getByRole("link", { name: "Sharadox Home" }).getAttribute("href")).toBe("/en");
  // Portugal's complaints book and the consumer dispute notice, required by law on the site.
  const legal = screen.getByRole("navigation", { name: "Legal" });
  expect(
    within(legal).getByRole("link", { name: "Livro de Reclamações (Complaints Book)" }).getAttribute("target"),
  ).toBe("_blank");
  expect(screen.getByText(/All rights reserved/).textContent).toMatch(/^© 2026/);
  // The license, the privacy policy and the cookie settings are the header's (Legal, Settings); the rest is gone.
  expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
    "/en",
    "https://www.livroreclamacoes.pt/",
    "https://www.consumoalgarve.pt/",
    "https://www.consumidor.gov.pt/",
  ]);
  expect(screen.queryByRole("link", { name: "License" })).toBeNull();
  expect(screen.queryByRole("link", { name: "Privacy Policy" })).toBeNull();
  expect(screen.queryByRole("button", { name: "Cookie Settings" })).toBeNull();
  expect(screen.queryByRole("link", { name: "contact@sharadox.com" })).toBeNull();
  expect(screen.queryByRole("navigation", { name: "Sharadox elsewhere" })).toBeNull();
  expect(screen.queryByRole("link", { name: "Review us on Google" })).toBeNull();
});

test("in Portuguese", () => {
  render(<SiteFooter locale="pt" />);
  const legal = screen.getByRole("navigation", { name: "Informação legal" });
  expect(within(legal).getByRole("link", { name: "Livro de Reclamações" })).toBeTruthy();
  expect(screen.getByText(/Todos os direitos reservados/)).toBeTruthy();
});

test("its sections keep their arrangement, 16 apart, as the header's are", () => {
  const sheet = readFileSync(`${process.cwd()}/source/component/site-footer/index.module.scss`, "utf8");
  expect(sheet).toMatch(/\.footer \{[^}]*gap: var\(--scale-16, 16px\);/);
  expect(sheet).toMatch(/\.row \{[^}]*gap: var\(--scale-16, 16px\);/);
});
