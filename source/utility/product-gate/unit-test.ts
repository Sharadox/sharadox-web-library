// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

/** The Access the request's session or Bearer token names in a test, and the ways it may do. */
let access: { id: string; accountId: string } | null = null;
let ways = { read: { allowed: true }, write: { allowed: true } } as Record<
  "read" | "write",
  { allowed: boolean; reason?: string }
>;
const readCallerAccess = vi.fn(async () => ({ access, cookie: access !== null }));
const mayEach = vi.fn(async () => [ways.read, ways.write]);
vi.mock("@sharadox/account-web-library/access-caller-read", () => ({ readCallerAccess }));
vi.mock("@sharadox/account-web-library/authorization-check", () => ({ mayEach }));
const { isPublicProductPath, productCookieNames, productGate, productGateProxy } =
  await import("@sharadox/sharadox-web-library/utility/product-gate");

const database = vi.fn(async () => ({}) as never);
const gate = {
  product: "calendar" as const,
  database,
  applicationPath: (path: string) => /^\/[^/]+\/(?:calendar|settings)(?:\/.*)?$/.test(path),
  applicationHome: "/calendar",
  ownCheckPaths: ["/api/maintenance", "/api/test/"],
  environment: { VERCEL_ENV: "production" },
};
const ask = (path: string, headers: Record<string, string> = {}) =>
  productGate(new NextRequest(`https://calendar.sharadox.com${path}`, { headers }), gate);
const signedIn = () => (access = { id: "access", accountId: "account" });

beforeEach(() => {
  access = null;
  ways = { read: { allowed: true }, write: { allowed: true } };
  readCallerAccess.mockClear();
  mayEach.mockClear();
  database.mockClear();
});
afterEach(() => vi.unstubAllEnvs());

test("names the account site's cookies of the environment: production's apart from every other deployment's", () => {
  expect(productCookieNames({ VERCEL_ENV: "production" })).toEqual({
    access: "__Secure-access",
    current: "__Secure-access-current",
  });
  expect(productCookieNames({ VERCEL_ENV: "preview" }).access).toBe("__Secure-development-access");
  vi.stubEnv("VERCEL_ENV", "");
  expect(productCookieNames().current).toBe("__Secure-development-access-current");
});

test("only security.txt, robots.txt and the icons are public: nothing reads the database for them", async () => {
  for (const path of [
    "/.well-known/security.txt",
    "/robots.txt",
    "/favicon.ico",
    "/icon.svg",
    "/apple-icon.png",
    "/source/sharadox/icon/index.png",
    "/_next/static/chunk.js",
  ]) {
    expect(isPublicProductPath(path)).toBe(true);
    expect(await ask(path)).toEqual({ rewrite: null });
  }
  for (const path of ["/", "/en", "/en/privacy", "/llms.txt", "/openapi.json", "/sitemap.xml", "/manifest.webmanifest"])
    expect(isPublicProductPath(path)).toBe(false);
  expect(isPublicProductPath("/source")).toBe(false);
  expect(database).not.toHaveBeenCalled();
});

test("routes checking their own secret go on, whoever asks", async () => {
  expect(await ask("/api/maintenance")).toEqual({ rewrite: null });
  expect(await ask("/api/test/account/create")).toEqual({ rewrite: null });
  expect(isPublicProductPath("/api/maintenance/other")).toBe(false);
  // A prefix without its slash names one path only.
  expect(await ask("/api/maintenance-other")).toBeInstanceOf(Response);
  expect(database).toHaveBeenCalledTimes(1);
});

test("signed out, a page goes to the account site's sign-in (307), coming back to it with its query", async () => {
  const answer = (await ask("/en/privacy?x=1")) as Response;
  expect(answer.status).toBe(307);
  expect(answer.headers.get("location")).toBe(
    `https://account.sharadox.com/en/authentication?return=${encodeURIComponent("https://calendar.sharadox.com/en/privacy?x=1")}`,
  );
  // Without a language (the home, a file), in the default one; in the page's own otherwise.
  expect(((await ask("/llms.txt")) as Response).headers.get("location")).toBe(
    `https://account.sharadox.com/en/authentication?return=${encodeURIComponent("https://calendar.sharadox.com/llms.txt")}`,
  );
  expect(((await ask("/pt/opengraph-image")) as Response).headers.get("location")).toContain(
    "https://account.sharadox.com/pt/authentication?return=",
  );
  expect(((await ask("/")) as Response).headers.get("location")).toContain("/en/authentication?return=");
  expect(readCallerAccess).toHaveBeenLastCalledWith(expect.any(Request), {
    database: {},
    applicationIdentifier: "sharadox-calendar-web-application",
    parentApplicationIdentifier: "sharadox-web-application",
    cookieNames: { access: "__Secure-access", current: "__Secure-access-current" },
    now: undefined,
  });
});

test("signed out, the router's own reads get an empty answer: the page load that follows is redirected", async () => {
  const answer = (await ask("/en/calendar", { "sec-fetch-dest": "empty" })) as Response;
  expect(answer.status).toBe(204);
  expect(answer.headers.get("cache-control")).toBe("no-store");
  expect(((await ask("/en/calendar", { "sec-fetch-dest": "document" })) as Response).status).toBe(307);
});

test("signed out, an API answers 401 in JSON, never a redirect", async () => {
  const answer = (await ask("/api/folder/list")) as Response;
  expect(answer.status).toBe(401);
  expect(answer.headers.get("cache-control")).toBe("no-store");
  expect(await answer.json()).toEqual({ refused: "access" });
});

test("allowed in, everything opens as it is", async () => {
  signedIn();
  for (const path of ["/en", "/en/privacy", "/en/calendar/week", "/llms.txt", "/api/folder/list"])
    expect(await ask(path)).toEqual({ rewrite: null });
  expect(mayEach).toHaveBeenLastCalledWith(
    {},
    {
      access,
      applicationIdentifier: "sharadox-calendar-web-application",
      ways: [
        { actionIdentifier: "calendar", way: "read" },
        { actionIdentifier: "calendar", way: "write" },
      ],
      now: undefined,
    },
  );
});

test("not let in yet: the application's pages draw the Not Open Yet page, every other page is drawn as its home", async () => {
  signedIn();
  ways = { read: { allowed: false, reason: "closed" }, write: { allowed: false, reason: "closed" } };
  expect(await ask("/en/calendar/week")).toEqual({ rewrite: null });
  expect(await ask("/pt/privacy")).toEqual({ rewrite: "/pt/calendar" });
  expect(await ask("/en")).toEqual({ rewrite: "/en/calendar" });
  // A file and an API are refused (403), in JSON.
  for (const path of ["/llms.txt", "/en/opengraph-image", "/api/folder/list", "/sitemap.xml"]) {
    const answer = (await ask(path)) as Response;
    expect(answer.status).toBe(403);
    expect(await answer.json()).toEqual({ refused: "closed" });
  }
});

test("banned: the pages close as for a closed account, while files are refused and the API keeps its reads", async () => {
  signedIn();
  ways = { read: { allowed: true }, write: { allowed: false, reason: "prohibition" } };
  expect(await ask("/en/settings")).toEqual({ rewrite: null });
  expect(await ask("/en/security")).toEqual({ rewrite: "/en/calendar" });
  const file = (await ask("/openapi.json")) as Response;
  expect(file.status).toBe(403);
  expect(await file.json()).toEqual({ refused: "prohibition" });
  // The API's own routes answer each way (a Ban keeps reading and exporting).
  expect(await ask("/api/folder/list")).toEqual({ rewrite: null });
  // An Access that may not even read (a read-less agent) gets no file either.
  ways = { read: { allowed: false, reason: "authorization" }, write: { allowed: false, reason: "authorization" } };
  expect(((await ask("/llms.txt")) as Response).status).toBe(403);
  expect(await ask("/api/folder/list")).toEqual({ rewrite: null });
});

test("the proxy answers the gate's refusals, and gives every page that goes on its policy, drawn as the gate says", async () => {
  const proxy = (path: string) =>
    productGateProxy(new NextRequest(`https://calendar.sharadox.com${path}`), {
      gate,
      connect: ["https://api.pwnedpasswords.com"],
    });
  expect((await proxy("/en/privacy")).status).toBe(307);
  signedIn();
  const open = await proxy("/en/privacy");
  expect(open.headers.get("Content-Security-Policy")).toContain("https://api.pwnedpasswords.com");
  expect(open.headers.get("x-middleware-rewrite")).toBeNull();
  ways = { read: { allowed: false, reason: "closed" }, write: { allowed: false, reason: "closed" } };
  const closed = await proxy("/en/privacy");
  expect(closed.headers.get("x-middleware-rewrite")).toBe("https://calendar.sharadox.com/en/calendar");
  expect(closed.headers.get("Content-Security-Policy")).toContain("script-src 'self' 'nonce-");
  // The drawn page still knows the path it was asked as.
  expect(closed.headers.get("x-middleware-request-x-path")).toBe("/en/privacy");
});
