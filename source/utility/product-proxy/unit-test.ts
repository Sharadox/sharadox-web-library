import { NextRequest } from "next/server";
import { afterEach, expect, test, vi } from "vitest";
import { NONCE_HEADER, PATH_HEADER, productProxy } from "@sharadox/sharadox-web-library/utility/product-proxy";

afterEach(() => vi.unstubAllEnvs());

test("gives each page a new nonce, in its policy and to Next.js, which puts it on its scripts", () => {
  expect(NONCE_HEADER).toBe("x-nonce");
  const first = productProxy(new NextRequest("https://credentials.sharadox.com/en"));
  const second = productProxy(new NextRequest("https://credentials.sharadox.com/en"));
  const policy = first.headers.get("Content-Security-Policy")!;
  const nonce = first.headers.get(`x-middleware-request-${NONCE_HEADER}`)!;
  expect(nonce).toMatch(/^[A-Za-z0-9+/]{22}==$/);
  expect(policy).toContain(`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`);
  expect(first.headers.get("x-middleware-request-content-security-policy")).toBe(policy);
  expect(second.headers.get(`x-middleware-request-${NONCE_HEADER}`)).not.toBe(nonce);
});

test("lets the page reach the account site of the request's branch", () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  vi.stubEnv("VERCEL_GIT_COMMIT_REF", "development");
  const policy = productProxy(new NextRequest("https://development.calendar.sharadox.com/pt")).headers.get(
    "Content-Security-Policy",
  )!;
  expect(policy).toContain(
    "connect-src 'self' https://development.account.sharadox.com https://vercel.live wss://ws-us3.pusher.com;",
  );
  expect(policy).not.toContain("unsafe-eval");
});

test("on the local development server, React's debugging may evaluate code", () => {
  vi.stubEnv("NODE_ENV", "development");
  const policy = productProxy(new NextRequest("http://localhost:3000/en")).headers.get("Content-Security-Policy")!;
  expect(policy).toContain("'unsafe-eval'");
  expect(policy).toContain("connect-src 'self' https://account.sharadox.com;");
});

test("hands the page its own path, which a not-found page can't read otherwise", () => {
  expect(PATH_HEADER).toBe("x-path");
  const response = productProxy(new NextRequest("https://credentials.sharadox.com/pt/old-page?x=1"));
  expect(response.headers.get(`x-middleware-request-${PATH_HEADER}`)).toBe("/pt/old-page");
});

test("passes a product's extra connect origins to its policy, and nothing else changes", () => {
  const plain = productProxy(new NextRequest("https://credentials.sharadox.com/en")).headers.get(
    "Content-Security-Policy",
  )!;
  const policy = productProxy(new NextRequest("https://credentials.sharadox.com/en"), {
    connect: ["https://api.pwnedpasswords.com"],
  }).headers.get("Content-Security-Policy")!;
  expect(policy).toContain("connect-src 'self' https://account.sharadox.com https://api.pwnedpasswords.com;");
  const withoutNonce = (text: string) => text.replace(/'nonce-[^']+'/g, "'nonce'");
  expect(withoutNonce(policy).replace(" https://api.pwnedpasswords.com", "")).toBe(withoutNonce(plain));
});
