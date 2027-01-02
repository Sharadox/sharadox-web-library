import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { DocumentationExport } from "@sharadox/sharadox-web-library/component/documentation-export";

afterEach(cleanup);

const GREET = {
  name: "greet",
  kind: "function",
  import: "@example/greeting/greeting",
  signatures: ["greet(properties: GreetingOptions): string"],
  summary: "A greeting for `someone`.",
  examples: ['greet({ name: "Ada" });'],
  members: [],
  deprecated: null,
} as const;

const OPTIONS = {
  ...GREET,
  name: "GreetingOptions",
  kind: "interface",
  import: "@example/greeting/greeting/type",
  signatures: ["interface GreetingOptions"],
  summary: "",
  examples: [],
  members: [
    { name: "name", type: "string", optional: false, summary: "Who is greeted.", default: "" },
    { name: "loud", type: "boolean", optional: true, summary: "", default: "false" },
  ],
  deprecated: "Use `SpokenGreetingOptions`.",
} as const;

test("an export: its name and kind as a heading, its signature, its words and its examples, each copyable", () => {
  render(<DocumentationExport locale="en" item={GREET} level={2} />);
  const heading = screen.getByRole("heading", { level: 2, name: "greet" });
  const section = heading.closest("section")!;
  expect(within(section).getByText("Function")).toBeTruthy();
  const codes = [...section.querySelectorAll("pre")].map((block) => block.textContent);
  expect(codes).toEqual([
    'import { greet } from "@example/greeting/greeting";',
    "greet(properties: GreetingOptions): string",
    'greet({ name: "Ada" });',
  ]);
  expect(section.textContent).toContain("A greeting for someone.");
  expect(within(section).getAllByRole("button", { name: "Copy" })).toHaveLength(3);
  expect(within(section).queryByRole("table")).toBeNull();
});

test("an interface's members as a table, with what is optional and its default, and its deprecation; in Portuguese", () => {
  render(<DocumentationExport locale="pt" item={OPTIONS} level={3} />);
  const section = screen.getByRole("heading", { level: 3, name: "GreetingOptions" }).closest("section")!;
  expect(within(section).getByText("Interface")).toBeTruthy();
  expect(section.textContent).toContain("Obsoleto: Use SpokenGreetingOptions.");
  const rows = within(section)
    .getAllByRole("row")
    .map((row) => [...row.children].map((cell) => cell.textContent));
  expect(rows).toEqual([
    ["Nome", "Tipo", "Predefinição", "Descrição"],
    ["name", "string", "", "Who is greeted."],
    ["loud (Opcional)", "boolean", "false", ""],
  ]);
});
