import { distance, line, neighbors } from '../hex/Hex.js';

/**
 * Hero skills. Each entry: { castTime, castPoint, cast(sim, unit), canCast? }.
 * cast() runs when the cast starts; effects are scheduled at `castPoint` so the
 * view can time the manifest's `cast` frame to it.
 */
const V = (u, k) => u.def.skill.values[k][u.star - 1];

function currentOrNearest(sim, u) {
  const t = u.target;
  if (t && t.alive && !sim.flag(t, 'untargetable')) return t;
  return sim.nearestEnemy(u.team, u.hex);
}

export const SKILLS = {
  // Brannoc — Hearthquake Cleave
  hearthquake: {
    castTime: 0.7,
    castPoint: 0.4,
    cast(sim, u) {
      sim.after(0.4, () => {
        if (!u.alive) return;
        sim.cue('hearthquake', { unit: u, hex: u.hex });
        for (const e of sim.enemiesInRadius(u.team, u.hex, 1)) sim.dealDamage(u, e, V(u, 'damage'), 'phys', { origin: 'skill' });
        sim.addStatus(u, 'braced', 4, { mods: { armor: V(u, 'armor') } });
      }, { owner: u });
    },
  },

  // Lysa — Thornvolley
  thornvolley: {
    castTime: 0.6,
    castPoint: 0.35,
    cast(sim, u) {
      sim.after(0.35, () => {
        if (!u.alive) return;
        const targets = sim
          .enemiesOf(u.team)
          .sort((a, b) => distance(a.hex, u.hex) - distance(b.hex, u.hex) || a.hp - b.hp || (a.id < b.id ? -1 : 1))
          .slice(0, 3);
        sim.cue('thornvolley', { unit: u, targets });
        for (const t of targets)
          sim.launch({ kind: 'thorn', source: u, target: t, speed: 18, onHit: (tgt) => sim.dealDamage(u, tgt, V(u, 'damage'), 'phys', { origin: 'skill' }) });
      }, { owner: u });
    },
  },

  // Kael — Hunter's Mark (arms Starfall Sigil via the Oathbond detector)
  huntersMark: {
    castTime: 0.6,
    castPoint: 0.35,
    cast(sim, u) {
      sim.after(0.35, () => {
        if (!u.alive) return;
        const enemies = sim.enemiesOf(u.team);
        if (!enemies.length) return;
        enemies.sort((a, b) => b.def.cost * 10 + b.star - (a.def.cost * 10 + a.star) || b.hp - a.hp || (a.id < b.id ? -1 : 1));
        const t = enemies[0];
        sim.cue('huntersMark.shot', { unit: u, target: t });
        sim.launch({
          kind: 'markshot', source: u, target: t,
          onHit: (tgt) => {
            sim.dealDamage(u, tgt, V(u, 'damage'), 'phys', { origin: 'skill' });
            if (tgt.alive) sim.addStatus(tgt, 'mark', 6, { source: u, data: { amp: V(u, 'amp') } });
          },
        });
      }, { owner: u });
    },
  },

  // Grokka — Bloodrage
  bloodrage: {
    castTime: 0.35,
    castPoint: 0.15,
    cast(sim, u) {
      sim.after(0.15, () => {
        if (!u.alive) return;
        sim.cue('bloodrage', { unit: u, duration: 5 });
        u.manaLockUntil = sim.time + 5;
        sim.addStatus(u, 'bloodrage', 5, {
          mods: { as: V(u, 'as') },
          onHit: (self, t, dealt) => {
            if (!t.hex) return;
            const splash = sim.enemiesInRadius(self.team, t.hex, 1).filter((e) => e !== t);
            if (splash.length) sim.cue('cleave', { unit: self, target: t, splash });
            for (const e of splash) sim.dealDamage(self, e, dealt > 0 ? sim.stat(self, 'ad') * 0.5 : 0, 'phys', { origin: 'attack' });
          },
        });
      }, { owner: u });
    },
  },

  // Oldbark — Grasping Roots
  graspingRoots: {
    castTime: 0.7,
    castPoint: 0.4,
    cast(sim, u) {
      sim.after(0.4, () => {
        if (!u.alive) return;
        const targets = sim.enemiesInRadius(u.team, u.hex, 2);
        sim.cue('graspingRoots', { unit: u, hex: u.hex, targets, radius: 2 });
        for (const e of targets) sim.addStatus(e, 'root', V(u, 'root'), { source: u, flags: { root: true } });
        const total = V(u, 'heal');
        sim.addStatus(u, 'regrowth', 3, { tickInterval: 0.5, onTick: (self) => sim.heal(self, self, total / 6) });
      }, { owner: u });
    },
  },

  // Dagna — Ward-Rune
  wardRune: {
    castTime: 0.6,
    castPoint: 0.35,
    cast(sim, u) {
      sim.after(0.35, () => {
        if (!u.alive) return;
        const allies = sim
          .alliesOf(u.team, { includeUntargetable: false })
          .sort((a, b) => a.hpPct - b.hpPct || (a.id < b.id ? -1 : 1))
          .slice(0, 2);
        sim.cue('wardRune', { unit: u, targets: allies });
        const burst = V(u, 'burst');
        for (const a of allies) {
          sim.addShield(a, V(u, 'shield'), 4, {
            id: 'ward',
            source: u,
            onEnd: (owner) => {
              if (!owner.alive || !owner.hex) return;
              sim.cue('wardRune.burst', { unit: owner, hex: owner.hex });
              for (const e of sim.enemiesInRadius(owner.team, owner.hex, 1)) sim.dealDamage(u, e, burst, 'magic', { origin: 'skill' });
            },
          });
        }
      }, { owner: u });
    },
  },

  // Vexmora — Soul Siphon (channel)
  soulSiphon: {
    castTime: 2.1,
    castPoint: 0.1,
    canCast: (sim, u) => !!currentOrNearest(sim, u),
    cast(sim, u) {
      const target = currentOrNearest(sim, u);
      const total = V(u, 'damage');
      const ticks = 8;
      u.channel = sim.run(
        (function* () {
          yield 0.1;
          sim.cue('siphon.start', { unit: u, target, duration: 2.0 });
          try {
            for (let i = 0; i < ticks; i++) {
              yield 0.25;
              if (!u.alive || !target.alive || sim.flag(target, 'untargetable')) break;
              const dealt = sim.dealDamage(u, target, total / ticks, 'magic', { origin: 'skill' });
              sim.heal(u, u, dealt * 0.5, { silent: true });
              if (!target.alive) {
                const husk = sim.spawn('husk', u.team, target.hex, { source: 'siphon' });
                if (husk) sim.cue('husk.rise', { unit: husk, from: u });
                break;
              }
            }
          } finally {
            // runs on normal completion and when a stun cancels the channel
            sim.cue('siphon.end', { unit: u, target });
            if (u.alive && u.state === 'cast') u.castRemaining = Math.min(u.castRemaining, 0.15);
          }
        })(),
        { owner: u, kind: 'channel', onDone: () => { u.channel = null; } },
      );
    },
  },

  // Maelis — Arcane Barrage
  arcaneBarrage: {
    castTime: 0.9,
    castPoint: 0.35,
    canCast: (sim, u) => !!currentOrNearest(sim, u),
    cast(sim, u) {
      const center = currentOrNearest(sim, u);
      sim.run(
        (function* () {
          yield 0.35;
          if (!u.alive) return;
          const pool = sim.enemiesInRadius(u.team, center.hex, 2);
          sim.cue('arcaneBarrage', { unit: u, center });
          for (let i = 0; i < 6; i++) {
            const alive = pool.filter((e) => e.alive);
            const t = alive.length ? sim.rng.pick(alive) : sim.nearestEnemy(u.team, u.hex);
            if (!t) break;
            sim.launch({ kind: 'arcane', source: u, target: t, onHit: (tgt) => sim.dealDamage(u, tgt, V(u, 'damage'), 'magic', { origin: 'skill' }) });
            yield 0.08;
            if (!u.alive) break;
          }
        })(),
        { owner: u },
      );
    },
  },

  // Tamsin - Hold the Line
  holdTheLine: {
    castTime: 0.6,
    castPoint: 0.35,
    cast(sim, u) {
      sim.after(0.35, () => {
        if (!u.alive) return;
        const targets = sim.enemiesInRadius(u.team, u.hex, 2);
        sim.cue('holdTheLine', { unit: u, hex: u.hex, radius: 2, targets });
        sim.addShield(u, V(u, 'shield'), 4, { id: 'bulwark', source: u });
        for (const e of targets) sim.addStatus(e, 'taunt', 2.5, { source: u, flags: { taunt: true } });
      }, { owner: u });
    },
  },

  // Morrow - Raise Husk
  raiseHusk: {
    castTime: 0.7,
    castPoint: 0.4,
    cast(sim, u) {
      sim.after(0.4, () => {
        if (!u.alive) return;
        const foe = sim.nearestEnemy(u.team, u.hex);
        const husk = sim.spawn('husk', u.team, foe ? foe.hex : u.hex, { hpOverride: V(u, 'huskHp'), source: 'raise' });
        if (husk) {
          husk.baseAd *= [1, 1.6, 2.6][u.star - 1];
          sim.cue('husk.rise', { unit: husk, from: u });
        }
        const hurt = sim.alliesOf(u.team, { includeUntargetable: false }).filter((a) => !a.isSummon).sort((a, b) => a.hpPct - b.hpPct || (a.id < b.id ? -1 : 1))[0];
        sim.cue('raiseHusk', { unit: u, husk, target: hurt });
        if (hurt) sim.heal(u, hurt, V(u, 'heal'));
      }, { owner: u });
    },
  },

  // Isolde - Consecration (a zone that outlives the cast)
  consecration: {
    castTime: 0.7,
    castPoint: 0.4,
    cast(sim, u) {
      sim.run(
        (function* () {
          yield 0.4;
          if (!u.alive) return;
          const hex = { ...u.hex };
          const team = u.team;
          sim.cue('consecration', { unit: u, hex, radius: 2, duration: 4 });
          for (let i = 0; i < 8; i++) {
            for (const a of sim.alliesInRadius(team, hex, 2)) sim.heal(u, a, V(u, 'heal') / 2);
            for (const e of sim.enemiesInRadius(team, hex, 2)) sim.dealDamage(u, e, V(u, 'damage') / 2, 'magic', { origin: 'skill' });
            yield 0.5;
          }
        })(),
        { owner: u },
      );
    },
  },

  // Ilyra - Moonlit Pounce (a kill lets her pounce again, once)
  moonlitPounce: {
    castTime: 0.75,
    castPoint: 0.45,
    canCast: (sim, u) => !!sim.nearestEnemy(u.team, u.hex),
    cast(sim, u) {
      sim.run(
        (function* () {
          yield 0.22;
          for (let leap = 0; leap < 2; leap++) {
            if (!u.alive || u.airborne) return;
            const near = sim.enemiesInRadius(u.team, u.hex, 4).sort((a, b) => a.hp - b.hp || (a.id < b.id ? -1 : 1));
            const t = near[0] || sim.nearestEnemy(u.team, u.hex);
            if (!t) return;
            const from = { ...u.hex };
            const spot = neighbors(t.hex).filter((h) => sim.isFree(h)).sort((a, b) => distance(b, from) - distance(a, from) || a.q - b.q)[0];
            if (spot && distance(from, t.hex) > 0) sim.relocate(u, spot, { duration: 0.2, kind: 'blink' });
            sim.cue('pounce', { unit: u, target: t, from, leap, lead: 0.23 });
            yield 0.23;
            if (!u.alive) return;
            if (t.alive) sim.dealDamage(u, t, sim.stat(u, 'ad') * V(u, 'mult'), 'phys', { origin: 'skill', canCrit: true });
            u.target = t.alive ? t : null;
            if (t.alive) return;
            u.castRemaining = Math.max(u.castRemaining, 0.45);
            yield 0.12;
          }
        })(),
        { owner: u },
      );
    },
  },

  // Morvane - Oathbreaker's Charge
  oathbreakerCharge: {
    castTime: 0.95,
    castPoint: 0.42,
    canCast: (sim, u) => !!sim.nearestEnemy(u.team, u.hex),
    cast(sim, u) {
      sim.run(
        (function* () {
          yield 0.42;
          if (!u.alive || u.airborne) return;
          const reach = sim.enemiesInRadius(u.team, u.hex, 4).sort((a, b) => distance(b.hex, u.hex) - distance(a.hex, u.hex) || (a.id < b.id ? -1 : 1));
          const t = reach[0] || sim.nearestEnemy(u.team, u.hex);
          if (!t) return;
          const from = { ...u.hex };
          const path = line(from, t.hex);
          const last = path[path.length - 1];
          const prev = path[path.length - 2] || from;
          const beyond = { q: last.q * 2 - prev.q, r: last.r * 2 - prev.r };
          const free = (h) => sim.isFree(h) || (h.q === from.q && h.r === from.r);
          const stops = [beyond, ...neighbors(last), ...path.slice(1).reverse()].filter(free);
          const stop = stops[0] || from;
          const victims = sim.enemiesOf(u.team).filter((e) => path.some((h) => h.q === e.hex.q && h.r === e.hex.r));
          const dur = 0.1 + 0.055 * path.length;
          sim.cue('charge', { unit: u, from, to: stop, path, duration: dur });
          if (stop !== from) sim.relocate(u, stop, { duration: dur, kind: 'charge' });
          let total = 0;
          victims.sort((a, b) => distance(a.hex, from) - distance(b.hex, from));
          for (const e of victims) {
            yield dur / (victims.length + 1);
            if (!e.alive) continue;
            const dealt = sim.dealDamage(u, e, V(u, 'damage'), 'phys', { origin: 'skill' });
            sim.cue('charge.hit', { unit: u, target: e });
            total += dealt;
          }
          if (u.alive && total > 0) sim.addShield(u, total * 0.4, 4, { id: 'oathbreaker', source: u });
        })(),
        { owner: u },
      );
    },
  },

  // Cinderheart - Magma Core
  magmaCore: {
    castTime: 0.8,
    castPoint: 0.45,
    cast(sim, u) {
      sim.after(0.45, () => {
        if (!u.alive) return;
        const targets = sim.enemiesInRadius(u.team, u.hex, 2);
        sim.cue('magmaCore', { unit: u, hex: u.hex, radius: 2, targets });
        sim.addStatus(u, 'molten', 4, { mods: { dr: 0.25 } });
        for (const e of targets) {
          sim.dealDamage(u, e, V(u, 'damage'), 'magic', { origin: 'skill' });
          if (e.alive) sim.addStatus(e, 'burn', 4, { source: u, tickInterval: 1, onTick: (self) => sim.dealDamage(u, self, V(u, 'burn'), 'magic', { origin: 'skill' }) });
        }
      }, { owner: u });
    },
  },

  // Mossfang - Spore Gale
  sporeGale: {
    castTime: 1.0,
    castPoint: 0.5,
    canCast: (sim, u) => sim.enemiesInRadius(u.team, u.hex, 3).length > 0,
    cast(sim, u) {
      sim.run(
        (function* () {
          yield 0.5;
          if (!u.alive) return;
          const foes = sim.enemiesOf(u.team);
          let best = null;
          for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const dir = { x: Math.cos(a), z: Math.sin(a) };
            const hexes = sim.coneHexes(u.hex, dir.x, dir.z, 3);
            const n = foes.filter((e) => hexes.some((h) => h.q === e.hex.q && h.r === e.hex.r)).length;
            if (!best || n > best.n) best = { n, dir, hexes };
          }
          const inside = (x) => best.hexes.some((h) => h.q === x.hex.q && h.r === x.hex.r);
          sim.cue('sporeGale', { unit: u, dir: best.dir, hexes: best.hexes, length: 3 });
          yield 0.18;
          for (const e of sim.enemiesOf(u.team).filter(inside)) {
            sim.dealDamage(u, e, V(u, 'damage'), 'magic', { origin: 'skill' });
            if (e.alive) sim.addStatus(e, 'root', 1.5, { source: u, flags: { root: true } });
          }
          for (const a of sim.alliesOf(u.team, { includeUntargetable: false }).filter((x) => x === u || inside(x))) sim.heal(u, a, V(u, 'heal'));
        })(),
        { owner: u },
      );
    },
  },

  // Thrain - Verdict of the Deep
  verdict: {
    castTime: 1.05,
    castPoint: 0.72,
    canCast: (sim, u) => !!sim.nearestEnemy(u.team, u.hex),
    cast(sim, u) {
      sim.run(
        (function* () {
          yield 0.22;
          if (!u.alive || u.airborne) return;
          const foes = sim.enemiesOf(u.team);
          let best = u.hex;
          let score = -1;
          for (const h of sim.layout.all()) {
            if (!sim.isFree(h) && !(h.q === u.hex.q && h.r === u.hex.r)) continue;
            const v = foes.filter((e) => distance(e.hex, h) <= 1).length * 100 - distance(h, u.hex);
            if (v > score) {
              score = v;
              best = h;
            }
          }
          const from = { ...u.hex };
          sim.cue('verdict.leap', { unit: u, from, to: best, duration: 0.5 });
          sim.addStatus(u, 'leaping', 0.5, { flags: { untargetable: true, ccImmune: true } });
          sim.relocate(u, best, { duration: 0.5, kind: 'slam' });
          yield 0.5;
          if (!u.alive) return;
          const hit = sim.enemiesInRadius(u.team, u.hex, 1);
          sim.cue('verdict.slam', { unit: u, hex: u.hex, radius: 1, targets: hit });
          sim.cue('camera:shake', { strength: 0.3, duration: 0.35 });
          for (const e of hit) {
            sim.dealDamage(u, e, V(u, 'damage'), 'phys', { origin: 'skill' });
            if (e.alive) sim.addStatus(e, 'stun', V(u, 'stun'), { source: u, flags: { stun: true } });
          }
        })(),
        { owner: u },
      );
    },
  },

  // The Hollow King - Sunder the Living
  sunder: {
    castTime: 0.95,
    castPoint: 0.55,
    cast(sim, u) {
      sim.after(0.55, () => {
        if (!u.alive) return;
        const targets = sim.enemiesInRadius(u.team, u.hex, 2);
        sim.cue('sunder', { unit: u, hex: u.hex, radius: 2, targets });
        sim.cue('camera:shake', { strength: 0.22, duration: 0.3 });
        for (const e of targets) {
          sim.dealDamage(u, e, V(u, 'damage'), 'phys', { origin: 'skill' });
          if (e.alive) sim.addStatus(e, 'frozen', 1, { source: u, flags: { stun: true } });
        }
      }, { owner: u });
    },
  },
};

/** Always-on hero passives, keyed by hero id. */
export const PASSIVES = {
  // Mossfang - Old Growth: once per battle, bark over at 30% HP
  mossfang: {
    onDamaged(sim, u) {
      if (u.trait.oldGrowth || u.hpPct >= 0.3) return;
      u.trait.oldGrowth = true;
      sim.cue('mossfang.bark', { unit: u, duration: 2 });
      sim.addStatus(u, 'barkskin', 2, { flags: { invulnerable: true, ccImmune: true }, tickInterval: 0.25, onTick: (self) => sim.heal(self, self, self.maxHp * 0.0375, { silent: true }) });
    },
  },
};
