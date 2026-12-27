// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { PageHeading } from "@sharadox/sharadox-web-library/component/page-heading";

afterEach(cleanup);

test("a page's eyebrow, its one main heading and the sentence saying what it is for", () => {
  render(<PageHeading eyebrow="Security" title="How It Protects You" description="The keys, in plain words." />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("How It Protects You");
  expect(screen.getByText("Security")).toBeTruthy();
  expect(screen.getByText("The keys, in plain words.")).toBeTruthy();
});
