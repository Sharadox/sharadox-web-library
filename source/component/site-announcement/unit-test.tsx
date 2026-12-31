import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { SiteAnnouncement } from "@sharadox/sharadox-web-library/component/site-announcement";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

test("Sharadox's announcement over the header's row; closing it is remembered on this device", () => {
  render(<SiteAnnouncement locale="en" />);
  const bar = screen.getByRole("region", { name: "Announcement" });
  expect(within(bar).getByRole("link", { name: "See Our Work" }).getAttribute("href")).toBe("/en/portfolio");
  fireEvent.click(within(bar).getByRole("button", { name: "Close the Announcement" }));
  fireEvent.animationEnd(bar);
  expect(screen.queryByRole("region")).toBeNull();
  expect(JSON.parse(localStorage.getItem("announcement-closed")!)).toEqual(["announcement-sample-2026-12-31"]);
});

test("in Portuguese", () => {
  render(<SiteAnnouncement locale="pt" />);
  const bar = screen.getByRole("region", { name: "Anúncio" });
  expect(within(bar).getByRole("button", { name: "Fechar o Anúncio" })).toBeTruthy();
});
