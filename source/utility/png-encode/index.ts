import { crc32, deflateSync } from "node:zlib";

/** A PNG chunk: its length, type, data and CRC. */
function chunk(type: string, data: Uint8Array) {
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const check = Buffer.alloc(4);
  check.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, check]);
}

/**
 * An 8-bit grayscale PNG of `pixels` (`width` × `height` bytes, row by row, 0 black to 255 white), each row
 * unfiltered and the whole deflated at the highest level. Deterministic and dependency-free, for pictures the library
 * draws itself in light alone (the share card's background).
 *
 * @example
 * writeFileSync("black.png", pngEncode(new Uint8Array(1200 * 630), 1200, 630));
 */
export function pngEncode(pixels: Uint8Array, width: number, height: number) {
  const row = width;
  if (pixels.length !== row * height) throw new Error(`The pixels must be ${row * height} bytes.`);
  const rows = Buffer.alloc((row + 1) * height);
  for (let y = 0; y < height; y++) rows.set(pixels.subarray(y * row, (y + 1) * row), y * (row + 1) + 1);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 0, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(rows, { level: 9 })),
    chunk("IEND", new Uint8Array()),
  ]);
}
