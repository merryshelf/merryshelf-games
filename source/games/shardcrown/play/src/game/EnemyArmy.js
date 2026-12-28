import { RULES } from '../data/rules.js';
import { phaseHeroes, heroDef } from '../data/heroes.js';
import { OATHBONDS } from '../data/oathbonds.js';
import { ACT_LENGTH, BOSSES, actOf } from '../data/acts.js';

/**
 * PvE opponents. Rounds 1-2 are Husk creeps; later rounds draft from the same roster
 * with rising unit counts and star levels, sometimes a full Oathbond pair, and are
 * placed like a sensible player would (melee front, ranged back, combo partners
 * together). Every fifth round is an act boss with a fixed escort (data/acts.js).
 * Deterministic per (seed, round).
 */
const COUNTS = [2, 3, 2, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8, 8];
// act flavour: factions that hold each battlefield turn up more often there
const HOME = { 1: ['dawnmarch', 'umbral'], 2: ['elderglade', 'umbral'], 3: ['runeholt', 'dawnmarch'], 4: ['umbral', 'elderglade'] };
const NAMES = {
  dawnmarch: ['Dawnmarch Outriders', 'Sunbanner Patrol', 'Expedition Vanguard'],
  umbral: ['Umbral Raiders', 'Pactbound Warband', 'Hollow Choir'],
  elderglade: ['Elderglade Wardens', 'Thornwood Sentinels', 'Grove Hunters'],
  runeholt: ['Runeholt Shieldband', 'Deepforge Company', 'Anvil Guard'],
};

export function enemyArmy(round, rng, layout) {
  if (round <= 2) {
    const n = COUNTS[round - 1];
    const cols = [3, 2, 4, 1, 5];
    return {
      name: $t(round === 1 ? 'Risen Husks' : 'Husk Swarm'),
      boss: null,
      units: Array.from({ length: n }, (_, i) => ({ heroId: 'husk', star: 1, hex: layout.mirror(layout.fromOffset(cols[i], 3)) })),
    };
  }
  const act = actOf(round).id;
  if (round % ACT_LENGTH === 0) {
    const b = BOSSES[act];
    const units = b.escort.map(([heroId, star]) => ({ heroId, star }));
    const boss = { heroId: b.heroId, star: b.star, boss: b };
    return { name: b.name, boss: b, units: placeArmy(units, layout, boss) };
  }
  const n = COUNTS[Math.min(round, COUNTS.length) - 1];
  const level = Math.min(8, n);
  const odds = RULES.shopOdds[level];
  const pool = phaseHeroes(RULES.phase);
  const picks = [];

  // sometimes field a full Oathbond pair
  const bonds = Object.values(OATHBONDS).filter((b) => b.phase <= RULES.phase);
  if (round >= 6 && n >= 4 && rng.chance(0.4)) {
    const bond = rng.pick(bonds.filter((b) => b.members.every((m) => m.optional || heroDef(m.hero).cost <= 2 + act)));
    for (const m of bond.members.filter((x) => !x.optional)) picks.push(m.hero);
  }
  while (picks.length < n) {
    const weights = odds.map((w, c) => (pool.some((h) => h.cost === c + 1) ? w : 0));
    const cost = rng.weighted(weights) + 1;
    const candidates = pool.filter((h) => h.cost === cost);
    const home = candidates.filter((h) => HOME[act].includes(h.faction));
    picks.push(rng.pick(home.length && rng.chance(0.68) ? home : candidates).id);
  }

  const p2 = Math.min(0.95, Math.max(0, (round - 3) * 0.095));
  const p3 = Math.min(0.55, Math.max(0, (round - 12) * 0.06));
  const units = picks.map((heroId) => ({ heroId, star: rng.chance(p3) ? 3 : rng.chance(p2) ? 2 : 1 }));

  // dominant faction for the name
  const tally = {};
  for (const u of units) tally[heroDef(u.heroId).faction] = (tally[heroDef(u.heroId).faction] || 0) + 1;
  const faction = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0];
  return { name: $t(rng.pick(NAMES[faction])), boss: null, units: placeArmy(units, layout) };
}

/** Place units from the enemy's own perspective (row 0 = their back line) and mirror onto rows 4-7. */
export function placeArmy(units, layout, boss = null) {
  const order = [3, 2, 4, 1, 5, 0, 6];
  const used = new Set();
  const out = [];
  const take = (rows, prefCol = null) => {
    for (const row of rows) {
      const cols = prefCol == null ? order : [prefCol, ...order.filter((c) => c !== prefCol)];
      for (const col of cols) {
        const k = `${col},${row}`;
        if (!used.has(k)) {
          used.add(k);
          return { col, row };
        }
      }
    }
    return null;
  };
  if (boss) {
    // the boss holds the centre of the front line and needs elbow room
    out.push({ ...boss, hex: layout.mirror(layout.fromOffset(3, 3)) });
    for (const k of ['3,3', '2,3', '4,3']) used.add(k);
  }
  const sorted = units.slice().sort((a, b) => heroDef(a.heroId).stats.range - heroDef(b.heroId).stats.range);
  const placedBy = {};
  for (const u of sorted) {
    const range = heroDef(u.heroId).stats.range;
    let spot;
    if (u.heroId === 'lysa' && placedBy.brannoc) spot = take([2, 1], placedBy.brannoc.col);
    else if (range <= 1) spot = take([3, 2, 1, 0]);
    else if (range <= 3) spot = take([2, 1, 0, 3]);
    else spot = take([0, 1, 2, 3]);
    if (!spot) continue;
    placedBy[u.heroId] = spot;
    out.push({ ...u, hex: layout.mirror(layout.fromOffset(spot.col, spot.row)) });
  }
  return out;
}
