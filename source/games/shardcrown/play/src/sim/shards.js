import { SHARDS } from '../data/shards.js';
import { distance } from '../hex/Hex.js';

/** Combat effects of the Crown Shards a side owns (numbers in data/shards.js). */
export class ShardSystem {
  constructor(sim, owned, act = 1) {
    this.sim = sim;
    this.act = act;
    this.owned = { A: new Set(owned.A || []), B: new Set(owned.B || []) };
    this.used = {};
    this.timer = { A: 0, B: 0 };
    this.any = this.owned.A.size + this.owned.B.size > 0;
  }

  has(team, id) {
    return this.owned[team].has(id);
  }

  v(id, k) {
    const x = SHARDS[id].v[k];
    return Array.isArray(x) ? x[Math.min(3, this.act - 1)] : x;
  }

  heroes(team) {
    return this.sim.units.filter((u) => u.alive && u.team === team && !u.isSummon);
  }

  bondCooldown(team) {
    return this.has(team, 'echo') ? 1 - this.v('echo', 'cdr') : 1;
  }

  comboMult(team) {
    return this.has(team, 'echo') ? 1 + this.v('echo', 'dmg') : 1;
  }

  applyAtStart() {
    if (!this.any) return;
    for (const team of ['A', 'B']) {
      const mine = this.heroes(team);
      const has = (id) => this.has(team, id);
      const grow = (u, pct) => {
        u.maxHp = Math.round(u.maxHp * (1 + pct));
        u.hp = u.maxHp;
      };
      for (const u of mine) {
        const m = u.traitMods;
        if (has('whetstone')) m.adPct += this.v('whetstone', 'ad');
        if (has('wardstone')) {
          m.armor += this.v('wardstone', 'res');
          m.mr += this.v('wardstone', 'res');
        }
        if (has('heartwood')) grow(u, this.v('heartwood', 'hp'));
        if (has('quicksilver')) m.as += this.v('quicksilver', 'as');
        if (has('runeglass')) m.sp += this.v('runeglass', 'sp');
        if (has('crimson')) m.omnivamp += this.v('crimson', 'vamp');
        if (has('kindled') && u.manaMax > 0) u.mana = Math.min(u.manaMax, u.mana + this.v('kindled', 'mana'));
      }
      if (has('champion') && mine.length) {
        const best = mine.slice().sort((a, b) => b.def.cost * 3 ** (b.star - 1) - a.def.cost * 3 ** (a.star - 1) || (a.id < b.id ? -1 : 1))[0];
        grow(best, this.v('champion', 'hp'));
        best.traitMods.adPct += this.v('champion', 'ad');
        best.traitMods.sp += this.v('champion', 'sp');
        best.trait.champion = true;
      }
    }
  }

  onBattleStart() {
    if (!this.any) return;
    const sim = this.sim;
    for (const team of ['A', 'B']) {
      const has = (id) => this.has(team, id);
      const mine = this.heroes(team);
      const foes = sim.enemiesOf(team);
      if (has('banner') && mine.length) {
        const front = team === 'A' ? Math.max(...mine.map((u) => u.hex.r)) : Math.min(...mine.map((u) => u.hex.r));
        for (const u of mine.filter((x) => x.hex.r === front)) sim.addShield(u, u.maxHp * this.v('banner', 'shield'), this.v('banner', 'dur'), { id: 'banner', source: u });
      }
      if (has('frostglass')) {
        for (const e of foes) sim.addStatus(e, 'chill', this.v('frostglass', 'dur'), { mods: { as: -this.v('frostglass', 'slow') } });
        sim.cue('shard.chill', { team, targets: foes });
      }
      if (has('winter')) {
        const t = foes.slice().sort((a, b) => b.maxHp * b.baseAd - a.maxHp * a.baseAd || (a.id < b.id ? -1 : 1))[0];
        if (t) {
          sim.addStatus(t, 'frozen', this.v('winter', 'dur'), { flags: { stun: true } });
          sim.cue('shard.winter', { team, target: t });
        }
        for (const u of mine) sim.addStatus(u, 'winterguard', 8, { mods: { dr: this.v('winter', 'dr') } });
      }
      for (const u of mine) if (u.trait.champion) sim.cue('shard.champion', { unit: u });
    }
  }

  tick(dt) {
    if (!this.any) return;
    const sim = this.sim;
    for (const team of ['A', 'B']) {
      if (!this.has(team, 'falling')) continue;
      this.timer[team] += dt;
      if (this.timer[team] < this.v('falling', 'every')) continue;
      this.timer[team] = 0;
      const dmg = this.v('falling', 'dmg');
      sim.run(
        (function* (self) {
          for (let i = 0; i < SHARDS.falling.v.stars; i++) {
            const t = sim.rng.pick(sim.enemiesOf(team));
            const src = self.heroes(team)[0] || null;
            if (!t || !src) return;
            const hex = { ...t.hex };
            sim.cue('shard.star', { hex, lead: 0.4 });
            sim.after(0.4, () => {
              for (const e of sim.enemiesInRadius(team, hex, 1)) sim.dealDamage(src, e, dmg, 'magic', { origin: 'trait' });
            });
            yield 0.22;
          }
        })(this),
      );
    }
  }

  onAttackHit(u, t) {
    if (!this.any || !t) return;
    const sim = this.sim;
    if (!u.isSummon && this.has(u.team, 'storm')) {
      u.trait.stormHits = (u.trait.stormHits || 0) + 1;
      if (u.trait.stormHits >= this.v('storm', 'every')) {
        u.trait.stormHits = 0;
        const chain = [];
        let from = t.hex || u.hex;
        const pool = sim.enemiesOf(u.team);
        while (chain.length < this.v('storm', 'jumps') && pool.length) {
          pool.sort((a, b) => distance(a.hex, from) - distance(b.hex, from) || (a.id < b.id ? -1 : 1));
          if (distance(pool[0].hex, from) > 3) break;
          const e = pool.shift();
          chain.push(e);
          from = e.hex;
        }
        if (chain.length) sim.cue('shard.storm', { unit: u, chain });
        for (const e of chain) sim.dealDamage(u, e, this.v('storm', 'dmg'), 'magic', { origin: 'trait' });
      }
    }
    if (u.range <= 1 && u.alive && !t.isSummon && this.has(t.team, 'bramble')) sim.dealDamage(t, u, this.v('bramble', 'thorns'), 'magic', { origin: 'trait', silent: true });
  }

  /** Phoenix Ember: the first hero to fall gets back up. */
  preventDeath(u) {
    if (!this.any || u.isSummon || !this.has(u.team, 'phoenix') || this.used[`phoenix:${u.team}`]) return false;
    this.used[`phoenix:${u.team}`] = true;
    u.hp = Math.round(u.maxHp * this.v('phoenix', 'hp'));
    this.sim.addStatus(u, 'reborn', 1.2, { flags: { invulnerable: true, ccImmune: true } });
    this.sim.cue('shard.phoenix', { unit: u });
    return true;
  }

  onDeath(u) {
    if (!this.any) return;
    const team = u.team === 'A' ? 'B' : 'A';
    if (!this.has(team, 'hunger')) return;
    const mine = this.heroes(team);
    for (const a of mine) {
      a.traitMods.adPct += this.v('hunger', 'ad');
      a.traitMods.sp += this.v('hunger', 'sp');
      this.sim.heal(a, a, a.maxHp * this.v('hunger', 'heal'), { silent: true });
    }
    this.sim.cue('shard.hunger', { from: u, targets: mine });
  }
}
