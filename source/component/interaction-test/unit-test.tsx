import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type React from "react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { CONTACT_NEED_EVENT } from "@sharadox/sharadox-web-library/utility/contact-need";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import type { ContactState } from "@sharadox/sharadox-web-library/action/contact-send/type";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => {} }) }));

const Globe = vi.fn<(properties: { palette: { dark: boolean }; landPoints?: string }) => React.ReactNode>(() => (
  <div data-testid="globe" />
));
vi.mock("@sharadox/globe-web-library/globe", () => ({ Globe }));
const { Navigation } = await import("@sharadox/sharadox-web-library/component/navigation");
const { StyleSwitch } = await import("@sharadox/sharadox-web-library/component/style-switch");
const { ContactForm } = await import("@sharadox/sharadox-web-library/component/contact/form");
const { Button } = await import("@sharadox/sharadox-web-library/component/button");
const { default: SharadoxGlobe } = await import("@sharadox/sharadox-web-library/component/globe");

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
  for (const attribute of [...document.documentElement.getAttributeNames()]) {
    if (attribute.startsWith("data-style")) document.documentElement.removeAttribute(attribute);
  }
});

describe("service card buttons", () => {
  test("lead to the contact form and tick their choice, with a glow", async () => {
    const { ServiceUnlisted } = await import("@sharadox/sharadox-web-library/component/service-unlisted");
    const { Services } = await import("@sharadox/sharadox-web-library/component/services");
    const { ContactForm } = await import("@sharadox/sharadox-web-library/component/contact/form");
    render(
      <>
        <Services locale="en" />
        <ServiceUnlisted locale="en" />
        <ContactForm locale="en" action={async () => ({ status: "idle" as const })} />
      </>,
    );
    // Every card has its own button, and each ticks its own choice.
    expect(screen.getAllByRole("article")).toHaveLength(18);
    const platform = screen.getByRole("link", { name: "Build a Platform" });
    expect(platform.getAttribute("href")).toBe("#contact");
    fireEvent.click(platform);
    fireEvent.click(screen.getByRole("link", { name: /Get a Website/ }));
    fireEvent.click(screen.getByRole("link", { name: /Get a Website/ }));
    fireEvent.click(screen.getByRole("link", { name: "Plan My Growth" }));
    // After the services and their capabilities, the invitation for ideas none of them name.
    fireEvent.click(screen.getByRole("link", { name: "Let's Talk" }));
    const checked = [...document.querySelectorAll<HTMLInputElement>('input[name="need"]:checked')].map(
      (input) => input.value,
    );
    expect(checked).toEqual(["website", "platform", "social-media-strategy", "not-listed"]);
    // The choices are grouped like the services, then the two for visitors who aren't sure.
    expect(screen.getByRole("group", { name: "Marketing" }).querySelectorAll("input")).toHaveLength(5);
    expect(screen.getByRole("group", { name: "Creative" }).textContent).toContain("Merchandise");
    expect(screen.getByRole("group", { name: "Web" }).textContent).toContain("Professional Email");
    expect(screen.getByRole("group", { name: "Something Else" }).textContent).toContain("I don't know what I need");
    // Web has Hosting before Professional Email; Desktop & Mobile has the PWA, then Android and iOS.
    expect(screen.getByRole("group", { name: "Web" }).textContent).toMatch(/Hosting.*Professional Email/);
    expect(screen.getByRole("group", { name: "Desktop & Mobile" }).textContent).toMatch(/PWA.*Android App.*iOS App/);
    expect(
      document.querySelector('input[name="need"][value="website"]')!.closest("label")!.hasAttribute("data-requested"),
    ).toBe(true);
    dispatchEvent(new CustomEvent(CONTACT_NEED_EVENT, { detail: ["unknown"] }));
  });
});

describe("Navigation", () => {
  test("frosts once the page scrolls, and clears again at the top", () => {
    const { container } = render(<Navigation locale="en" />);
    const header = container.querySelector("header")!;
    vi.stubGlobal("scrollY", 200);
    act(() => void dispatchEvent(new Event("scroll")));
    expect(header.className).toContain("scrolled");
    vi.stubGlobal("scrollY", 0);
    act(() => void dispatchEvent(new Event("scroll")));
    expect(header.className).not.toContain("scrolled");
  });
});

describe("Navigation menu", () => {
  test("opens under the bar with every section and Start a Project, and closes on a link, Escape or a wider screen", async () => {
    let widen = () => {};
    let wide = false;
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          get matches() {
            return query.includes("min-width") && wide;
          },
          addEventListener: (_: string, listener: () => void) => void (widen = listener),
          removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    );
    const { container } = render(<Navigation locale="en" path="/license" />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(container.querySelector("header")!.className).toContain("open");
    expect(document.documentElement.style.overflow).toBe("hidden");
    // The menu's code loads when it first opens.
    await vi.waitFor(() => expect(document.getElementById("menu")).toBeTruthy(), { timeout: 2000 });
    const menu = document.getElementById("menu")!;
    expect(menu.hasAttribute("data-lenis-prevent")).toBe(true);
    const names = [...menu.querySelectorAll("a")]
      .filter((link) => !link.closest('[role="group"]'))
      .map((link) => link.textContent);
    expect(names).toEqual([
      "01About",
      "02Services",
      "03Capabilities",
      "04Portfolio",
      "05Process",
      "06Questions",
      "07Contact",
      "Start a Project",
    ]);
    expect(menu.querySelector("a")!.getAttribute("href")).toBe("/en#about");
    await act(async () => fireEvent.click(menu.querySelector("a")!));
    expect(screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")).toBe("false");
    expect(document.documentElement.style.overflow).toBe("");

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    await act(async () => fireEvent.click(document.getElementById("menu")!.querySelector("div a")!));
    expect(screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    act(() => void dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" })));
    expect(screen.getByRole("button", { name: "Close menu" })).toBeTruthy();
    act(() => void dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })));
    expect(screen.getByRole("button", { name: "Open menu" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    act(() => widen());
    expect(screen.getByRole("button", { name: "Close menu" })).toBeTruthy();
    wide = true;
    act(() => widen());
    expect(screen.getByRole("button", { name: "Open menu" })).toBeTruthy();

    // The logo closes it too.
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(container.querySelector("header a")!);
    expect(screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")).toBe("false");
  });
});

describe("StyleSwitch", () => {
  test("lists White, System and Black and applies the choice", async () => {
    render(<StyleSwitch locale="pt" />);
    const radios = screen.getAllByRole("radio");
    expect(radios.map((radio) => radio.getAttribute("aria-label"))).toEqual(["White", "Sistema", "Black"]);
    // The switch learns about the change from <html> (a MutationObserver), after the click.
    await act(async () => fireEvent.click(screen.getByRole("radio", { name: "White" })));
    expect(document.documentElement.getAttribute("data-style-color")).toBe("white");
    expect(screen.getByRole("radio", { name: "White" }).getAttribute("aria-checked")).toBe("true");
  });
});

describe("Globe", () => {
  test("draws in the colors of the style in use, falling back to the default for unknown styles", () => {
    document.documentElement.setAttribute("data-style-color", "white");
    render(<SharadoxGlobe />);
    expect(Globe.mock.lastCall![0].palette.dark).toBe(false);
    cleanup();
    document.documentElement.setAttribute("data-style-color", "sepia");
    render(<SharadoxGlobe />);
    expect(Globe.mock.lastCall![0].palette.dark).toBe(true);
  });

  test("loads its land dots from the site's static folder", () => {
    render(<SharadoxGlobe />);
    expect(Globe.mock.lastCall![0]).toMatchObject({ landPoints: "/source/globe/land.bin" });
  });
});

describe("Button", () => {
  test("is a link with a ghost look, or a disabled button", () => {
    render(
      <>
        <Button href="#contact" variant="ghost" size="small" className="extra" arrow>
          Go
        </Button>
        <Button disabled>Wait</Button>
        <Button href="mailto:contact@sharadox.com">Email</Button>
      </>,
    );
    // Email and other sites stay plain links.
    expect(screen.getByRole("link", { name: "Email" }).getAttribute("href")).toBe("mailto:contact@sharadox.com");
    expect(screen.getByRole("link", { name: /Go/ }).className).toContain("ghost");
    expect((screen.getByRole("button", { name: "Wait" }) as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("ContactForm", () => {
  // The phone is typed into its number box; the form's own field (hidden) follows it.
  const field = (name: string) =>
    document.querySelector<HTMLInputElement>(name === "phone" ? "#contact-phone" : `[name="${name}"]`)!;
  const fill = (fields: Record<string, string>) => {
    for (const [name, value] of Object.entries(fields)) fireEvent.change(field(name), { target: { value } });
  };
  // The form checks itself again once a change is on screen.
  const settle = () => act(async () => new Promise((resolve) => setTimeout(resolve)));
  const complete = () => {
    fill({ name: "Ana", phone: "+351 912 345 678", message: "We need a website for our café." });
    fireEvent.click(document.querySelector('input[name="need"][value="website"]')!);
  };
  const submit = async (state: ContactState) => {
    const action = vi.fn(async () => state);
    render(<ContactForm locale="en" action={action} />);
    complete();
    await act(async () => fireEvent.submit(document.querySelector("form")!));
    return action;
  };

  test("says what's missing under each field instead of sending, and updates as the visitor fills it in", async () => {
    const action = vi.fn(async () => ({ status: "sent" as const }));
    render(<ContactForm locale="en" action={action} />);
    await act(async () => fireEvent.submit(document.querySelector("form")!));
    expect(action).not.toHaveBeenCalled();
    const name = document.querySelector<HTMLInputElement>('[name="name"]')!;
    expect(document.activeElement).toBe(name);
    expect(name.getAttribute("aria-describedby")).toBe("contact-name-problem");
    for (const text of ["your name", "email or a phone", "at least one option", "at least 20 characters"])
      expect(document.body.textContent).toContain(text);
    expect(document.querySelector("fieldset")!.getAttribute("aria-describedby")).toBe("contact-needs-problem");
    fill({ name: "Ana", email: "ana@", phone: "12" });
    await settle();
    expect(document.body.textContent).not.toContain("your name");
    expect(document.body.textContent).toContain("This email doesn't look right.");
    expect(document.body.textContent).toContain("This phone number doesn't look right.");
    expect(document.querySelector('[name="email"]')!.getAttribute("aria-describedby")).toBe("contact-email-problem");
    fill({ email: "", phone: "" });
    await settle();
    expect(field("phone").getAttribute("aria-describedby")).toBe("contact-reach-problem");
  });

  test("asks for an email or a phone, either one", () => {
    render(<ContactForm locale="pt" action={vi.fn()} />);
    expect(document.body.textContent).toContain("Deixe um email, um telefone, ou ambos.");
    expect(document.querySelector('[name="email"]')!.hasAttribute("required")).toBe(false);
    expect(field("phone").getAttribute("type")).toBe("tel");
    // A country picker (Portugal first) beside the digits, which the form receives with the calling code.
    expect(screen.getByRole("button", { name: "País: Portugal +351" })).toBeDefined();
    // Countries are named in European Portuguese (pt-PT), never Intl's Brazilian default for a bare "pt".
    fireEvent.click(screen.getByRole("button", { name: "País: Portugal +351" }));
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toContain("Irão+98");
    fireEvent.click(screen.getByRole("button", { name: "País: Portugal +351" }));
    fill({ phone: "91a2 345-678" });
    expect(field("phone").value).toBe("912345678");
    expect(document.querySelector<HTMLInputElement>('[name="phone"]')!.value).toBe("+351 912345678");
  });

  test("thanks the visitor once sent, having told the server when the form appeared", async () => {
    const action = await submit({ status: "sent" });
    expect(screen.getByRole("status").textContent).toContain("Thank you");
    const form = (action.mock.calls[0] as unknown as [ContactState, FormData])[1];
    expect(Number(form.get("started-at"))).toBeGreaterThan(0);
  });

  test.each([
    ["invalid", "an email or a phone number"],
    ["rate-limited", "Too many messages"],
    ["failed", "contact@sharadox.com"],
  ] as const)("explains %s", async (status, text) => {
    await submit({ status });
    expect(screen.getByRole("alert").textContent).toContain(text);
  });

  test("shows that it is sending", async () => {
    let finish: (state: ContactState) => void = () => {};
    const action = vi.fn(() => new Promise<ContactState>((resolve) => (finish = resolve)));
    render(<ContactForm locale="pt" action={action} />);
    complete();
    await act(async () => fireEvent.submit(document.querySelector("form")!));
    expect(screen.getByRole("button", { name: /A enviar/ })).toBeTruthy();
    await act(async () => finish({ status: "idle" }));
  });
});

describe("Navigation logo", () => {
  test("every page, a main section's too, carries the plain Sharadox logo, the same on phones (owner's rule, 2026-12-26)", () => {
    const { rerender } = render(<Navigation locale="en" path="/portfolio/luis-pires-decor-website-and-rebranding" />);
    const header = () => document.querySelector("header")!;
    for (const path of ["/portfolio/luis-pires-decor-website-and-rebranding", "", "/license", "/privacy"]) {
      rerender(<Navigation locale="en" path={path} />);
      expect(screen.getByRole("link", { name: "Sharadox Home" }).getAttribute("href")).toBe("/en");
      expect(header().querySelector(".lockup")).toBeNull();
    }
  });

  test("a product's site shows its lockup as two links: the owner's icon to sharadox.com, the product to its home", () => {
    render(<Navigation locale="en" mainSite="https://development.sharadox.com" product="credentials" />);
    expect(screen.getByRole("link", { name: "Sharadox Home" }).getAttribute("href")).toBe(
      "https://development.sharadox.com/en",
    );
    expect(screen.getByRole("link", { name: "Sharadox Credentials Home" }).getAttribute("href")).toBe("/en");
  });
});

describe("Navigation on a product's own site", () => {
  test("leads its sections and Start a Project to sharadox.com on the same branch, and shows the owner's plain logo, linking there", () => {
    render(
      <Navigation
        locale="pt"
        path="/rules"
        mainSite="https://development.sharadox.com"
        product="account"
        account={{ signedOut: <a href="/pt/authentication">Entrar</a>, signedIn: <i data-testid="avatar" /> }}
      />,
    );
    const header = document.querySelector("header")!;
    // The account isn't a product: the owner's logo, one link to sharadox.com on the same branch.
    expect(screen.getByRole("link", { name: "Página Inicial da Sharadox" }).getAttribute("href")).toBe(
      "https://development.sharadox.com/pt",
    );
    expect(screen.queryByRole("link", { name: /Sharadox Account/ })).toBeNull();
    const sections = [...header.querySelectorAll("nav a")].map((link) => link.getAttribute("href"));
    expect(sections[0]).toBe("https://development.sharadox.com/pt#about");
    expect(screen.getByRole("link", { name: "Iniciar Projeto" }).getAttribute("href")).toBe(
      "https://development.sharadox.com/pt#contact",
    );
  });

  test("puts the Sign In button before the call to start a project, and the Avatar after it", () => {
    render(
      <Navigation
        locale="en"
        account={{ signedOut: <a href="/en/authentication">Sign In</a>, signedIn: <i data-testid="avatar" /> }}
      />,
    );
    const end = [...document.querySelector("header [data-account]")!.parentElement!.children].map(
      (element) => element.getAttribute("data-account") ?? element.textContent,
    );
    expect(end.indexOf("signed-out")).toBeLessThan(end.indexOf("Start a Project"));
    expect(end.indexOf("signed-in")).toBeGreaterThan(end.indexOf("Start a Project"));
    expect(screen.getByRole("link", { name: "Sign In" })).toBeTruthy();
    expect(screen.getByTestId("avatar")).toBeTruthy();
  });

  test("below 720px the language switch leaves the bar for the menu, as the style switch does", () => {
    render(<Navigation locale="en" path="/license" />);
    const inBar = document.querySelector("header")!.querySelector('[role="group"][aria-label="Language"]')!;
    expect(inBar.className).toContain("language");
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const inMenu = document.getElementById("menu")!.querySelector('[role="group"][aria-label="Language"]')!;
    expect(inMenu.className).toContain("menuLanguage");
    expect([...inMenu.querySelectorAll("a")].map((link) => link.getAttribute("href"))).toEqual([
      "/en/license",
      "/pt/license",
    ]);
  });

  test("without the account's slots the bar has nothing of the account", () => {
    render(<Navigation locale="en" />);
    expect(document.querySelector("header [data-account]")).toBeNull();
  });
});
