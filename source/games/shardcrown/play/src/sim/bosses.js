import { spiral } from '../hex/Hex.js';

/**
 * Act boss behaviour. Each script is a generator on the simulation scheduler. A boss
 * always warns first (`boss.telegraph` marks the hexes) and strikes when the warning
 * ends. Phase changes are published as `boss:phase` for the boss bar and the banner.
 */
const area = (sim, hex, r) => spiral(hex, r).filter((h) => sim.layout.inBounds(h));
const inside = (hexes, u) => hexes.some((h) => h.q === u.hex.q && h.r === u.hex.r);

function phase(sim, u, n, text) {
  u.bossPhase = n;
  sim.bus.emit('boss:phase', { unit: u, phase: n, text });
  sim.cue('boss.phase', { unit: u, phase: n });
}

export const BOSS_SCRIPTS = {
  // Grokka the Shard-Eater: stamps the densest crowd; below half HP the Shard burns through him
  *shardeater(sim, u) {
    yield 3.5;
    while (u.alive) {
      if (!u.bossPhase && u.hpPct < u.boss.breaks[0]) {
        phase(sim, u, 1, 'The Shard burns through him');
        sim.addStatus(u, 'bossrage', 99, { mods: { as: 0.4, adPct: 0.15 } });
      }
      const hex = sim.bestClusterHex(u.team, 1, u.hex);
      const hexes = area(sim, hex, 1);
      sim.cue('boss.telegraph', { unit: u, hexes, duration: 1.1, color: '#ff4a2a' });
      yield 1.1;
      if (!u.alive) return;
      sim.cue('boss.quake', { unit: u, hex, radius: 1 });
      for (const e of sim.enemiesInRadius(u.team, hex, 1)) {
        sim.dealDamage(u, e, 150, 'phys', { origin: 'skill' });
        if (e.alive) sim.addStatus(e, 'stun', 0.9, { source: u, flags: { stun: true } });
      }
      yield u.bossPhase ? 4 : 6;
    }
  },

  // The Rotwood: blighted roots seize two heroes and a Husk climbs out beside each
  *rotwood(sim, u) {
    yield 3.5;
    while (u.alive) {
      if (!u.bossPhase && u.hpPct < u.boss.breaks[0]) {
        phase(sim, u, 1, 'Bark closes over the wounds');
        sim.addShield(u, u.maxHp * 0.18, 12, { id: 'bulwark', source: u });
        sim.addStatus(u, 'regrowth', 8, { tickInterval: 0.5, onTick: (self) => sim.heal(self, self, self.maxHp * 0.006, { silent: true }) });
      }
      const foes = sim.rng.shuffle(sim.enemiesOf(u.team).filter((e) => !e.isSummon)).slice(0, u.bossPhase ? 3 : 2);
      const spots = foes.map((e) => ({ ...e.hex }));
      sim.cue('boss.telegraph', { unit: u, hexes: spots, duration: 1.0, color: '#a04aff' });
      yield 1.0;
      if (!u.alive) return;
      sim.cue('boss.blight', { unit: u, hexes: spots });
      for (const h of spots) {
        for (const e of sim.enemiesInRadius(u.team, h, 0)) {
          sim.dealDamage(u, e, 170, 'magic', { origin: 'skill' });
          if (e.alive) sim.addStatus(e, 'root', 1.8, { source: u, flags: { root: true } });
          if (e.alive) sim.addStatus(e, 'blight', 4, { source: u, tickInterval: 1, onTick: (self) => sim.dealDamage(u, self, 45, 'magic', { origin: 'skill' }) });
        }
        const husk = sim.spawn('husk', u.team, h, { hpOverride: 620, source: 'boss' });
        if (husk) {
          husk.baseAd *= 1.8;
          sim.cue('husk.rise', { unit: husk });
        }
      }
      yield u.bossPhase ? 5 : 6.5;
    }
  },

  // The Unbound Forge: slag rains on your formation; below half HP the ground around it burns
  *unbound(sim, u) {
    yield 3;
    while (u.alive) {
      if (!u.bossPhase && u.hpPct < u.boss.breaks[0]) {
        phase(sim, u, 1, 'The core is open');
        sim.addStatus(u, 'overheat', 99, {
          mods: { as: 0.3 }, tickInterval: 1,
          onTick: (self) => {
            sim.cue('boss.heat', { unit: self, radius: 2 });
            for (const e of sim.enemiesInRadius(self.team, self.hex, 2)) sim.dealDamage(self, e, 60, 'magic', { origin: 'trait' });
          },
        });
      }
      const foes = sim.rng.shuffle(sim.enemiesOf(u.team).slice()).slice(0, u.bossPhase ? 5 : 4);
      const spots = foes.map((e) => ({ ...e.hex }));
      sim.cue('boss.telegraph', { unit: u, hexes: spots, duration: 1.2, color: '#ff8a1c' });
      yield 0.75;
      for (const h of spots) {
        if (!u.alive) return;
        sim.cue('boss.meteor', { unit: u, hex: h, lead: 0.45 });
        sim.after(0.45, () => {
          for (const e of sim.enemiesInRadius(u.team, h, 1)) sim.dealDamage(u, e, e.hex.q === h.q && e.hex.r === h.r ? 330 : 140, 'magic', { origin: 'skill' });
        });
        yield 0.14;
      }
      yield u.bossPhase ? 4.5 : 6;
    }
  },

  // The Hollow King: sweeps whole ranks with frost, calls the dead, and breaks twice
  *hollowking(sim, u) {
    const breaks = [[u.boss.breaks[0], 'The crown wakes'], [u.boss.breaks[1], 'The last winter']];
    let turn = 0;
    yield 3;
    while (u.alive) {
      const p = u.bossPhase || 0;
      if (p < breaks.length && u.hpPct < breaks[p][0]) {
        phase(sim, u, p + 1, breaks[p][1]);
        sim.addStatus(u, 'crowned', 1.6, { flags: { invulnerable: true, ccImmune: true } });
        sim.addStatus(u, `crown${p}`, 99, { mods: { as: 0.2, adPct: 0.1 } });
        yield 0.9;
        if (!u.alive) return;
        sim.cue('king.nova', { unit: u, hex: u.hex });
        sim.cue('camera:shake', { strength: 0.35, duration: 0.5 });
        for (const e of sim.enemiesOf(u.team)) {
          sim.dealDamage(u, e, 190, 'magic', { origin: 'skill' });
          if (e.alive) sim.addStatus(e, 'chill', 4, { mods: { as: -0.3 } });
        }
        for (let i = 0; i < 3; i++) raiseThrall(sim, u);
        yield 1.2;
        continue;
      }
      if (turn % 2 === 0) {
        // the rank with the most heroes, plus the one behind it
        const count = (r) => sim.enemiesOf(u.team).filter((e) => e.hex.r === r).length;
        let row = 0;
        for (let r = 0; r < 7; r++) if (count(r) + count(r + 1) > count(row) + count(row + 1)) row = r;
        const hexes = sim.layout.all().filter((h) => h.r === row || h.r === row + 1);
        sim.cue('boss.telegraph', { unit: u, hexes, duration: 1.3, color: '#58c8ff' });
        yield 1.3;
        if (!u.alive) return;
        sim.cue('king.sweep', { unit: u, rows: [row, row + 1], hexes });
        for (const e of sim.enemiesOf(u.team).filter((x) => inside(hexes, x))) {
          sim.dealDamage(u, e, 300, 'magic', { origin: 'skill' });
          if (e.alive) sim.addStatus(e, 'frozen', 1.3, { source: u, flags: { stun: true } });
        }
      } else {
        for (let i = 0; i < 2 + (u.bossPhase || 0); i++) raiseThrall(sim, u);
      }
      turn++;
      yield 5.2 - (u.bossPhase || 0) * 0.7;
    }
  },
};

function raiseThrall(sim, u) {
  const t = sim.rng.pick(sim.enemiesOf(u.team));
  const h = sim.spawn('husk', u.team, t ? t.hex : u.hex, { hpOverride: 1000, source: 'boss' });
  if (h) {
    h.baseAd *= 2.6;
    sim.cue('husk.rise', { unit: h, frost: true });
  }
}

export class BossSystem {
  constructor(sim) {
    this.sim = sim;
    this.bosses = sim.units.filter((u) => u.boss);
  }

  start() {
    for (const u of this.bosses) {
      const script = BOSS_SCRIPTS[u.boss.script];
      if (script) this.sim.run(script(this.sim, u), { owner: u, kind: 'boss' });
      this.sim.bus.emit('boss:start', { unit: u });
      const guard = this.sim.trial.bossShield;
      if (guard) this.sim.addShield(u, u.maxHp * guard, 20, { id: 'royalGuard', source: u });
    }
  }
}
