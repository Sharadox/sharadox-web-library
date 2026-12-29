// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

interface Seen {
  path?: string;
  mainSite?: string;
  product?: string;
  account?: unknown;
}
const navigation: Seen[] = [];
const footer: Seen[] = [];
vi.mock("@sharadox/sharadox-web-library/component/navigation", () => ({
  Navigation: (properties: Seen & { links?: unknown[] }) => {
    navigation.push(properties);
    return (
      <nav data-testid="navigation" data-links={properties.links?.length}>
        {properties.path ?? "home"}
      </nav>
    );
  },
}));
vi.mock("@sharadox/sharadox-web-library/component/footer", () => ({
  Footer: (properties: Seen & { credit?: boolean }) => {
    footer.push(properties);
    return (
      <footer data-testid="footer" data-credit={properties.credit}>
        {properties.path ?? "home"}
      </footer>
    );
  },
}));
vi.mock("@sharadox/sharadox-web-library/component/consent", () => ({
  Consent: ({ locale, storage, domain }: { locale: string; storage?: { name: string }[]; domain?: string }) => (
    <i data-testid="consent" data-storage={storage?.map((entry) => entry.name).join()} data-domain={domain}>
      {locale}
    </i>
  ),
}));
vi.mock("@sharadox/animation-web-library/offscreen-loops", () => ({
  OffscreenLoops: () => <i data-testid="offscreen-loops" />,
}));
const { PageFrame } = await import("@sharadox/sharadox-web-library/component/page-frame");

afterEach(cleanup);

test("puts the page between the navigation and the footer, with every slot in its place", () => {
  const { container, getByTestId } = render(
    <PageFrame
      locale="en"
      path="/privacy"
      before={<i data-testid="before" />}
      aside={<i data-testid="aside" />}
      after={<i data-testid="after" />}
    >
      <p>Page</p>
    </PageFrame>,
  );
  const order = [...container.children].map(
    (element) => element.getAttribute("data-testid") ?? element.tagName.toLowerCase(),
  );
  // Sharadox's sites keep the system cursor (owner, 2026-12-26): no custom cursor in the frame.
  expect(order).toEqual(["before", "navigation", "aside", "main", "offscreen-loops", "footer", "after", "consent"]);
  expect(container.querySelector("main")!.textContent).toBe("Page");
  expect(getByTestId("navigation").textContent).toBe("/privacy");
  expect(getByTestId("footer").textContent).toBe("/privacy");
});

test("leads the home page's navigation and footer home, and leaves out empty slots", () => {
  const { container, getByTestId } = render(
    <PageFrame locale="pt">
      <p>Início</p>
    </PageFrame>,
  );
  // The navigation, the page, the animation rest, the footer and the cookie panel: no cursor, no empty slots.
  expect(container.children).toHaveLength(5);
  expect(getByTestId("navigation").textContent).toBe("home");
});

test("reads the account from the account site on the same branch by default, its Account Settings in the footer", () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  vi.stubEnv("VERCEL_GIT_COMMIT_REF", "development");
  navigation.length = 0;
  footer.length = 0;
  render(
    <PageFrame locale="pt">
      <p>Início</p>
    </PageFrame>,
  );
  const account = navigation[0]!.account as { href: string; signedOut: unknown; signedIn: unknown };
  expect(account.href).toBe("https://development.account.sharadox.com/pt");
  expect(footer[0]!.account).toBe("https://development.account.sharadox.com/pt");
  vi.unstubAllEnvs();
});

test("a product's own site passes its account, sharadox.com's address and its lockup to the bar and the footer", () => {
  navigation.length = 0;
  footer.length = 0;
  const account = { href: "/en", signedOut: <i />, signedIn: <i /> };
  render(
    <PageFrame locale="en" path="/rules" mainSite="https://sharadox.com" product="account" account={account}>
      <p>Rules</p>
    </PageFrame>,
  );
  expect(navigation[0]).toMatchObject({
    path: "/rules",
    mainSite: "https://sharadox.com",
    product: "account",
    account,
  });
  expect(footer[0]).toMatchObject({
    path: "/rules",
    mainSite: "https://sharadox.com",
    product: "account",
    account: "/en",
  });
});

test("passes a site of the family's own navigation and footer settings on, without Sharadox's account", () => {
  navigation.length = 0;
  footer.length = 0;
  const { getByTestId } = render(
    <PageFrame locale="en" navigation={{ links: [] }} footer={{ credit: true }}>
      <p>Page</p>
    </PageFrame>,
  );
  expect(getByTestId("navigation").getAttribute("data-links")).toBe("0");
  expect(getByTestId("footer").getAttribute("data-credit")).toBe("true");
  // Its own domain signs in apart: no account unless it passes one.
  expect(navigation[0]!.account).toBeUndefined();
  expect(footer[0]!.account).toBeUndefined();
});

test("a product's own browser storage reaches the cookie panel", () => {
  const { getByTestId } = render(
    <PageFrame
      locale="en"
      storage={[
        { name: "credentials-lock-setting", place: "local-storage", text: { en: "Settings.", pt: "Definições." } },
      ]}
    >
      <p>Page</p>
    </PageFrame>,
  );
  expect(getByTestId("consent").getAttribute("data-storage")).toBe("credentials-lock-setting");
});

test("a site of the family names its own domain in the cookie panel", () => {
  const { getByTestId } = render(
    <PageFrame locale="en" domain="micaelpires.com">
      <p>Page</p>
    </PageFrame>,
  );
  expect(getByTestId("consent").getAttribute("data-domain")).toBe("micaelpires.com");
});
