import { expect, test } from "vitest";
import { sitePage, sitePages } from "@sharadox/sharadox-web-library/content/page";

test("lists every page of sharadox.com with its own title and description, in the page's language", () => {
  expect(sitePages("pt")).toEqual([
    { path: "" },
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
  ]);
});

test("finds one page by its address, or none", () => {
  expect(sitePage("en", "/privacy")).toMatchObject({ title: "Privacy Policy" });
  expect(sitePage("en", "/missing")).toBeUndefined();
});
