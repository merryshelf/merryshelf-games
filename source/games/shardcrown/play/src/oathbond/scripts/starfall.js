import { distance } from '../../hex/Hex.js';

/**
 * Starfall Sigil — Maelis calls six stars onto the Sigil host (armed by Kael's mark).
 * Each star chains to up to two nearby enemies; if the host dies the Sigil jumps to
 * the nearest enemy, so no star is wasted. The Sigil then implodes for a share of
 * the host's missing HP.
 */
export function* starfall(sim, ctx) {
  const { bond, initiator: maelis } = ctx;
  const v = bond.values;
  const star = maelis.star;
  let host = ctx.host;

  const rehost = () => {
    if (host && host.alive) return host;
    const from = host && host.hex ? host.hex : maelis.hex;
    const next = sim.nearestEnemy(maelis.team, from);
    if (next) {
      sim.addStatus(next, 'sigil', 4, { source: ctx.partner || maelis, data: { team: maelis.team, bond: bond.id } });
      sim.cue('starfall.jump', { from, host: next });
    }
    host = next;
    return host;
  };

  sim.perform([maelis], true);
  sim.cue('time:hitstop', { duration: 0.1 });
  const total = 0.4 + v.stars * 0.22 + 0.5;
  sim.cue('starfall.levitate', { unit: maelis, duration: total });
  sim.cue('starfall.flare', { host, unit: maelis });
  yield 0.4;

  for (let i = 0; i < v.stars; i++) {
    if (!rehost() || !maelis.alive) break;
    sim.cue('starfall.star', { host, index: i, lead: 0.22 });
    yield 0.22;
    if (!rehost()) break;
    const dmg = v.starDamage[star - 1];
    sim.dealDamage(maelis, host, dmg, 'magic', { origin: 'combo' });
    const center = host.hex;
    const chained = sim
      .enemiesInRadius(maelis.team, center, v.chainRadius)
      .filter((e) => e !== host)
      .sort((a, b) => distance(a.hex, center) - distance(b.hex, center) || (a.id < b.id ? -1 : 1))
      .slice(0, v.chainCount);
    for (const c of chained) sim.dealDamage(maelis, c, dmg * v.chainPct, 'magic', { origin: 'combo' });
    sim.cue('starfall.impact', { host, hex: center, chained, index: i });
    sim.cue('camera:shake', { strength: 0.06, duration: 0.1 });
  }

  if (host && host.alive && maelis.alive) {
    sim.cue('time:slow', { factor: 0.6, duration: 0.5 });
    sim.cue('starfall.collapse', { host, lead: 0.2 });
    yield 0.2;
    if (host.alive) {
      const dmg = Math.min(v.collapseCap[star - 1], v.collapsePct * (host.maxHp - host.hp));
      sim.dealDamage(maelis, host, dmg, 'magic', { origin: 'combo' });
      sim.cue('camera:shake', { strength: 0.2, duration: 0.25 });
    }
  }
  if (host && host.alive) sim.removeStatus(host, 'sigil');
  yield 0.3;
  sim.perform([maelis], false);
}
