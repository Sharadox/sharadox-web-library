import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { CONSENT_OPEN_EVENT } from "@sharadox/consent-web-library/consent";
import { CookieSettingsButton } from "@sharadox/sharadox-web-library/component/cookie-settings-button";

afterEach(cleanup);

test("opens the cookie panel", () => {
  const opened = vi.fn();
  addEventListener(CONSENT_OPEN_EVENT, opened);
  render(<CookieSettingsButton label="Cookie Settings" />);
  const button = screen.getByRole("button", { name: "Cookie Settings" });
  expect(button.getAttribute("data-variant")).toBe("transparent");
  fireEvent.click(button);
  expect(opened).toHaveBeenCalled();
  removeEventListener(CONSENT_OPEN_EVENT, opened);
});
