import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DesignPage } from "@sharadox/sharadox-web-library/component/design-page";
import { DesignPart } from "@sharadox/sharadox-web-library/component/design-part";

afterEach(cleanup);

test("every /design page is one: its title and what it is, then its parts, each titled", () => {
  render(
    <DesignPage title="Colors" description="The palette.">
      <DesignPart title="Swatches">
        <p>Red</p>
      </DesignPart>
    </DesignPage>,
  );
  const page = screen.getByRole("article");
  expect(page.firstElementChild).toBe(screen.getByRole("heading", { level: 1, name: "Colors" }));
  expect(screen.getByText("The palette.").tagName).toBe("P");
  const part = screen.getByRole("heading", { level: 2, name: "Swatches" }).closest("section")!;
  expect(part.textContent).toBe("SwatchesRed");
});
