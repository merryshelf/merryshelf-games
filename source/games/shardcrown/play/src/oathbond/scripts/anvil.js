import { neighbors, distance } from '../../hex/Hex.js';

/**
 * Anvil of the Deep - Thrain leaps to Cinderheart and reforges the golem with three
 * hammer blows. Each blow throws a ring of sparks; the third wakes the Molten Titan.
 *
 *   0.00 leap                              cue anvil.leap
 *   0.40 / 0.80 / 1.20 blows               cue anvil.strike (lead 0.16)
 *   1.30 the Titan stands for 8 s          cue anvil.titan
 */
export function* anvil(sim, ctx) {
  const { bond, initiator: thrain, partner: golem, dagna } = ctx;
  const v = bond.values;
  const s = thrain.star - 1;
  const team = thrain.team;
  sim.perform([thrain, golem], true);
  sim.cue('time:hitstop', { duration: 0.1 });
  if (distance(thrain.hex, golem.hex) > 1) {
    const spot = neighbors(golem.hex).filter((h) => sim.isFree(h)).sort((a, b) => distance(a, thrain.hex) - distance(b, thrain.hex) || a.q - b.q)[0];
    if (spot) {
      sim.cue('anvil.leap', { unit: thrain, to: spot });
      sim.relocate(thrain, spot, { duration: 0.34, kind: 'leap' });
    }
  }
  yield 0.24;
  for (let i = 0; i < v.strikes; i++) {
    if (!thrain.alive || !golem.alive) break;
    sim.cue('anvil.strike', { unit: thrain, thrain, golem, index: i, lead: 0.16 });
    yield 0.16;
    if (!golem.alive) break;
    sim.cue('camera:shake', { strength: 0.14 + 0.07 * i, duration: 0.2 });
    for (const e of sim.enemiesInRadius(team, golem.hex, 1 + (i === v.strikes - 1 ? 1 : 0))) sim.dealDamage(thrain, e, v.strikeDamage[s], 'phys', { origin: 'combo' });
    yield 0.24;
  }
  if (golem.alive) {
    sim.cue('time:slow', { factor: 0.5, duration: 0.5 });
    sim.cue('anvil.titan', { unit: golem, golem, thrain, dagna, duration: v.duration });
    sim.heal(thrain, golem, golem.maxHp * 0.4);
    sim.addShield(golem, golem.maxHp * v.shield, v.duration, { id: 'titan', source: thrain });
    sim.addStatus(golem, 'titan', v.duration, {
      source: thrain,
      mods: { adPct: v.ad, as: v.as, dr: v.dr },
      flags: { ccImmune: true },
      onHit: (self, t) => {
        if (!t.hex) return;
        const splash = sim.enemiesInRadius(self.team, t.hex, 1).filter((e) => e !== t);
        sim.cue('titan.punch', { unit: self, target: t, splash });
        for (const e of splash) sim.dealDamage(self, e, sim.stat(self, 'ad') * v.splash, 'magic', { origin: 'combo', silent: true });
      },
    });
    if (dagna && dagna.alive) for (const a of [golem, thrain]) if (a.alive) sim.addShield(a, v.ward[dagna.star - 1], 6, { id: 'ward', source: dagna });
  }
  yield 0.3;
  sim.perform([thrain, golem], false);
}
