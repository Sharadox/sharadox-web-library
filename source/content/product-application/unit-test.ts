import { expect, test } from "vitest";
import { ACCOUNT_APPLICATION } from "@sharadox/sharadox-web-library/content/account";
import {
  CALENDAR_APPLICATION,
  CREDENTIALS_APPLICATION,
  PRODUCT_APPLICATIONS,
} from "@sharadox/sharadox-web-library/content/product-application";

const EVERY_WAY = {
  create: { requiresAuthentication: false },
  read: { requiresAuthentication: false },
  write: { requiresAuthentication: false },
  delete: { requiresAuthentication: false },
};

test("Sharadox Calendar and Sharadox Credentials, sub-Applications of the Sharadox Account's", () => {
  expect(PRODUCT_APPLICATIONS).toEqual([CALENDAR_APPLICATION, CREDENTIALS_APPLICATION]);
  for (const [product, name] of [
    [CALENDAR_APPLICATION, "calendar"],
    [CREDENTIALS_APPLICATION, "credentials"],
  ] as const)
    expect(product).toEqual({
      identifier: `sharadox-${name}-web-application`,
      parentIdentifier: ACCOUNT_APPLICATION.identifier,
      rolePrefix: name,
      actions: [
        { identifier: name, ways: EVERY_WAY },
        {
          identifier: "account-key",
          ways: { create: { requiresAuthentication: false }, read: { requiresAuthentication: false } },
        },
        // The folder API's Actions (encrypted-folder-web-library's FOLDER_ACTIONS), each route one of their ways.
        { identifier: "folder", ways: EVERY_WAY },
        { identifier: "item", ways: EVERY_WAY },
        { identifier: "folder-member", ways: EVERY_WAY },
      ],
      roles: [
        {
          identifier: `${name}-index`,
          actions: {
            [name]: ["create", "read", "write", "delete"],
            "account-key": ["create", "read"],
            folder: ["create", "read", "write", "delete"],
            item: ["create", "read", "write", "delete"],
            "folder-member": ["create", "read", "write", "delete"],
          },
        },
      ],
      languages: ["pt"],
      closed: true,
      // A banned account still reads (and so exports) its own data: every other way is prohibited.
      banExceptions: [
        { action: name, way: "read" },
        { action: "account-key", way: "read" },
        { action: "folder", way: "read" },
        { action: "item", way: "read" },
        { action: "folder-member", way: "read" },
      ],
    });
});

test("Sharadox Calendar and Sharadox Credentials are closed: only the owner and those let in get in", () => {
  expect(CALENDAR_APPLICATION.closed).toBe(true);
  expect(CREDENTIALS_APPLICATION.closed).toBe(true);
});
