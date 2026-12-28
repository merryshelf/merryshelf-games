/**
 * Sunroot Sanctuary - Isolde's light pours into Oldbark's roots and a tree of light
 * grows around him. Inside its circle allies heal and take less damage; enemies are
 * rooted, then burned for as long as they stay.
 *
 *   0.00 light runs from Isolde to Oldbark   cue sanctuary.channel
 *   0.60 the tree erupts                     cue sanctuary.grow
 *   then a pulse every 0.5 s for 6 s         cue sanctuary.pulse
 */
export function* sanctuary(sim, ctx) {
  const { bond, initiator: isolde, partner: oldbark } = ctx;
  const v = bond.values;
  const s = isolde.star - 1;
  const team = isolde.team;
  sim.perform([isolde, oldbark], true);
  sim.cue('time:hitstop', { duration: 0.08 });
  sim.cue('sanctuary.channel', { isolde, oldbark, duration: 0.6 });
  yield 0.6;
  const hex = { ...(oldbark.alive ? oldbark : isolde).hex };
  sim.cue('sanctuary.grow', { isolde, oldbark, hex, radius: v.radius, duration: v.duration });
  sim.cue('camera:shake', { strength: 0.18, duration: 0.3 });
  for (const e of sim.enemiesInRadius(team, hex, v.radius)) sim.addStatus(e, 'root', v.root, { source: isolde, flags: { root: true } });
  yield 0.35;
  sim.perform([isolde, oldbark], false);
  const step = 0.5;
  for (let t = 0; t < v.duration; t += step) {
    for (const a of sim.alliesInRadius(team, hex, v.radius)) {
      sim.heal(isolde, a, v.heal[s] * step);
      sim.addStatus(a, 'sanctuary', step + 0.15, { source: isolde, mods: { dr: v.dr } });
    }
    for (const e of sim.enemiesInRadius(team, hex, v.radius)) sim.dealDamage(isolde, e, v.damage[s] * step, 'magic', { origin: 'combo' });
    sim.cue('sanctuary.pulse', { hex, radius: v.radius });
    yield step;
  }
}
