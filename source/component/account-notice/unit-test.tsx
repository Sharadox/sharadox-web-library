import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { AccountNotice } from "@sharadox/sharadox-web-library/component/account-notice";
import { ACCOUNT_PAGE } from "@sharadox/sharadox-web-library/content/account-page";

afterEach(cleanup);

test("the Account page, at /account: says the Sharadox Account is coming and leads back home", () => {
  render(<AccountNotice locale="en" />);
  expect(ACCOUNT_PAGE.path).toBe("/account");
  expect(screen.getByRole("heading", { level: 1, name: "Account" })).toBeTruthy();
  expect(screen.getByText(/The Sharadox Account is coming/)).toBeTruthy();
  expect(screen.getByRole("link", { name: "Back to Home" }).getAttribute("href")).toBe("/en");
});

test("in Portuguese", () => {
  render(<AccountNotice locale="pt" />);
  expect(screen.getByRole("heading", { level: 1, name: "Conta" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Voltar ao Início" }).getAttribute("href")).toBe("/pt");
});
