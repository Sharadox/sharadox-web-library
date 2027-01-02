import { expect, test } from "vitest";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import { DOCUMENTATION_INDEX } from "@sharadox/sharadox-web-library/content/documentation-index";
import { sitePage, sitePages } from "@sharadox/sharadox-web-library/content/page";

test("lists every page of sharadox.com with its own title and description, in the page's language", () => {
  expect(sitePages("pt").filter((page) => !page.path.startsWith("/documentation"))).toEqual([
    { path: "" },
    {
      path: "/portfolio",
      title: "Portefólio",
      description: "Cada projeto, com o que fizemos para ele, e o próprio trabalho para explorar.",
    },
    {
      path: "/portfolio/luis-pires-decor-website-and-rebranding",
      title: "Luis Pires Decor Website & Rebranding",
      description: expect.stringContaining(" "),
    },
    {
      path: "/license",
      title: "Licença",
      description: "A Licença Sharadox de Código Verificável: o código-fonte do site é público para ler e verificar.",
    },
    {
      path: "/privacy",
      title: "Política de Privacidade",
      description: "O que o sharadox.com recolhe, porquê, quem o trata, e os seus direitos.",
    },
    {
      path: "/account",
      title: "Conta",
      description: "A Conta Sharadox está a chegar: uma só sessão para tudo o que a Sharadox faz.",
    },
  ]);
});

test("the design system's pages: its overview, the foundations and a page for every piece, each titled and described", () => {
  const design = sitePages("en").filter((page) => page.path.startsWith("/documentation/design"));
  expect(design.slice(0, 6)).toEqual([
    {
      path: "/documentation/design",
      title: "Design",
      description: expect.stringContaining("Sharadox's design system"),
    },
    { path: "/documentation/design/guide", title: "Guide", description: expect.stringContaining("design system") },
    { path: "/documentation/design/color", title: "Colors", description: expect.stringContaining("palette") },
    { path: "/documentation/design/font", title: "Fonts", description: expect.stringContaining("Geist") },
    { path: "/documentation/design/icon", title: "Icons", description: expect.stringContaining("icon") },
    { path: "/documentation/design/brand", title: "Brand", description: expect.stringContaining("logotype") },
  ]);
  expect(design.slice(6, 6 + Object.keys(DESIGN_SOURCE).length).map((page) => page.path)).toEqual(
    Object.keys(DESIGN_SOURCE)
      .sort()
      .map((piece) => `/documentation/design/component/${piece}`),
  );
  // The design system's other modules each have a page of their reference.
  expect(sitePage("en", "/documentation/design/accordion")).toEqual({
    path: "/documentation/design/accordion",
    title: "@sharadox/sharadox-design-web-library/accordion",
    description: expect.stringMatching(/^An accordion: titles that open and close their content/),
  });
  expect(sitePage("en", "/documentation/design/box-axis")).toBeUndefined();
  expect(sitePage("pt", "/documentation/design/component/screen-panel")).toEqual({
    path: "/documentation/design/component/screen-panel",
    title: "Screen Panel",
    description: "O que abre sobre todo o ecrã do telemóvel debaixo do cabeçalho, na própria superfície do cabeçalho.",
  });
});

test("the documentation's pages: its overview, then each library's page and a page for each of its modules", () => {
  expect(sitePage("pt", "/documentation")).toEqual({
    path: "/documentation",
    title: "Documentação",
    description: expect.stringContaining("Cada biblioteca aberta"),
  });
  expect(sitePage("en", "/documentation/icon-web-library")).toEqual({
    path: "/documentation/icon-web-library",
    title: "@sharadox/icon-web-library",
    description: DOCUMENTATION_INDEX["icon-web-library"].description,
  });
  expect(sitePage("en", "/documentation/icon-web-library/icon")).toEqual({
    path: "/documentation/icon-web-library/icon",
    title: "@sharadox/icon-web-library/icon",
    description: expect.stringMatching(/^A line icon/),
  });
  // A module without words of its own is described by what it is.
  const paths = sitePages("en").map((page) => page.path);
  expect(paths).toContain("/documentation/sharadox-web-library/component/logo");
  expect(new Set(paths).size).toBe(paths.length);
});

test("finds one page by its address, or none", () => {
  expect(sitePage("en", "/privacy")).toMatchObject({ title: "Privacy Policy" });
  expect(sitePage("en", "/missing")).toBeUndefined();
});
