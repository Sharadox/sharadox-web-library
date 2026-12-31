import { expect, test } from "vitest";
import { siteAnnouncements } from "@sharadox/sharadox-web-library/content/announcement";

test("Sharadox's announcements in a language: for now one sample, leading to the portfolio", () => {
  const [sample, ...rest] = siteAnnouncements("en");
  expect(rest).toEqual([]);
  expect(sample!.id).toBe("announcement-sample-2026-12-31");
  expect(sample!.text).toBe("Announcements like this one bring news and warnings. Close it with the X.");
  expect(sample!.link).toEqual({ href: "/en/portfolio", label: "See Our Work" });
  const [portuguese] = siteAnnouncements("pt");
  expect(portuguese!.text).toBe("Anúncios como este trazem novidades e avisos. Feche-o com o X.");
  expect(portuguese!.link).toEqual({ href: "/pt/portfolio", label: "Ver o Nosso Trabalho" });
});
