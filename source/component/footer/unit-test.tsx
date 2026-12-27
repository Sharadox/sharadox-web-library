import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { CORNER_STYLES } from "@sharadox/sharadox-web-library/content/style";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: () => {}, refresh: () => {} }),
  usePathname: () => "/en",
}));
const { Footer } = await import("@sharadox/sharadox-web-library/component/footer");

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const BRAND = {
  name: "Micael Pires",
  logo: <a href="/en">Micael Pires</a>,
  email: "contact@micaelpires.com",
  founded: 2024,
  social: [{ icon: "instagram", name: "Instagram", url: "https://instagram.com/example" }],
  socialLabel: { en: "Micael Pires elsewhere", pt: "Micael Pires noutros lugares" },
} as const;

test("Sharadox's footer by default: its columns, its license page, and no credit line", () => {
  render(<Footer locale="en" />);
  expect(screen.getByRole("navigation", { name: "Services" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "License" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: /Website by/ })).toBeNull();
  expect(screen.getByText(/Sharadox · All rights reserved\./)).toBeTruthy();
});

test("a site of the family gives its own brand, leaves the sections out, and credits Sharadox", () => {
  const { container } = render(
    <Footer locale="en" path="/privacy" brand={BRAND} sections={false} license={false} credit styles={CORNER_STYLES} />,
  );
  expect(screen.getByRole("link", { name: "Micael Pires" })).toBeTruthy();
  // The only Sharadox link is the credit, not a logo leading home.
  expect(screen.getAllByRole("link", { name: /Sharadox/ }).map((link) => link.getAttribute("href"))).toEqual([
    "https://sharadox.com",
  ]);
  expect(screen.queryByRole("navigation", { name: "Services" })).toBeNull();
  expect(screen.queryByRole("navigation", { name: "Studio" })).toBeNull();
  expect(screen.queryByRole("link", { name: /Start a Project/ })).toBeNull();
  expect(screen.queryByRole("link", { name: "License" })).toBeNull();
  expect(screen.queryByRole("link", { name: /Review us/ })).toBeNull();
  expect(screen.getByRole("link", { name: "contact@micaelpires.com" }).getAttribute("href")).toBe(
    "mailto:contact@micaelpires.com",
  );
  expect(container.textContent).toMatch(/© 2024–\d{4} Micael Pires · All rights reserved\./);
  const social = within(screen.getByRole("navigation", { name: "Micael Pires elsewhere" })).getAllByRole("link");
  expect(social.map((link) => link.getAttribute("href"))).toEqual(["https://instagram.com/example"]);
  expect(screen.getByRole("radiogroup", { name: "Corners" })).toBeTruthy();
  const credit = container.querySelector('a[href="https://sharadox.com"]')!;
  expect(credit.getAttribute("target")).toBe("_blank");
  expect(credit.closest("p")!.textContent).toContain("Website by");
  // The legal links stay: privacy, cookie preferences, the complaints book.
  expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("link", { name: /^Livro de Reclamações/ })).toBeTruthy();
});

test("in Portuguese, without a slogan, social profiles or a review form", () => {
  const { container } = render(<Footer locale="pt" brand={{ ...BRAND, social: undefined }} sections={false} credit />);
  expect(container.querySelector("p")!.textContent).not.toMatch(/Tecnologias/);
  expect(screen.queryByRole("navigation", { name: "Micael Pires noutros lugares" })).toBeNull();
  expect(container.querySelector('a[href="https://sharadox.com"]')!.closest("p")!.textContent).toContain("Website por");
});

test("the dispute notice's links are underlined, so color is never the only sign of a link (WCAG 1.4.1)", async () => {
  const { readFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const sheet = await readFile(join(import.meta.dirname, "index.module.scss"), "utf8");
  const links = sheet.match(/\.disputes \{[\s\S]*?\n {2}a \{([\s\S]*?)\n {2}\}/)![1];
  expect(links).toMatch(/text-decoration-line: underline;/);
});

test("on a product's own site, leads sharadox.com's links there on the same branch, its languages here", () => {
  render(
    <Footer
      locale="en"
      path="/rules"
      mainSite="https://development.sharadox.com"
      product="account"
      account="https://development.account.sharadox.com/en"
    />,
  );
  expect(screen.getByRole("link", { name: "Sharadox Home" }).getAttribute("href")).toBe(
    "https://development.sharadox.com/en",
  );
  expect(screen.queryByRole("link", { name: "Sharadox Account Home" })).toBeNull();
  expect(screen.getByRole("link", { name: "About" }).getAttribute("href")).toBe(
    "https://development.sharadox.com/en#about",
  );
  expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe(
    "https://development.sharadox.com/en/privacy",
  );
  expect(screen.getByRole("link", { name: "Português" }).getAttribute("href")).toBe("/pt/rules");
  expect(screen.getByRole("link", { name: "Account" }).getAttribute("href")).toBe(
    "https://development.account.sharadox.com/en",
  );
});

test("on sharadox.com, every link stays on the site and the Account link leads to Account Settings", () => {
  render(<Footer locale="pt" path="/privacy" account="https://account.sharadox.com/pt" />);
  expect(screen.getByRole("link", { name: "Página Inicial da Sharadox" }).getAttribute("href")).toBe("/pt");
  expect(screen.getByRole("link", { name: "Política de Privacidade" }).getAttribute("href")).toBe("/pt/privacy");
  expect(screen.getByRole("link", { name: "Conta" }).getAttribute("href")).toBe("https://account.sharadox.com/pt");
});

test("without an account, no Account link", () => {
  render(<Footer locale="en" />);
  expect(screen.queryByRole("link", { name: "Account" })).toBeNull();
});

test("a site with its own privacy policy and license leads there; sharadox.com's by default", () => {
  render(
    <Footer
      locale="pt"
      path="/privacy"
      mainSite="https://development.sharadox.com"
      privacyAddress="/pt/privacy"
      licenseAddress="https://example.com/license"
    />,
  );
  const privacy = screen.getByRole("link", { name: "Política de Privacidade" });
  expect(privacy.getAttribute("href")).toBe("/pt/privacy");
  expect(privacy.getAttribute("aria-current")).toBe("page");
  const license = screen.getByRole("link", { name: "Licença" });
  expect(license.getAttribute("href")).toBe("https://example.com/license");
  expect(license.getAttribute("aria-current")).toBeNull();
  cleanup();
  render(<Footer locale="pt" mainSite="https://development.sharadox.com" />);
  expect(screen.getByRole("link", { name: "Política de Privacidade" }).getAttribute("href")).toBe(
    "https://development.sharadox.com/pt/privacy",
  );
  expect(screen.getByRole("link", { name: "Licença" }).getAttribute("href")).toBe(
    "https://development.sharadox.com/pt/license",
  );
});
