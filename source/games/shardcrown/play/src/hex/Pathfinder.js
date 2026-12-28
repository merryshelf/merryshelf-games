import { key, neighbors, distance } from './Hex.js';

/**
 * Breadth-first search over free hexes (uniform step cost, so BFS == A* here and is
 * cheaper on a 56-hex board). Returns the first step toward the nearest hex that
 * satisfies `isGoal`, or null if none is reachable.
 *
 * @param start     axial hex the unit stands on
 * @param isGoal    (hex) => boolean
 * @param isFree    (hex) => boolean   (in bounds and not occupied/reserved)
 * @param tieTarget optional hex: among equally short paths prefer goals nearer to it
 */
export function firstStep(start, isGoal, isFree, tieTarget = null) {
  const startKey = key(start);
  const prev = new Map([[startKey, null]]);
  let frontier = [start];
  let found = [];
  while (frontier.length && !found.length) {
    const next = [];
    for (const h of frontier) {
      for (const n of neighbors(h)) {
        const k = key(n);
        if (prev.has(k) || !isFree(n)) continue;
        prev.set(k, h);
        if (isGoal(n)) found.push(n);
        next.push(n);
      }
    }
    frontier = next;
  }
  if (!found.length) return null;
  if (tieTarget && found.length > 1) found.sort((a, b) => distance(a, tieTarget) - distance(b, tieTarget));
  // walk back to the step adjacent to start
  let h = found[0];
  let p = prev.get(key(h));
  while (p && key(p) !== startKey) {
    h = p;
    p = prev.get(key(h));
  }
  return h;
}

/** Nearest hex satisfying isFree (BFS ring by ring from origin, including origin itself). */
export function nearestFree(origin, isFree, inBounds, tieBreak = null) {
  if (isFree(origin)) return origin;
  const seen = new Set([key(origin)]);
  let frontier = [origin];
  while (frontier.length) {
    const next = [];
    const hits = [];
    for (const h of frontier) {
      for (const n of neighbors(h)) {
        const k = key(n);
        if (seen.has(k) || !inBounds(n)) continue;
        seen.add(k);
        if (isFree(n)) hits.push(n);
        next.push(n);
      }
    }
    if (hits.length) {
      if (tieBreak) hits.sort(tieBreak);
      return hits[0];
    }
    frontier = next;
  }
  return null;
}
