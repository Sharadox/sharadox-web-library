import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { SiteCommunication } from "@sharadox/sharadox-web-library/component/site-communication";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

test("Sharadox's messages, unread at first; reading one is kept in this browser", () => {
  render(<SiteCommunication locale="en" />);
  const bell = screen.getByRole("button", { name: "Communications, 2 unread" });
  fireEvent.click(bell);
  const panel = screen.getByRole("dialog", { name: "Communications" });
  const first = within(panel).getAllByRole("listitem")[0]!;
  expect(
    within(first)
      .getByRole("link", { name: /A New Layout/ })
      .getAttribute("href"),
  ).toBe("/en");
  fireEvent.click(within(first).getByRole("button", { name: "Mark as Read" }));
  expect(screen.getByRole("button", { name: "Communications, 1 unread" })).toBeTruthy();
  expect(JSON.parse(localStorage.getItem("communication")!).read).toEqual(["new-layout-2026-12-30"]);
});

test("in Portuguese", () => {
  render(<SiteCommunication locale="pt" />);
  fireEvent.click(screen.getByRole("button", { name: "Comunicações, 2 por ler" }));
  expect(screen.getByRole("link", { name: /Um Novo Layout/ }).getAttribute("href")).toBe("/pt");
});
