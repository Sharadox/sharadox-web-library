// @vitest-environment node
import { expect, test } from "vitest";
import { brandedEmail, brandedEmailImages } from "@sharadox/sharadox-web-library/utility/branded-email";

test("writes any email in Sharadox's design, carrying its logotype", () => {
  const html = brandedEmail({ language: "pt", preview: "A sua fatura", eyebrow: "Fatura", heading: "A sua fatura" });
  expect(html).toContain('<html lang="pt">');
  expect(html).toContain('src="cid:logo"');
  // The logotype carries the name: no name written beside it.
  expect(html).not.toContain(">Sharadox</td>");
  expect(html).toContain('alt="Sharadox"');
  expect(html).toContain('width="141" height="34"');
  expect(html).toContain('src="cid:logo-dark"');
  expect(html).toContain('href="https://sharadox.com"');
  const [logo, dark] = brandedEmailImages();
  expect(logo!.id).toBe("logo");
  expect(dark!.id).toBe("logo-dark");
  for (const image of [logo!, dark!]) {
    expect([...image.content.subarray(1, 4)]).toEqual([0x50, 0x4e, 0x47]);
    // Drawn at three times the size it is shown, 141 by 34 pixels.
    const header = new DataView(image.content.buffer, image.content.byteOffset);
    expect([header.getUint32(16), header.getUint32(20)]).toEqual([423, 102]);
  }
});
