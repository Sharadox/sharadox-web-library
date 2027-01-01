"use client";
import { useRememberedValue } from "@sharadox/sharadox-design-web-library/remembered-value";
import { LAYOUT_STORAGE_KEY } from "@sharadox/sharadox-web-library/content/layout";

const isBoolean = (value: unknown): value is boolean => typeof value === "boolean";

/**
 * The visitor's Hide Header on Scroll setting (owner's design, 2026-12-30): off at first (owner's default, 2027-01-01), remembered on this device, and
 * the same in Settings' switch and in the header at once.
 *
 * @example
 * const hide = useHeaderHideSetting();
 * <ApplicationHeader hideOnScroll={hide.value} … />
 */
export function useHeaderHideSetting() {
  return useRememberedValue(LAYOUT_STORAGE_KEY.headerHide, false, isBoolean);
}
