// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { ContentSection } from "@sharadox/sharadox-web-library/component/content-section";

afterEach(cleanup);

test("a section of the grid frame named by its heading, the sentence under it, then its content edge to edge", () => {
  installBrowserEnvironment();
  render(
    <ContentSection id="encrypted" eyebrow="Encrypted" title="Every Field" description="Not only the passwords.">
      <ul aria-label="Fields" />
    </ContentSection>,
  );
  const section = screen.getByRole("region", { name: "Every Field" });
  expect(section.id).toBe("encrypted");
  expect(within(section).getByRole("heading", { level: 2 }).textContent).toBe("Every Field");
  expect(within(section).getByText("Not only the passwords.")).toBeTruthy();
  expect(within(section).getByText("Encrypted")).toBeTruthy();
  expect(within(section).getByRole("list", { name: "Fields" })).toBeTruthy();
});
