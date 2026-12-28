import { STAR_MULT } from '../data/heroes.js';

/** Runtime combat unit. Plain data; behaviour lives in CombatSim. */
export class Unit {
  constructor(id, def, { team, star = 1, hex, cardId = null, summon = false, hpOverride = null, boss = null }) {
    this.id = id;
    this.heroId = def.id;
    this.def = def;
    this.team = team;
    this.star = star;
    this.cardId = cardId;
    this.isSummon = summon || !!def.summon;
    const m = STAR_MULT[star - 1];
    const s = def.stats;
    this.boss = boss; // act boss modifiers (data/acts.js) or null
    this.maxHp = Math.round((hpOverride ?? s.hp) * (hpOverride ? 1 : m) * (boss ? boss.hp : 1));
    this.hp = this.maxHp;
    this.baseAd = s.ad * m * (boss ? boss.ad : 1);
    this.baseAs = s.as;
    this.range = s.range;
    this.baseArmor = s.armor;
    this.baseMr = s.mr;
    this.manaMax = s.manaMax;
    this.mana = s.mana;
    this.hex = hex ? { ...hex } : null;
    this.startHex = hex ? { ...hex } : null;
    this.alive = true;
    this.state = 'idle'; // idle | move | attack | cast | dead
    this.performing = false; // controlled by an Oathbond script
    this.airborne = false;
    this.target = null;
    this.attackTarget = null;
    this.attackCd = 0;
    this.windup = 0;
    this.castRemaining = 0;
    this.manaLockUntil = 0;
    this.move = null; // { from, to, elapsed, duration }
    this.lastMovedAt = 0;
    this.repathAt = 0;
    this.rangerStacks = 0;
    this.shields = [];
    this.statuses = new Map();
    // permanent trait modifiers, set by sim/traits.js at battle start
    this.traitMods = { armor: 0, mr: 0, sp: 0, as: 0, omnivamp: 0, manaRegen: 0, crit: 0, adPct: 0, dr: 0 };
    this.trait = {};
    this.formation = 0; // dynamic Dawnmarch bonus
    this.dmgDealt = 0;
    this.dmgTaken = 0;
    this.healingDone = 0;
  }

  get hpPct() {
    return this.hp / this.maxHp;
  }

  get shieldTotal() {
    let s = 0;
    for (const sh of this.shields) s += sh.amount;
    return s;
  }
}
