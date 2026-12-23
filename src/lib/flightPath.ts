/**
 * The height line of a typical first flight, as numbers: minutes 0–60 → feet above the sea. A drawing, not a
 * promise (the page says so). The field is at 5,288 feet; the climb, the turn for home and the circuit before
 * landing (1,000 feet above the field) keep the rates a small airplane really flies.
 */
export const FIELD = 5288; // your field, in feet above the sea
export const TOP = 8500; // as high as a first flight goes: 2,000 feet or more above the field
const CIRCUIT = FIELD + 1000;
export const SCALE = { low: FIELD - 288, high: TOP + 800 } as const;
/** The labelled heights: every full thousand between the field and the top of the drawing. */
export const LEVELS = Array.from({ length: Math.ceil(SCALE.high / 1000) }, (_, i) => i * 1000).filter((l) => l > FIELD);

/** The six moments of the page, in minutes. */
export const MOMENTS = [0, 11, 22, 31, 42, 52] as const;

const LEGS: readonly [from: number, to: number, a: number, b: number][] = [
  [0, 22, FIELD, FIELD],
  [22, 31, FIELD, TOP],
  [31, 42, TOP, TOP],
  [42, 48, TOP, CIRCUIT],
  [48, 49.5, CIRCUIT, CIRCUIT],
  [49.5, 52, CIRCUIT, FIELD],
  [52, 60, FIELD, FIELD],
];

export function feetAt(minute: number): number {
  const m = Math.min(60, Math.max(0, minute));
  const [from, to, a, b] = LEGS.find((l) => m <= l[1]) ?? LEGS[LEGS.length - 1];
  const t = (m - from) / (to - from);
  const eased = t * t * (3 - 2 * t);
  // Between the top of the climb and the turn for home, somebody new is holding it level.
  const hands = from === 31 ? Math.sin(t * Math.PI) * (Math.sin(t * 21) * 105 + Math.sin(t * 9 + 1) * 70) : 0;
  return a + (b - a) * eased + hands;
}

/** 0 at the bottom of the drawing, 1 at the top. */
export const heightOf = (feet: number) => (feet - SCALE.low) / (SCALE.high - SCALE.low);

const point = (minute: number, feet: number, w: number, h: number) => `${((minute / 60) * w).toFixed(1)} ${((1 - heightOf(feet)) * h).toFixed(1)}`;

/** The line itself, for an SVG of w × h. */
export function flightLine(w: number, h: number): string {
  const out: string[] = [];
  for (let i = 0; i <= 240; i += 1) out.push(point(i / 4, feetAt(i / 4), w, h));
  return `M${out.join('L')}`;
}

/** The ground under it: the runway, the foothills, the runway again, to the same scale. Always the same hills. */
const random = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};
function rough(x: number, seed: number): number {
  let sum = 0;
  let size = 0.5;
  for (let step = 0.35; step < 9; step *= 2.1, size *= 0.5) {
    const at = x * step + seed;
    const i = Math.floor(at);
    sum += size * (random(i) + (random(i + 1) - random(i)) * (at - i));
  }
  return sum;
}
const ramp = (m: number, from: number, to: number) => {
  const t = Math.max(0, Math.min(1, (m - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
function ridge(w: number, h: number, seed: number, foot: readonly [number, number, number, number], low: number, high: number): string {
  const out: string[] = [];
  for (let i = 0; i <= 300; i += 1) {
    const m = i / 5;
    const rise = ramp(m, foot[0], foot[1]) * (1 - ramp(m, foot[2], foot[3]));
    out.push(point(m, FIELD + rise * (low + high * rough(m, seed)), w, h));
  }
  return `M${out.join('L')}V${h}H0Z`;
}
export const groundLine = (w: number, h: number) => ridge(w, h, 11, [22.5, 32, 36, 49], 250, 1750);
export const farLine = (w: number, h: number) => ridge(w, h, 47, [21, 35, 41, 56], 1150, 1600);

/** How steeply the drawing climbs or sinks at a minute, −1 … 1, for tilting the airplane. */
export const pitchAt = (minute: number) => Math.max(-1, Math.min(1, (feetAt(minute + 0.6) - feetAt(minute - 0.6)) / 620));
