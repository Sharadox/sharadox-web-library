import { expect, test } from "vitest";
import { DESIGN_SOURCE } from "@sharadox/sharadox-web-library/content/design-source";
import { sitePage, sitePages } from "@sharadox/sharadox-web-library/content/page";

test("lists every page of sharadox.com with its own title and description, in the page's language", () => {
  expect(sitePages("pt").filter((page) => !page.path.startsWith("/design"))).toEqual([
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
  const design = sitePages("en").filter((page) => page.path.startsWith("/design"));
  expect(design.slice(0, 5)).toEqual([
    {
      path: "/design",
      title: "Design",
      description: expect.stringContaining("Sharadox's design system"),
    },
    { path: "/design/color", title: "Colors", description: expect.stringContaining("palette") },
    { path: "/design/font", title: "Fonts", description: expect.stringContaining("Geist") },
    { path: "/design/icon", title: "Icons", description: expect.stringContaining("icon") },
    { path: "/design/brand", title: "Brand", description: expect.stringContaining("logotype") },
  ]);
  expect(design.slice(5).map((page) => page.path)).toEqual(
    Object.keys(DESIGN_SOURCE)
      .sort()
      .map((piece) => `/design/component/${piece}`),
  );
  expect(sitePage("pt", "/design/component/screen-panel")).toEqual({
    path: "/design/component/screen-panel",
    title: "Screen Panel",
    description: "O que abre sobre todo o ecrã do telemóvel debaixo do cabeçalho, na própria superfície do cabeçalho.",
  });
});

test("finds one page by its address, or none", () => {
  expect(sitePage("en", "/privacy")).toMatchObject({ title: "Privacy Policy" });
  expect(sitePage("en", "/missing")).toBeUndefined();
});
