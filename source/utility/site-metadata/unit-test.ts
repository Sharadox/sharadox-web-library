import { expect, test, vi } from "vitest";
import { siteMetadata } from "@sharadox/sharadox-web-library/utility/site-metadata";
import { SITE } from "@sharadox/sharadox-web-library/content/site";

test("gives a page its title, description, addresses and share image", () => {
  const metadata = siteMetadata({
    locale: "en",
    path: "/privacy",
    title: "Privacy Policy",
    description: "How we use data.",
  });
  expect(metadata.title).toMatchObject({ default: "Privacy Policy" });
  expect(metadata.description).toBe("How we use data.");
  expect(String(metadata.alternates?.canonical)).toContain("/en/privacy");
  // The page's own card is its segment's opengraph-image file, which Next.js names: no images key to hide it.
  expect(metadata.openGraph).not.toHaveProperty("images");
  expect(metadata.twitter).not.toHaveProperty("images");
});

test("bases a preview's addresses on its branch's own domain, never a vercel.app one", () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  vi.stubEnv("VERCEL_GIT_COMMIT_REF", "development");
  const metadata = siteMetadata({ locale: "en", path: "/privacy", title: "Privacy Policy", description: "Data." });
  expect(String(metadata.metadataBase)).toBe(`${SITE.url.replace("://", "://development.")}/`);
  vi.unstubAllEnvs();
});

test("an application of Sharadox (the account site) gives its own address", () => {
  const metadata = siteMetadata({
    locale: "en",
    url: SITE.accountUrl,
    path: "/rules",
    title: "Rules",
    description: "The Rules.",
  });
  expect(String(metadata.metadataBase)).toBe("https://account.sharadox.com/");
  expect(String(metadata.alternates?.canonical)).toContain("/en/rules");
});
