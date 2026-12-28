import { distance } from '../../hex/Hex.js';

/**
 * Hollow Requiem - every allied Husk is torn into souls that spiral into Vexmora's orb;
 * the orb implodes and a shockwave rolls outward across the whole board, ring by ring.
 *
 *   0.00 Husks freeze and lift, souls stream to the orb   cue requiem.gather
 *   0.75 the orb collapses to a point                     cue requiem.implode (lead 0.3)
 *   1.05 the wave rolls: one hex ring every 0.06 s         cue requiem.wave
 */
export function* requiem(sim, ctx) {
  const { bond, initiator: vex, amplified } = ctx;
  const v = bond.values;
  const s = vex.star - 1;
  const husks = ctx.husks.filter((h) => h.alive);
  sim.perform([vex, ...husks], true);
  for (const h of husks) sim.addStatus(h, 'offered', 9, { flags: { invulnerable: true, untargetable: true, ccImmune: true } });
  sim.cue('time:hitstop', { duration: 0.1 });
  sim.cue('requiem.gather', { vexmora: vex, husks, duration: 0.75 });
  yield 0.75;
  const n = husks.filter((h) => h.alive).length;
  for (const h of husks) {
    h.performing = false;
    sim.consume(h);
  }
  if (!vex.alive) return;
  sim.cue('time:slow', { factor: 0.55, duration: 0.45 });
  sim.cue('requiem.implode', { vexmora: vex, lead: 0.3, count: n });
  yield 0.3;
  if (!vex.alive) return;
  const origin = { ...vex.hex };
  const dmg = (v.damage[s] + v.perHusk[s] * n) * (amplified ? v.amplified : 1);
  sim.cue('requiem.wave', { vexmora: vex, hex: origin, ring: 0.06, power: n, amplified });
  sim.cue('camera:shake', { strength: 0.3, duration: 0.4 });
  const hit = new Set();
  let total = 0;
  for (let d = 0; d <= 13; d++) {
    for (const e of sim.enemiesOf(vex.team)) {
      if (hit.has(e.id) || distance(e.hex, origin) > d) continue;
      hit.add(e.id);
      total += sim.dealDamage(vex, e, dmg, 'magic', { origin: 'combo' });
      if (e.alive) sim.addStatus(e, 'weakened', v.weakenDur, { source: vex, mods: { adPct: -v.weaken } });
    }
    yield 0.06;
  }
  const allies = sim.alliesOf(vex.team).filter((u) => !u.isSummon);
  sim.cue('requiem.tithe', { vexmora: vex, allies });
  for (const a of allies) sim.heal(vex, a, (total * v.heal) / allies.length);
  yield 0.25;
  sim.perform([vex], false);
}
