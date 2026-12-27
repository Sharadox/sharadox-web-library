import type { AccountAction } from "@sharadox/account-web-library/account-application/type";
import type { SubApplicationSetUp } from "@sharadox/account-web-library/sub-application-set-up/type";
import { ACCOUNT_APPLICATION } from "@sharadox/sharadox-web-library/content/account";

/** Every way, asking for nothing beyond signing in. */
const EVERY_WAY = {
  create: { requiresAuthentication: false },
  read: { requiresAuthentication: false },
  write: { requiresAuthentication: false },
  delete: { requiresAuthentication: false },
} as const;

/** Creating and reading the account's end-to-end keys, which the product's own tokens need. */
const ACCOUNT_KEY_WAYS = {
  create: { requiresAuthentication: false },
  read: { requiresAuthentication: false },
} as const;

/** A product whose sign-in is the Sharadox Account's: its Action in every way, and account-key (create, read). */
const product = (name: "calendar" | "credentials"): SubApplicationSetUp => {
  const actions: readonly AccountAction[] = [
    { identifier: name, ways: EVERY_WAY },
    { identifier: "account-key", ways: ACCOUNT_KEY_WAYS },
  ];
  return {
    identifier: `sharadox-${name}-web-application`,
    parentIdentifier: ACCOUNT_APPLICATION.identifier,
    rolePrefix: name,
    actions,
    roles: [
      {
        identifier: `${name}-index`,
        actions: { [name]: ["create", "read", "write", "delete"], "account-key": ["create", "read"] },
      },
    ],
    languages: ["pt"],
  };
};

/**
 * Sharadox Calendar in the account system (`sharadox-calendar-web-application`), a sub-Application of the Sharadox
 * Account's: Action `calendar` in every way and `account-key` (create, read), Index Role `calendar-index` (the Ban
 * Role `calendar-ban` comes by itself). Plain data: the account site (its seed) and the product (its deploy step)
 * both pass it to account-web-library's `setUpSubApplication`, with its `communications` (`eventReminder`), so the
 * two declarations match exactly.
 *
 * @example
 * await setUpSubApplication(server, { ...CALENDAR_APPLICATION, communications: [EVENT_REMINDER] });
 */
export const CALENDAR_APPLICATION: SubApplicationSetUp = product("calendar");

/**
 * Sharadox Credentials in the account system (`sharadox-credentials-web-application`), a sub-Application of the
 * Sharadox Account's: Action `credentials` in every way and `account-key` (create, read), Index Role
 * `credentials-index`.
 *
 * @example
 * await setUpSubApplication(server, CREDENTIALS_APPLICATION);
 */
export const CREDENTIALS_APPLICATION: SubApplicationSetUp = product("credentials");

/**
 * Every Sharadox product signing in with the Sharadox Account, in order: Calendar, then Credentials.
 *
 * @example
 * await prepareAccountSystem(server, { owner, rules, subApplications: PRODUCT_APPLICATIONS });
 */
export const PRODUCT_APPLICATIONS: readonly SubApplicationSetUp[] = [CALENDAR_APPLICATION, CREDENTIALS_APPLICATION];
