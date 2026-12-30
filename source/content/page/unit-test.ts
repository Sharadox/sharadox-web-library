import { expect, test } from "vitest";
import { sitePage, sitePages } from "@sharadox/sharadox-web-library/content/page";

test("lists every page of sharadox.com with its own title and description, in the page's language", () => {
  expect(sitePages("pt")).toEqual([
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
      path: "/sign-in",
      title: "Iniciar Sessão",
      description: "A Conta Sharadox está a chegar: uma só sessão para tudo o que a Sharadox faz.",
    },
  ]);
});

test("finds one page by its address, or none", () => {
  expect(sitePage("en", "/privacy")).toMatchObject({ title: "Privacy Policy" });
  expect(sitePage("en", "/missing")).toBeUndefined();
});
