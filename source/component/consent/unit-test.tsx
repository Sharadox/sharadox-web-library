import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { openConsent } from "@sharadox/consent-web-library/consent";

// Counts whether the panel's animation library has been loaded: it waits until the panel has to show.
const loaded = vi.hoisted(() => ({ motion: 0 }));
vi.mock("motion/react", async (original) => {
  loaded.motion += 1;
  return original();
});
const { Consent } = await import("@sharadox/sharadox-web-library/component/consent");

/** An answer already given to this version of the panel. */
const answered = () =>
  localStorage.setItem(
    "consent",
    JSON.stringify({ version: 2, granted: { required: true }, date: "2026-11-10T00:00:00Z" }),
  );

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
});

// First, before any other test shows the panel: the module stays loaded for the rest of the file.
test("with an answer kept, the panel's code and animations wait until Cookie Preferences opens it", async () => {
  answered();
  render(<Consent locale="en" />);
  await act(async () => {});
  expect(loaded.motion).toBe(0);
  expect(screen.queryByRole("dialog")).toBeNull();
  await act(async () => openConsent());
  expect(await screen.findByRole("dialog", {}, { timeout: 3000 })).toBeTruthy();
  expect(loaded.motion).toBe(1);
  // Reopened, it shows the categories at once.
  expect(screen.getByText("Required")).toBeTruthy();
});

test("a first visit gets the panel, which only tells", async () => {
  render(<Consent locale="pt" />);
  const dialog = await screen.findByRole("dialog", {}, { timeout: 3000 });
  expect(dialog.textContent).toContain("Cookies");
  expect(screen.getByRole("button", { name: "Entendido" })).toBeTruthy();
});

test("a product lists its own browser storage under Required, in the visitor's language", async () => {
  const storage = [
    {
      name: "credentials-lock-setting",
      place: "local-storage",
      text: { en: "The lock settings, not secret.", pt: "As definições de bloqueio, não secretas." },
    },
    {
      name: "Device key",
      place: "indexed-database",
      text: { en: "Opens nothing alone.", pt: "Não abre nada sozinha." },
    },
  ] as const;
  render(<Consent locale="en" storage={storage} />);
  await act(async () => (await screen.findByRole("button", { name: "Details" }, { timeout: 3000 })).click());
  const required = screen.getByText(/credentials-lock-setting/);
  expect(required.textContent).toContain("Your language and the accounts signed in on this browser");
  expect(required.textContent).toContain(
    "This site also keeps: credentials-lock-setting (in your browser's storage): The lock settings, not secret. Device key (in your browser's database, IndexedDB): Opens nothing alone.",
  );
  cleanup();
  render(<Consent locale="pt" storage={storage} />);
  await act(async () => (await screen.findByRole("button", { name: "Detalhes" }, { timeout: 3000 })).click());
  expect(screen.getByText(/credentials-lock-setting/).textContent).toContain(
    "Este site também guarda: credentials-lock-setting (no armazenamento do browser): As definições de bloqueio, não secretas. Device key (na base de dados do browser, IndexedDB): Não abre nada sozinha.",
  );
});

test("Required names the site's own domain, sharadox.com by default, in both languages", async () => {
  render(<Consent locale="en" domain="micaelpires.com" />);
  await act(async () => (await screen.findByRole("button", { name: "Details" }, { timeout: 3000 })).click());
  const english = screen.getByText(/accounts signed in on this browser/).textContent;
  expect(english).toContain("for every site at micaelpires.com (cookies)");
  expect(english).not.toContain("sharadox.com");
  cleanup();
  render(<Consent locale="pt" domain="micaelpires.com" storage={[]} />);
  await act(async () => (await screen.findByRole("button", { name: "Detalhes" }, { timeout: 3000 })).click());
  const portuguese = screen.getByText(/contas com sessão iniciada/).textContent;
  expect(portuguese).toContain("para todos os sites em micaelpires.com (cookies)");
  expect(portuguese).not.toContain("sharadox.com");
  cleanup();
  render(<Consent locale="en" />);
  await act(async () => (await screen.findByRole("button", { name: "Details" }, { timeout: 3000 })).click());
  expect(screen.getByText(/accounts signed in on this browser/).textContent).toContain(
    "for every site at sharadox.com (cookies)",
  );
});
