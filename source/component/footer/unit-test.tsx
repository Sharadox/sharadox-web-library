import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: () => {}, refresh: () => {} }),
  usePathname: () => "/en",
}));
const { Footer } = await import("@sharadox/sharadox-web-library/component/footer");

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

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
  expect(screen.getByRole("link", { name: "Sharadox" }).getAttribute("href")).toBe(
    "https://development.sharadox.com/en",
  );
  expect(screen.getByRole("link", { name: "Sharadox Account" }).getAttribute("href")).toBe("/en");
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
  expect(screen.getByRole("link", { name: "Sharadox" }).getAttribute("href")).toBe("/pt");
  expect(screen.getByRole("link", { name: "Política de Privacidade" }).getAttribute("href")).toBe("/pt/privacy");
  expect(screen.getByRole("link", { name: "Conta" }).getAttribute("href")).toBe("https://account.sharadox.com/pt");
});

test("without an account, no Account link", () => {
  render(<Footer locale="en" />);
  expect(screen.queryByRole("link", { name: "Account" })).toBeNull();
});
