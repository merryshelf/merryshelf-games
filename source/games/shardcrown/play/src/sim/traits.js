import { countTraits } from '../data/traits.js';
import { heroDef } from '../data/heroes.js';
import { distance, neighbors } from '../hex/Hex.js';

/**
 * Trait effects. Counts are fixed at battle start (summons never count); effects
 * are applied as permanent unit modifiers plus a few hooks (tick / damaged / death).
 */
export class TraitSystem {
  constructor(sim) {
    this.sim = sim;
    this.active = {
      A: countTraits(sim.units.filter((u) => u.team === 'A'), heroDef),
      B: countTraits(sim.units.filter((u) => u.team === 'B'), heroDef),
    };
    this._auraTimer = 0;
    this._regenTimer = 0;
  }

  tier(team, id) {
    const t = this.active[team][id];
    return t ? t.tier : 0;
  }

  applyAtStart() {
    for (const u of this.sim.units) this.applyToUnit(u);
    this._updateFormation();
  }

  applyToUnit(u) {
    const tier = (id) => this.tier(u.team, id);
    const def = u.def;
    const has = (id) => !u.isSummon && (def.faction === id || def.classes.includes(id));
    const m = u.traitMods;

    const vg = tier('vanguard');
    if (vg && has('vanguard')) {
      m.armor += [0, 25, 55, 100][vg];
      m.mr += [0, 25, 55, 100][vg];
    }
    const my = tier('mystic');
    if (my) {
      m.mr += [0, 15, 30][my];
      m.manaRegen += [0, 2, 4][my];
    }
    const ar = tier('arcanist');
    if (ar) m.sp += [0, 15, 30][ar] * (has('arcanist') ? 2 : 1);
    const rg = tier('ranger');
    if (rg && has('ranger')) u.trait.rangerPerStack = [0, 0.06, 0.12][rg];
    const bz = tier('berserker');
    if (bz && has('berserker')) {
      u.trait.berserkAs = [0, 0.4, 0.8][bz];
      u.trait.berserkVamp = [0, 0.1, 0.2][bz];
    }
    const um = tier('umbral');
    if (um && has('umbral')) m.omnivamp += [0, 0.15, 0.3][um];
    const el = tier('elderglade');
    if (el && has('elderglade')) {
      u.trait.stillRegen = [0, 0.02, 0.04][el];
      if (el >= 2) u.trait.stillAs = 0.2;
    }
    const rh = tier('runeholt');
    if (rh && has('runeholt')) {
      u.trait.runeShield = [0, 0.25, 0.45][rh];
      u.trait.runeBurst = rh >= 2 ? 150 : 0;
    }
    const dm = tier('dawnmarch');
    if (dm >= 2 && has('dawnmarch')) m.as += 0.15;
  }

  /** Shades step out of the dark behind the enemy line shortly after the horn. */
  onBattleStart() {
    const sim = this.sim;
    for (const team of ['A', 'B']) {
      if (!this.tier(team, 'shade')) continue;
      const shades = sim.units.filter((u) => u.team === team && !u.isSummon && u.def.classes.includes('shade'));
      shades.forEach((u, i) =>
        sim.after(0.45 + i * 0.12, () => {
          if (!u.alive || u.performing || u.airborne) return;
          const deep = team === 'A' ? 1 : -1;
          const foes = sim.enemiesOf(team).sort((a, b) => deep * (b.hex.r - a.hex.r) || a.maxHp - b.maxHp || (a.id < b.id ? -1 : 1));
          const t = foes[Math.min(i, foes.length - 1)];
          if (!t) return;
          const spot = neighbors(t.hex).filter((h) => sim.isFree(h)).sort((a, b) => deep * (b.r - a.r) || a.q - b.q)[0] || sim.nearestFreeHex(t.hex);
          if (!spot) return;
          sim.cue('shade.leap', { unit: u, from: { ...u.hex }, to: spot });
          sim.relocate(u, spot, { duration: 0.32, kind: 'blink' });
          u.state = 'idle';
          u.move = null;
          u.target = t;
          sim.addStatus(u, 'shadowstep', 4, { mods: { crit: 0.3 } });
        }),
      );
    }
  }

  _updateFormation() {
    const sim = this.sim;
    for (const team of ['A', 'B']) {
      const dm = this.tier(team, 'dawnmarch');
      const allies = sim.units.filter((u) => u.alive && u.team === team);
      const bearers = allies.filter((u) => !u.isSummon && u.def.faction === 'dawnmarch' && !u.airborne);
      for (const u of allies) {
        let bonus = 0;
        if (dm && !u.airborne) {
          for (const b of bearers) {
            if (b !== u && distance(b.hex, u.hex) <= 1) {
              bonus = [0, 20, 45][dm];
              break;
            }
          }
        }
        if (bonus !== u.formation) {
          u.formation = bonus;
          sim.bus.emit('trait:formation', { unit: u, bonus });
        }
      }
    }
  }

  tick(dt) {
    const sim = this.sim;
    this._auraTimer += dt;
    if (this._auraTimer >= 0.25) {
      this._auraTimer -= 0.25;
      this._updateFormation();
    }
    for (const u of sim.units) {
      if (u.alive && u.traitMods.manaRegen) sim.gainMana(u, u.traitMods.manaRegen * dt);
    }
    this._regenTimer += dt;
    if (this._regenTimer >= 1) {
      this._regenTimer -= 1;
      for (const u of sim.units) {
        if (!u.alive || !u.trait.stillRegen || u.hp >= u.maxHp) continue;
        if (sim.time - u.lastMovedAt >= 2 && !u.airborne) sim.heal(u, u, u.maxHp * u.trait.stillRegen, { silent: true });
      }
    }
  }

  onDamaged(u) {
    const sim = this.sim;
    if (u.trait.runeShield && !u.trait.runeUsed && u.hpPct < 0.5) {
      u.trait.runeUsed = true;
      const burst = u.trait.runeBurst;
      sim.cue('rune.shield', { unit: u });
      sim.addShield(u, u.maxHp * u.trait.runeShield, 4, {
        id: 'rune',
        source: u,
        onEnd: (owner) => {
          if (!burst || !owner.alive) return;
          sim.cue('rune.burst', { unit: owner, hex: owner.hex });
          for (const e of sim.enemiesInRadius(owner.team, owner.hex, 1)) sim.dealDamage(owner, e, burst, 'magic', { origin: 'trait' });
        },
      });
    }
  }

  onDeath(u) {
    const sim = this.sim;
    for (const team of ['A', 'B']) {
      if (team === u.team || this.tier(team, 'umbral') < 2) continue;
      const husks = sim.units.filter((x) => x.alive && x.team === team && x.heroId === 'husk').length;
      if (husks >= 3 || !u.hex) continue;
      const h = sim.spawn('husk', team, u.hex, { source: 'umbral' });
      if (h) sim.cue('husk.rise', { unit: h });
    }
  }
}
