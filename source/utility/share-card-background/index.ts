/** The share card's size, which its background fills. */
export const SHARE_CARD_BACKGROUND_SIZE = { width: 1200, height: 630 } as const;

/** Where the globe sits on the card, and its radius, in pixels. */
const GLOBE = { x: 940, y: 315, radius: 302 };
/** The point the globe is turned to face. */
const CENTER = { latitude: 28, longitude: -2 };
/** Where Sharadox is: the arcs start here. */
const ALMANCIL = { latitude: 37.08, longitude: -8.03 };
/** Where the arcs go: Reykjavík, Stockholm, Dubai, Singapore, São Paulo and New York. */
const PLACES = [
  { latitude: 64.15, longitude: -21.94 },
  { latitude: 59.33, longitude: 18.07 },
  { latitude: 25.2, longitude: 55.27 },
  { latitude: 1.35, longitude: 103.82 },
  { latitude: -23.55, longitude: -46.63 },
  { latitude: 40.71, longitude: -74.0 },
];
/** The hero's guide lines, 36 pixels in from each edge. */
const GUIDE_INSET = 36;

type Vector = [number, number, number];
type Place = { latitude: number; longitude: number };

const radians = (degrees: number) => (degrees * Math.PI) / 180;
const vector = ({ latitude, longitude }: Place): Vector => [
  Math.cos(radians(latitude)) * Math.sin(radians(longitude)),
  Math.sin(radians(latitude)),
  Math.cos(radians(latitude)) * Math.cos(radians(longitude)),
];
const TURN = radians(CENTER.longitude);
const TILT = radians(CENTER.latitude);
/** A point on the sphere as the camera sees it: the center facing us (+z), north up. */
function view([x, y, z]: Vector): Vector {
  const turnedX = x * Math.cos(TURN) - z * Math.sin(TURN);
  const turnedZ = x * Math.sin(TURN) + z * Math.cos(TURN);
  return [turnedX, y * Math.cos(TILT) - turnedZ * Math.sin(TILT), y * Math.sin(TILT) + turnedZ * Math.cos(TILT)];
}
const screen = ([x, y]: Vector) => [GLOBE.x + x * GLOBE.radius, GLOBE.y - y * GLOBE.radius] as const;
/** The point a share `t` of the way along the great circle from `from` to `to`. */
function slerp(from: Vector, to: Vector, t: number): Vector {
  const dot = Math.max(-1, Math.min(1, from[0] * to[0] + from[1] * to[1] + from[2] * to[2]));
  const omega = Math.acos(dot);
  const sine = Math.sin(omega);
  return from.map(
    (value, index) => (Math.sin((1 - t) * omega) * value + Math.sin(t * omega) * to[index]!) / sine,
  ) as Vector;
}

/**
 * The Atlas share card's background, as 1200 × 630 grayscale bytes: sharadox.com's hero globe, its land in white dots
 * (`land`: globe-web-library's Float32 latitude, longitude pairs), turned to Almancil in the Algarve, lit on the rim,
 * with a ring on Almancil and white arcs from it to the world; the hero's dashed guide lines with a cross at each
 * corner. Light is added up in floating point, then mapped to bytes with a soft shoulder. `share-card-background:build`
 * writes it to `asset/share-card-background/index.png`, which `renderShareImage` draws behind the card's words.
 *
 * @example
 * writeFileSync("index.png", pngEncode(shareCardBackground(landPoints(topology)), 1200, 630));
 */
export function shareCardBackground(land: Float32Array): Uint8Array {
  const { width, height } = SHARE_CARD_BACKGROUND_SIZE;
  const light = new Float32Array(width * height);
  const add = (x: number, y: number, amount: number) => {
    if (x >= 0 && y >= 0 && x < width && y < height) light[y * width + x]! += amount;
  };
  const each = (paint: (x: number, y: number) => number) => {
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) light[y * width + x]! += paint(x + 0.5, y + 0.5);
  };
  /** A soft-edged disc of light. */
  const disc = (centerX: number, centerY: number, radius: number, amount: number) => {
    for (let y = Math.floor(centerY - radius - 1); y <= Math.ceil(centerY + radius + 1); y++)
      for (let x = Math.floor(centerX - radius - 1); x <= Math.ceil(centerX + radius + 1); x++) {
        const coverage = Math.max(0, Math.min(1, radius + 0.5 - Math.hypot(x + 0.5 - centerX, y + 0.5 - centerY)));
        if (coverage > 0) add(x, y, amount * coverage);
      }
  };
  /** A line of light between two points, `thickness` thick. */
  const line = (x1: number, y1: number, x2: number, y2: number, thickness: number, amount: number) => {
    const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 2);
    for (let step = 0; step <= steps; step++)
      disc(x1 + ((x2 - x1) * step) / steps, y1 + ((y2 - y1) * step) / steps, thickness / 2, amount / 2);
  };

  // The hero's guide lines, dashed, with a cross where they meet.
  const dash = (x1: number, y1: number, x2: number, y2: number) => {
    const length = Math.hypot(x2 - x1, y2 - y1);
    for (let start = 0; start < length; start += 8) {
      const end = Math.min(length, start + 4);
      const at = (share: number) => [x1 + ((x2 - x1) * share) / length, y1 + ((y2 - y1) * share) / length] as const;
      line(...at(start), ...at(end), 1, 0.16);
    }
  };
  const guide = { left: GUIDE_INSET, right: width - GUIDE_INSET, top: GUIDE_INSET, bottom: height - GUIDE_INSET };
  dash(guide.left, 0, guide.left, height);
  dash(guide.right, 0, guide.right, height);
  dash(0, guide.top, width, guide.top);
  dash(0, guide.bottom, width, guide.bottom);
  for (const y of [guide.top, guide.bottom])
    for (const x of [guide.left, guide.right]) {
      line(x - 10, y, x + 10, y, 1.2, 0.7);
      line(x, y - 10, x, y + 10, 1.2, 0.7);
    }

  // The atmosphere: a soft light around the rim, and the sphere's own faint shading, lit from the upper left.
  each((x, y) => {
    const distance = Math.hypot(x - GLOBE.x, y - GLOBE.y) / GLOBE.radius;
    const outside =
      distance > 1 ? Math.exp(-((distance - 1) / 0.045)) * 0.55 + Math.exp(-((distance - 1) / 0.16)) * 0.1 : 0;
    const rim = distance <= 1 ? Math.exp(-((1 - distance) / 0.035)) * 0.32 + 0.025 : 0;
    const side = Math.max(0, ((GLOBE.x - x) * 0.6 + (GLOBE.y - y) * 0.8) / GLOBE.radius);
    return (outside + rim) * (0.55 + 0.6 * side);
  });

  // The land: every dot facing us, brighter toward the middle and the light.
  for (let index = 0; index < land.length; index += 2) {
    const point = view(vector({ latitude: land[index]!, longitude: land[index + 1]! }));
    if (point[2] <= 0.02) continue;
    const [x, y] = screen(point);
    const lit = Math.max(0, point[0] * -0.45 + point[1] * 0.55 + point[2] * 0.7);
    disc(x, y, 1.05 + 0.3 * point[2], 0.26 + 0.8 * Math.pow(point[2], 1.2) * (0.6 + 0.4 * lit));
  }

  // Arcs from Almancil, raised over the surface; the parts behind the globe hidden.
  const from = vector(ALMANCIL);
  for (const place of PLACES) {
    const to = vector(place);
    const distance = Math.acos(from[0] * to[0] + from[1] * to[1] + from[2] * to[2]);
    let previous: readonly [number, number] | undefined;
    for (let t = 0; t <= 1.0001; t += 0.004) {
      const lift = 1 + Math.sin(Math.PI * t) * (0.08 + (0.22 * distance) / Math.PI);
      const point = view(slerp(from, to, t).map((value) => value * lift) as Vector);
      const [x, y] = screen(point);
      const shown = point[2] > 0 || Math.hypot(point[0], point[1]) > 1;
      if (shown && previous) {
        const fade = Math.min(1, 0.2 + t * 8);
        line(previous[0], previous[1], x, y, 1.7, 1.5 * fade);
        line(previous[0], previous[1], x, y, 6, 0.035 * fade);
      }
      previous = shown ? [x, y] : undefined;
    }
    // Where it lands, when that is on our side: a point of light.
    const end = view(to);
    if (end[2] > 0.05) {
      const [x, y] = screen(end);
      disc(x, y, 3, 1.5);
      disc(x, y, 8, 0.1);
    }
  }

  // The ring on Almancil, and its light.
  const [almancilX, almancilY] = screen(view(from));
  each((x, y) => {
    const distance = Math.hypot(x - almancilX, y - almancilY);
    return Math.exp(-((distance / 22) ** 2)) * 0.5 + Math.exp(-(((distance - 15) / 1.1) ** 2)) * 0.9;
  });
  disc(almancilX, almancilY, 4.5, 1.2);

  // Light to bytes, with a soft shoulder.
  return Uint8Array.from(light, (value) => Math.round((1 - Math.exp(-Math.max(0, value))) * 255));
}
