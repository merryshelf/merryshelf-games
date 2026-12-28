/**
 * Axial hex maths (pointy-top). A hex is a plain { q, r } object.
 * Reference: Red Blob Games, "Hexagonal Grids".
 */
export const DIRECTIONS = [
  { q: 1, r: 0 },
  { q: 1, r: -1 },
  { q: 0, r: -1 },
  { q: -1, r: 0 },
  { q: -1, r: 1 },
  { q: 0, r: 1 },
];

export const hex = (q, r) => ({ q, r });
export const key = (h) => `${h.q},${h.r}`;
export const fromKey = (k) => {
  const [q, r] = k.split(',').map(Number);
  return { q, r };
};
export const equals = (a, b) => !!a && !!b && a.q === b.q && a.r === b.r;
export const add = (a, b) => ({ q: a.q + b.q, r: a.r + b.r });
export const scale = (a, k) => ({ q: a.q * k, r: a.r * k });

export function distance(a, b) {
  const dq = a.q - b.q;
  const dr = a.r - b.r;
  return (Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2;
}

export function neighbors(h) {
  return DIRECTIONS.map((d) => add(h, d));
}

/** All hexes at exactly `radius` from center (radius 0 = [center]). */
export function ring(center, radius) {
  if (radius === 0) return [{ ...center }];
  const out = [];
  let h = add(center, scale(DIRECTIONS[4], radius));
  for (let side = 0; side < 6; side++) {
    for (let i = 0; i < radius; i++) {
      out.push(h);
      h = add(h, DIRECTIONS[side]);
    }
  }
  return out;
}

/** All hexes within `radius` of center, center first. */
export function spiral(center, radius) {
  const out = [];
  for (let k = 0; k <= radius; k++) out.push(...ring(center, k));
  return out;
}

/** Round fractional axial coordinates to the nearest hex (cube rounding). */
export function round(fq, fr) {
  const fs = -fq - fr;
  let q = Math.round(fq);
  let r = Math.round(fr);
  const s = Math.round(fs);
  const dq = Math.abs(q - fq);
  const dr = Math.abs(r - fr);
  const ds = Math.abs(s - fs);
  if (dq > dr && dq > ds) q = -r - s;
  else if (dr > ds) r = -q - s;
  return { q: q + 0, r: r + 0 };
}

/** Hexes on the straight line from a to b (inclusive). */
export function line(a, b) {
  const n = distance(a, b);
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = n === 0 ? 0 : i / n;
    out.push(round(a.q + (b.q - a.q) * t + 1e-6, a.r + (b.r - a.r) * t + 1e-6));
  }
  return out;
}

/** odd-r offset (col,row) <-> axial. Odd rows are shifted right by half a hex. */
export const offsetToAxial = (col, row) => ({ q: col - ((row - (row & 1)) >> 1), r: row });
export const axialToOffset = (h) => ({ col: h.q + ((h.r - (h.r & 1)) >> 1), row: h.r });
