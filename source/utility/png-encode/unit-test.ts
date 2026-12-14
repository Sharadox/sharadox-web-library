// @vitest-environment node
import { crc32, inflateSync } from "node:zlib";
import { expect, test } from "vitest";
import { pngEncode } from "@sharadox/sharadox-web-library/utility/png-encode";

/** The PNG's chunks: type and data, each checked against its CRC. */
function chunks(png: Uint8Array) {
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  const found: { type: string; data: Uint8Array }[] = [];
  for (let at = 8; at < png.length;) {
    const length = view.getUint32(at);
    const type = new TextDecoder().decode(png.subarray(at + 4, at + 8));
    const data = png.subarray(at + 8, at + 8 + length);
    expect(view.getUint32(at + 8 + length)).toBe(crc32(png.subarray(at + 4, at + 8 + length)));
    found.push({ type, data });
    at += 12 + length;
  }
  return found;
}

test("writes an 8-bit grayscale PNG of the pixels, each row unfiltered", () => {
  const pixels = new Uint8Array([255, 0, 128, 9]);
  const png = pngEncode(pixels, 2, 2);
  expect([...png.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  const [header, data, end] = chunks(png);
  expect(header!.type).toBe("IHDR");
  expect([...header!.data]).toEqual([0, 0, 0, 2, 0, 0, 0, 2, 8, 0, 0, 0, 0]);
  expect(data!.type).toBe("IDAT");
  expect([...inflateSync(data!.data)]).toEqual([0, 255, 0, 0, 128, 9]);
  expect(end!.type).toBe("IEND");
  expect(end!.data).toHaveLength(0);
});

test("refuses pixels that are not width × height bytes", () => {
  expect(() => pngEncode(new Uint8Array(5), 2, 1)).toThrow("2 bytes");
});
