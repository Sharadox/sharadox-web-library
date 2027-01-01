import { act, renderHook } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { useHeaderHideSetting } from "@sharadox/sharadox-web-library/utility/header-hide-setting";

beforeEach(() => localStorage.clear());

test("off at first (owner's default, 2027-01-01); turned on, remembered; a value that isn't true or false is ignored", () => {
  const { result } = renderHook(() => useHeaderHideSetting());
  expect(result.current.value).toBe(false);
  act(() => result.current.set(true));
  expect(localStorage.getItem("header-hide-on-scroll")).toBe("true");
  localStorage.setItem("header-hide-on-scroll", '"no"');
  const again = renderHook(() => useHeaderHideSetting());
  expect(again.result.current.value).toBe(false);
});
