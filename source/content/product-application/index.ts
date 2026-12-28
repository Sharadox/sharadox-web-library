import type { AccountAction } from "@sharadox/account-web-library/account-application/type";
import { ACCOUNT_APPLICATION } from "@sharadox/sharadox-web-library/content/account";
import { FOLDER_ACTIONS } from "@sharadox/encrypted-folder-web-library/folder-route-way";
import type { ProductApplicationSetUp } from "@sharadox/sharadox-web-library/content/product-application/type";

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

/** Every way of an Action, by name. */
const ALL = ["create", "read", "write", "delete"] as const;

/**
 * A product whose sign-in is the Sharadox Account's: its Action in every way, account-key (create, read), and the
 * folder API's Actions (`folder`, `item`, `folder-member`: encrypted-folder-web-library's `FOLDER_ACTIONS`, each
 * route one of their ways) in every way. Closed on every branch (owner's decision, 2026-12-27): only the owner and
 * those given its entry Role get in. Banned, an account keeps every `read` (so it can still see and export its own
 * data) and loses every other way.
 */
const product = (name: "calendar" | "credentials"): ProductApplicationSetUp => {
  const actions: readonly AccountAction[] = [
    { identifier: name, ways: EVERY_WAY },
    { identifier: "account-key", ways: ACCOUNT_KEY_WAYS },
    ...FOLDER_ACTIONS.map((identifier) => ({ identifier, ways: EVERY_WAY })),
  ];
  return {
    identifier: `sharadox-${name}-web-application`,
    parentIdentifier: ACCOUNT_APPLICATION.identifier,
    rolePrefix: name,
    actions,
    roles: [
      {
        identifier: `${name}-index`,
        actions: {
          [name]: ALL,
          "account-key": ["create", "read"],
          ...Object.fromEntries(FOLDER_ACTIONS.map((identifier) => [identifier, ALL])),
        },
      },
    ],
    languages: ["pt"],
    closed: true,
    banExceptions: [name, "account-key", ...FOLDER_ACTIONS].map((action) => ({ action, way: "read" as const })),
  };
};

/**
 * Sharadox Calendar in the account system (`sharadox-calendar-web-application`), a sub-Application of the Sharadox
 * Account's: Action `calendar` in every way, `account-key` (create, read) and the folder Actions, Index Role `calendar-index` (the Ban
 * Role `calendar-ban` comes by itself), closed (`closed: true`: only the owner and the accounts holding `calendar-entry`
 * get in). Plain data: the account site (its seed) and the product (its deploy step)
 * both pass it to account-web-library's `setUpSubApplication`, with its `communications` (`eventReminder`), so the
 * two declarations match exactly.
 *
 * @example
 * await setUpSubApplication(server, { ...CALENDAR_APPLICATION, communications: [EVENT_REMINDER] });
 */
export const CALENDAR_APPLICATION: ProductApplicationSetUp = product("calendar");

/**
 * Sharadox Credentials in the account system (`sharadox-credentials-web-application`), a sub-Application of the
 * Sharadox Account's: Action `credentials` in every way and `account-key` (create, read), Index Role
 * `credentials-index`, closed like Calendar (`credentials-entry` lets in).
 *
 * @example
 * await setUpSubApplication(server, CREDENTIALS_APPLICATION);
 */
export const CREDENTIALS_APPLICATION: ProductApplicationSetUp = product("credentials");

/**
 * Every Sharadox product signing in with the Sharadox Account, in order: Calendar, then Credentials.
 *
 * @example
 * await prepareAccountSystem(server, { owner, rules, subApplications: PRODUCT_APPLICATIONS });
 */
export const PRODUCT_APPLICATIONS: readonly ProductApplicationSetUp[] = [CALENDAR_APPLICATION, CREDENTIALS_APPLICATION];
