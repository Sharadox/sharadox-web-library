import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import ts from "typescript";
import { expect, test } from "vitest";

// What runs in the browser never reaches the database: no module a client component imports (a "use client" module
// of this library, every module it imports here, and every module of another @sharadox package it reaches, as the
// browser gets it from that package's distribution) may import kysely, the database library or a driver.
// Type-only imports are erased, so they don't count.

const SOURCE = resolve("source");
const OWN = "@sharadox/sharadox-web-library/";
const SERVER = /^(kysely|@sharadox\/database-web-library|pg|@neondatabase\/|@electric-sql\/)/;
const ENDINGS = [".ts", ".tsx", ".js", "/index.ts", "/index.tsx", "/index.js"];

/** The modules a file imports at run time (type-only imports and exports left out). */
function runtimeImports(path: string): string[] {
  const file = ts.createSourceFile(path, readFileSync(path, "utf8"), ts.ScriptTarget.Latest, true);
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const clause = node.importClause;
      const bindings = clause?.namedBindings;
      const typeOnly =
        clause?.isTypeOnly ||
        (clause &&
          !clause.name &&
          bindings &&
          ts.isNamedImports(bindings) &&
          bindings.elements.length > 0 &&
          bindings.elements.every((element) => element.isTypeOnly));
      if (!typeOnly) found.push(node.moduleSpecifier.text);
    } else if (ts.isExportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      if (!node.isTypeOnly) found.push(node.moduleSpecifier.text);
    } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      const [argument] = node.arguments;
      if (argument && ts.isStringLiteral(argument)) found.push(argument.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return found;
}

/** A specifier as its file: this library's source, another @sharadox package's distribution, or null otherwise. */
function fileOf(specifier: string, from: string): string | null {
  const other = /^(@sharadox\/[^/]+)\/(.+)$/.exec(specifier);
  const base = specifier.startsWith(OWN)
    ? join(SOURCE, specifier.slice(OWN.length))
    : specifier.startsWith(".")
      ? resolve(dirname(from), specifier)
      : other
        ? resolve("node_modules", other[1]!, "distribution", other[2]!)
        : null;
  if (!base) return null;
  return (
    [base, ...ENDINGS.map((ending) => base + ending)].find((path) => /\.[jt]sx?$/.test(path) && existsSync(path)) ??
    null
  );
}

/** Every server-only import a client module reaches, each with the chain of modules leading to it. */
function serverImportsOf(entry: string): string[] {
  const parent = new Map<string, string | null>([[entry, null]]);
  const queue = [entry];
  const found: string[] = [];
  const chain = (path: string) => {
    const steps: string[] = [];
    for (let at: string | null | undefined = path; at; at = parent.get(at)) steps.unshift(relative(resolve("."), at));
    return steps.join(" → ");
  };
  while (queue.length > 0) {
    const at = queue.shift()!;
    for (const specifier of runtimeImports(at)) {
      if (SERVER.test(specifier)) found.push(`${specifier} via ${chain(at)}`);
      const next = fileOf(specifier, at);
      if (next && !parent.has(next)) {
        parent.set(next, at);
        queue.push(next);
      }
    }
  }
  return found;
}
const isClient = (path: string) => /^\s*["']use client["']/.test(readFileSync(path, "utf8"));
const sourceFiles = readdirSync(SOURCE, { recursive: true, encoding: "utf8" })
  .filter((name) => /(^|\/)index\.tsx?$/.test(name))
  .map((name) => join(SOURCE, name));

/** Where the browser's code starts: this library's client modules, and the client modules of other packages it uses. */
const clientModules = [
  ...new Set([
    ...sourceFiles.filter(isClient),
    ...sourceFiles
      .flatMap((path) => runtimeImports(path).map((specifier) => fileOf(specifier, path)))
      .filter((path): path is string => path !== null && path.includes("node_modules") && isClient(path)),
  ]),
];

test("there are client modules to check, the account's pieces in the bar among them", () => {
  expect(clientModules.map((path) => relative(resolve("."), path))).toContain(
    "node_modules/@sharadox/account-web-library/distribution/remote-account/index.js",
  );
});

test("the check follows other @sharadox packages and finds what they import from the database", () => {
  const setUp = fileOf("@sharadox/account-web-library/account-application", join(SOURCE, "index.ts"))!;
  expect(serverImportsOf(setUp).some((line) => SERVER.test(line))).toBe(true);
});

test.each(clientModules.map((path) => [relative(resolve("."), path), path]))(
  "%s reaches neither kysely nor the database library",
  (_name, path) => {
    expect(serverImportsOf(path)).toEqual([]);
  },
);
