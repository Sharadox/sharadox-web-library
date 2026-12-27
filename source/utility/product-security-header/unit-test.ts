import { expect, test } from "vitest";
import {
  PRODUCT_ALLOWED_FEATURES,
  productAccountOrigin,
  productContentSecurityPolicy,
  productSecurityHeaders,
} from "@sharadox/sharadox-web-library/utility/product-security-header";

const PRODUCTION = { VERCEL_ENV: "production", VERCEL_GIT_COMMIT_REF: "index" };
const DEVELOPMENT = { VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "development" };

test("the account site of the request's own branch, for any product", () => {
  expect(productAccountOrigin("credentials.sharadox.com", {})).toBe("https://account.sharadox.com");
  expect(productAccountOrigin("development.credentials.sharadox.com", DEVELOPMENT)).toBe(
    "https://development.account.sharadox.com",
  );
  expect(productAccountOrigin("shared-shell.development.calendar.sharadox.com", DEVELOPMENT)).toBe(
    "https://shared-shell.development.account.sharadox.com",
  );
  expect(productAccountOrigin("DEVELOPMENT.Calendar.sharadox.com:443", DEVELOPMENT)).toBe(
    "https://development.account.sharadox.com",
  );
});

test("production never allows a preview's account site, whatever the request says", () => {
  for (const host of [
    "development.credentials.sharadox.com",
    "feature.development.calendar.sharadox.com",
    "credentials-abc.vercel.app",
  ])
    expect(productAccountOrigin(host, PRODUCTION), host).toBe("https://account.sharadox.com");
});

test("another address (local, Vercel's own) takes the deployment's branch; outside Vercel, production's", () => {
  expect(productAccountOrigin("localhost", {})).toBe("https://account.sharadox.com");
  expect(productAccountOrigin("sharadox-credentials-abc.vercel.app", DEVELOPMENT)).toBe(
    "https://development.account.sharadox.com",
  );
  // Not a product's own address: a look-alike domain, a deeper branch, a site that isn't a product.
  for (const host of [
    "credentials.sharadox.com.example.com",
    "a.b.development.credentials.sharadox.com",
    "sharadox.com",
    "development.sharadox.com",
  ])
    expect(productAccountOrigin(host, {}), host).toBe("https://account.sharadox.com");
  // sharadox.com's own development preview is no product called "development".
  expect(productAccountOrigin("development.sharadox.com", DEVELOPMENT)).toBe(
    "https://development.account.sharadox.com",
  );
});

test("reads the deployment's own variables by default", () => {
  expect(productAccountOrigin("localhost")).toBe(productAccountOrigin("localhost", process.env));
});

test("the product's policy lets the page read the session from, show Avatars from and send forms to that account site", () => {
  const policy = productContentSecurityPolicy({
    nonce: "abc",
    host: "development.credentials.sharadox.com",
    environment: DEVELOPMENT,
  });
  expect(policy).toContain("script-src 'self' 'nonce-abc' 'strict-dynamic' https://vercel.live;");
  expect(policy).toContain("connect-src 'self' https://development.account.sharadox.com https://vercel.live");
  expect(policy).toContain("img-src 'self' data: blob: https://development.account.sharadox.com https://vercel.live");
  expect(policy).toContain("form-action 'self' https://development.account.sharadox.com;");
  expect(policy).not.toContain("https://account.sharadox.com");
  expect(policy).toContain("upgrade-insecure-requests");
  expect(policy).not.toContain("unsafe-eval");
});

test("on the local development server, React's debugging may evaluate code", () => {
  const policy = productContentSecurityPolicy({ nonce: "abc", host: "localhost", environment: {}, development: true });
  expect(policy).toContain("'unsafe-eval'");
  expect(policy).not.toContain("upgrade-insecure-requests");
  expect(productContentSecurityPolicy({ nonce: "abc", host: "localhost" })).toBe(
    productContentSecurityPolicy({ nonce: "abc", host: "localhost", environment: process.env, development: false }),
  );
});

test("a product's headers deny every powerful feature but passkeys and copying, unless it allows others", () => {
  expect(PRODUCT_ALLOWED_FEATURES).toEqual([
    "publickey-credentials-get",
    "publickey-credentials-create",
    "clipboard-write",
  ]);
  const permissions = (headers: { key: string; value: string }[]) =>
    headers.find(({ key }) => key === "Permissions-Policy")!.value.split(", ");
  const policy = permissions(productSecurityHeaders());
  for (const feature of PRODUCT_ALLOWED_FEATURES) expect(policy).toContain(`${feature}=(self)`);
  expect(policy).toContain("camera=()");
  expect(productSecurityHeaders().map(({ key }) => key)).toEqual([
    "Referrer-Policy",
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Cross-Origin-Opener-Policy",
    "Permissions-Policy",
  ]);
  expect(permissions(productSecurityHeaders({ allowed: ["camera"] }))).toContain("camera=(self)");
  expect(permissions(productSecurityHeaders({ allowed: ["camera"] }))).not.toContain("clipboard-write=(self)");
});

test("in production the policy stays strict: no Vercel Toolbar, style elements by nonce", () => {
  const policy = productContentSecurityPolicy({
    nonce: "abc",
    host: "credentials.sharadox.com",
    environment: PRODUCTION,
  });
  expect(policy).not.toMatch(/vercel|pusher/);
  expect(policy).toContain("style-src 'self' 'nonce-abc';");
  expect(policy).toContain("frame-src 'none';");
});

test("on a preview deployment the Vercel Toolbar is allowed", () => {
  const policy = productContentSecurityPolicy({
    nonce: "abc",
    host: "development.credentials.sharadox.com",
    environment: DEVELOPMENT,
  });
  expect(policy).toContain("style-src 'self' 'unsafe-inline' https://vercel.live;");
  expect(policy).toContain("frame-src https://vercel.live;");
  expect(policy).toContain("wss://ws-us3.pusher.com");
  expect(policy).toContain("font-src 'self' https://vercel.live https://assets.vercel.com;");
});

test("outside Vercel (local, tests) the policy stays strict", () => {
  const policy = productContentSecurityPolicy({ nonce: "abc", host: "localhost", environment: {} });
  expect(policy).not.toMatch(/vercel|pusher/);
  expect(policy).toContain("style-src 'self' 'nonce-abc';");
});

test("a product may add exact origins its page connects to, in connect-src only; the default is unchanged", () => {
  const base = { nonce: "abc", host: "credentials.sharadox.com", environment: PRODUCTION };
  const plain = productContentSecurityPolicy(base);
  expect(productContentSecurityPolicy({ ...base, connect: [] })).toBe(plain);
  const added = productContentSecurityPolicy({ ...base, connect: ["https://api.pwnedpasswords.com"] });
  const directives = (policy: string) => new Map(policy.split("; ").map((part) => [part.split(" ")[0], part]));
  for (const [name, directive] of directives(added))
    if (name === "connect-src")
      expect(directive).toBe("connect-src 'self' https://account.sharadox.com https://api.pwnedpasswords.com");
    else expect(directive, name).toBe(directives(plain).get(name));
  expect(added.match(/pwnedpasswords/g)).toHaveLength(1);
});

test("an added connect origin must be an exact https origin", () => {
  const base = { nonce: "abc", host: "credentials.sharadox.com", environment: PRODUCTION };
  for (const origin of [
    "http://api.pwnedpasswords.com",
    "https://api.pwnedpasswords.com/range",
    "*",
    "https://a.com; script-src *",
  ])
    expect(() => productContentSecurityPolicy({ ...base, connect: [origin] }), origin).toThrow("not an https origin");
});
