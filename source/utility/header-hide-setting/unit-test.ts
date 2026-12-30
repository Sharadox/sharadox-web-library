import { act, renderHook } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { useHeaderHideSetting } from "@sharadox/sharadox-web-library/utility/header-hide-setting";

beforeEach(() => localStorage.clear());

test("on at first; turned off, remembered; a value that isn't true or false is ignored", () => {
  const { result } = renderHook(() => useHeaderHideSetting());
  expect(result.current.value).toBe(true);
  act(() => result.current.set(false));
  expect(localStorage.getItem("header-hide-on-scroll")).toBe("false");
  localStorage.setItem("header-hide-on-scroll", '"no"');
  const again = renderHook(() => useHeaderHideSetting());
  expect(again.result.current.value).toBe(true);
});
