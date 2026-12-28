/**
 * Skyfall Barrage — Brannoc hurls Lysa over the densest enemy cluster; three arrow
 * waves rain down; she lands inside enemy lines with a shield.
 *
 * Timeline (sim seconds from trigger):
 *   0.00 hitstop + banner, Lysa hops onto the axe         cue skyfall.gather
 *   0.40 heave (Brannoc's `release` frame), Lysa airborne  cue skyfall.heave / skyfall.launch
 *   1.00 apex: 0.5x slow-motion, target hexes glow         cue skyfall.apex
 *   1.22 / 1.57 / 1.92 arrow waves land                   cue skyfall.wave (lead 0.12)
 *   2.30 landing, shields and buffs                        cue skyfall.land
 */
export function* skyfall(sim, ctx) {
  const { bond, initiator: brannoc, partner: lysa } = ctx;
  const v = bond.values;
  const star = lysa.star;

  sim.perform([brannoc, lysa], true);
  sim.cue('time:hitstop', { duration: 0.12 });
  const target = sim.bestClusterHex(brannoc.team, 1, lysa.hex);
  sim.cue('skyfall.gather', { brannoc, lysa, target, duration: 0.4 });
  yield 0.4;

  if (!brannoc.alive || !lysa.alive) {
    // the throw was interrupted by a death: release whoever is left
    sim.perform([brannoc, lysa], false);
    return;
  }

  // ---- launch
  const fromHex = { ...brannoc.hex };
  sim.lift(lysa);
  sim.addStatus(lysa, 'airborne', 99, { flags: { untargetable: true, invulnerable: true, ccImmune: true } });
  sim.cue('skyfall.heave', { unit: brannoc, lead: 0 });
  sim.cue('skyfall.launch', { unit: lysa, fromHex, toHex: target, duration: 0.6, apex: 4.2 });
  sim.cue('camera:kick', { strength: 0.25 });
  // Brannoc is free again right after the throw
  sim.perform([brannoc], false);
  if (brannoc.alive) sim.addStatus(brannoc, 'braced', 4, { mods: { armor: v.brannocArmor } });
  yield 0.6;

  // ---- apex
  sim.cue('time:slow', { factor: 0.5, duration: 0.7 });
  sim.cue('skyfall.apex', { unit: lysa, hex: target, radius: 1 });
  yield 0.1;

  for (let w = 0; w < v.waves; w++) {
    sim.cue('skyfall.wave', { unit: lysa, hex: target, radius: 1, wave: w, lead: 0.12 });
    yield 0.12;
    const dmg = v.waveDamage[star - 1] + v.waveAdRatio * sim.stat(lysa, 'ad');
    const hit = sim.enemiesInRadius(lysa.team, target, 1);
    for (const e of hit) {
      sim.dealDamage(lysa, e, dmg, 'phys', { origin: 'combo' });
      if (e.alive) sim.addStatus(e, 'pinned', v.pinned, { source: lysa, mods: { as: -0.3 } });
    }
    sim.cue('camera:shake', { strength: 0.12 + 0.05 * w, duration: 0.2 });
    yield 0.23;
  }
  yield 0.15;

  // ---- landing: nearest free hex to the impact centre (reserved now, untargetable until touchdown)
  const land = sim.nearestFreeHex(target) || fromHex;
  sim.placeAt(lysa, land);
  sim.cue('skyfall.land', { unit: lysa, hex: land, duration: 0.3 });
  yield 0.3;
  sim.removeStatus(lysa, 'airborne');
  sim.cue('camera:shake', { strength: 0.1, duration: 0.15 });
  if (lysa.alive) {
    sim.addShield(lysa, v.shieldPctOfBrannocHp * brannoc.maxHp, 4, { id: 'skyborn', source: brannoc });
    sim.addStatus(lysa, 'skyborn', 4, { mods: { as: v.skybornAs } });
  }
  sim.perform([lysa], false);
}
