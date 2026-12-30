import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SignInNotice } from "@sharadox/sharadox-web-library/component/sign-in-notice";
import { SIGN_IN_PATH } from "@sharadox/sharadox-web-library/content/sign-in";

afterEach(cleanup);

test("says the Sharadox Account is coming and leads back home", () => {
  render(<SignInNotice locale="en" />);
  expect(SIGN_IN_PATH).toBe("/sign-in");
  expect(screen.getByRole("heading", { level: 1, name: "Sign In" })).toBeTruthy();
  expect(screen.getByText(/The Sharadox Account is coming/)).toBeTruthy();
  expect(screen.getByRole("link", { name: "Back to Home" }).getAttribute("href")).toBe("/en");
});

test("in Portuguese", () => {
  render(<SignInNotice locale="pt" />);
  expect(screen.getByRole("heading", { level: 1, name: "Iniciar Sessão" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Voltar ao Início" }).getAttribute("href")).toBe("/pt");
});
