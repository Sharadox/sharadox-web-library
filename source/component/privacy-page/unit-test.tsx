import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { Footer } from "@sharadox/sharadox-web-library/component/footer";
import { PrivacyPage } from "@sharadox/sharadox-web-library/component/privacy-page";

// The footer's language links switch with the app router.
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => {} }) }));

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test.each([
  ["en", "Privacy Policy", "Proton: hosts the mailbox the messages arrive in (Switzerland)"],
  ["pt", "Política de Privacidade", "Proton: aloja a caixa de correio onde chegam as mensagens (Suíça)"],
] as const)("shows the policy in %s", (locale, title, recipient) => {
  render(<PrivacyPage locale={locale} />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(title);
  expect(document.body.textContent).toContain(recipient);
  expect(document.body.textContent).toContain("contact@sharadox.com");
});

test("the footer marks the privacy policy as the current page there", () => {
  render(<Footer locale="en" path="/privacy" />);
  expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("link", { name: "License" }).getAttribute("aria-current")).toBeNull();
});

test("a site of the family adds what else it keeps in the browser", () => {
  render(
    <PrivacyPage
      locale="en"
      remembered={[{ en: "the options you chose on the component pages", pt: "as opções que escolheu" }]}
    />,
  );
  expect(document.body.textContent).toContain("the style you chose");
  expect(document.body.textContent).toContain("the options you chose on the component pages");
});

test("a site of the family with its own controller and data gives its whole policy", () => {
  render(
    <PrivacyPage
      locale="en"
      policy={{
        controller: {
          name: "Micael Pires",
          address: "Algarve, Portugal",
          email: "contact@micaelpires.com",
          website: "https://micaelpires.com",
        },
        updated: "2026-12-25",
        consentRecord: true,
        recipients: [
          {
            name: "Vercel",
            purpose: { en: "hosts the website", pt: "aloja o website" },
            location: { en: "United States", pt: "Estados Unidos" },
          },
        ],
      }}
      remembered={[{ en: "the corners you chose", pt: "os cantos que escolheu" }]}
    />,
  );
  expect(document.body.textContent).toContain("contact@micaelpires.com");
  expect(document.body.textContent).not.toContain("contact@sharadox.com");
  expect(document.body.textContent).toContain("the corners you chose");
});
