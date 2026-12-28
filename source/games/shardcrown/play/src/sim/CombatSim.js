import { trialMods } from '../data/trials.js';
import { EventBus } from '../core/EventBus.js';
import { Rng } from '../core/Rng.js';
import { key, distance, spiral } from '../hex/Hex.js';
import { firstStep, nearestFree } from '../hex/Pathfinder.js';
import { heroDef } from '../data/heroes.js';
import { RULES } from '../data/rules.js';
import { Scheduler } from './Scheduler.js';
import { Unit } from './Unit.js';
import { SKILLS, PASSIVES } from './skills.js';
import { ShardSystem } from './shards.js';
import { BossSystem } from './bosses.js';
import { TraitSystem } from './traits.js';

const MOVE_TIME = 0.5; // seconds per hex
const PROJECTILE_SPEED = { arrow: 15, markshot: 24, arcane: 11, shadowbolt: 12, ember: 12, bolt: 12, spore: 10, default: 14 };
const CC_FLAGS = ['stun', 'root', 'silence', 'taunt'];
const BOSS_CC = 0.4; // crowd control lasts this share of its duration on an act boss
const MAX_HUSKS = 6; // per team

/**
 * Deterministic combat simulation. Never touches rendering: everything the view
 * needs is published on `this.bus`. Construct, attach extensions (Oathbonds),
 * subscribe views, then call start() and tick() at a fixed rate.
 *
 * armies: { A: [{ heroId, star, hex, cardId, boss? }], B: [...] }   (A = player side)
 * shards: { A: [shardId, ...] }   Crown Shards owned by a side; act scales some of them
 */
export class CombatSim {
  constructor({ layout, armies, seed = 1, tickRate = RULES.tickRate, bus = null, shards = {}, act = 1, trial = 0 }) {
    this.trial = trialMods(trial); // Crown Trials make the enemy side stronger
    this.layout = layout;
    this.bus = bus || new EventBus('sim');
    this.rng = new Rng(seed);
    this.dt = 1 / tickRate;
    this.time = 0;
    this.tickCount = 0;
    this.units = [];
    this.occ = new Map();
    this.projectiles = [];
    this.scheduler = new Scheduler();
    this.oathbonds = null; // set by OathbondDirector.attach()
    this.ended = false;
    this.result = null;
    this.overtimeMult = 1;
    this._nextId = 1;
    this._nextProjectile = 1;
    this._armies = armies;
    for (const team of ['A', 'B']) {
      for (const a of armies[team] || []) this._createUnit(a.heroId, team, a.hex, { star: a.star, cardId: a.cardId, boss: a.boss });
    }
    this.act = act;
    this.traits = new TraitSystem(this);
    this.shards = new ShardSystem(this, shards, act);
    this.bosses = new BossSystem(this);
  }

  // ------------------------------------------------------------------ lifecycle

  start() {
    this.traits.applyAtStart();
    this.shards.applyAtStart();
    for (const u of this.units) this.bus.emit('unit:spawn', { unit: u, initial: true });
    this.bus.emit('battle:start', { sim: this, traits: this.traits.active });
    this.traits.onBattleStart();
    this.shards.onBattleStart();
    this.bosses.start();
  }

  tick() {
    if (this.ended) return;
    const dt = this.dt;
    this.time += dt;
    this.tickCount++;
    if (this.time > RULES.overtimeAt) this.overtimeMult = 1 + (this.time - RULES.overtimeAt) * 0.12;
    this.scheduler.update(dt);
    this._updateProjectiles(dt);
    this._updateStatuses(dt);
    this.traits.tick(dt);
    this.shards.tick(dt);
    for (const u of this.units) if (u.alive) this._updateUnit(u, dt);
    this._checkEnd();
  }

  /** Run headless until the battle ends (tests, auto-resolve). */
  runToEnd(maxSeconds = RULES.combatTimeout + 1) {
    const maxTicks = Math.ceil(maxSeconds / this.dt);
    while (!this.ended && this.tickCount < maxTicks) this.tick();
    return this.result;
  }

  // ------------------------------------------------------------------ queries

  get living() {
    return this.units.filter((u) => u.alive);
  }

  alliesOf(team, { includeUntargetable = true } = {}) {
    return this.units.filter((u) => u.alive && u.team === team && (includeUntargetable || !this.flag(u, 'untargetable')));
  }

  enemiesOf(team) {
    return this.units.filter((u) => u.alive && u.team !== team && !this.flag(u, 'untargetable'));
  }

  enemiesInRadius(team, hex, r) {
    return this.enemiesOf(team).filter((u) => u.hex && distance(u.hex, hex) <= r);
  }

  alliesInRadius(team, hex, r) {
    return this.alliesOf(team, { includeUntargetable: false }).filter((u) => u.hex && distance(u.hex, hex) <= r);
  }

  nearestEnemy(team, hex) {
    let best = null;
    let bd = Infinity;
    for (const e of this.enemiesOf(team)) {
      const d = distance(e.hex, hex);
      if (d < bd || (d === bd && best && (e.hp < best.hp || (e.hp === best.hp && e.id < best.id)))) {
        best = e;
        bd = d;
      }
    }
    return best;
  }

  unitAt(hex) {
    return this.occ.get(key(hex)) || null;
  }

  isFree(hex) {
    return this.layout.inBounds(hex) && !this.occ.has(key(hex));
  }

  nearestFreeHex(hex) {
    return nearestFree(hex, (h) => this.isFree(h), (h) => this.layout.inBounds(h), (a, b) => a.r - b.r || a.q - b.q);
  }

  /** Board hex with the most enemies of `team` within `radius`; ties go to the hex closest to `tieHex`. */
  bestClusterHex(team, radius, tieHex) {
    const enemies = this.enemiesOf(team);
    let best = null;
    let bestScore = -1;
    for (const h of this.layout.all()) {
      let n = 0;
      for (const e of enemies) if (distance(e.hex, h) <= radius) n++;
      const score = n * 1000 - (tieHex ? distance(h, tieHex) : 0);
      if (score > bestScore) {
        bestScore = score;
        best = h;
      }
    }
    return best;
  }

  stat(u, name) {
    let v = 0;
    switch (name) {
      case 'ad':
        v = u.traitMods.adPct;
        for (const s of u.statuses.values()) if (s.mods && s.mods.adPct) v += s.mods.adPct;
        v = u.baseAd * Math.max(0.2, 1 + v);
        break;
      case 'armor':
        v = u.baseArmor + u.traitMods.armor + u.formation;
        break;
      case 'mr':
        v = u.baseMr + u.traitMods.mr + u.formation;
        break;
      case 'sp':
        v = u.traitMods.sp;
        break;
      case 'crit':
        v = 0.1 + u.traitMods.crit;
        break;
      case 'omnivamp':
        v = u.traitMods.omnivamp + (u.hpPct < 0.5 ? u.trait.berserkVamp || 0 : 0);
        break;
      case 'dr':
        v = u.traitMods.dr;
        break;
      case 'as': {
        let bonus = u.traitMods.as + u.rangerStacks * (u.trait.rangerPerStack || 0);
        if (u.hpPct < 0.5) bonus += u.trait.berserkAs || 0;
        if (u.trait.stillAs && this.time - u.lastMovedAt >= 2) bonus += u.trait.stillAs;
        for (const s of u.statuses.values()) if (s.mods && s.mods.as) bonus += s.mods.as;
        return Math.min(3, Math.max(0.2, u.baseAs * (1 + bonus)));
      }
      default:
        v = 0;
    }
    for (const s of u.statuses.values()) if (s.mods && s.mods[name]) v += s.mods[name];
    if (name === 'dr') return Math.min(0.8, v);
    return v;
  }

  flag(u, name) {
    for (const s of u.statuses.values()) if (s.flags && s.flags[name]) return true;
    return false;
  }

  isCC(u) {
    return this.flag(u, 'stun') || this.flag(u, 'root');
  }

  // ------------------------------------------------------------------ units

  _createUnit(heroId, team, hex, { star = 1, cardId = null, summon = false, hpOverride = null, boss = null } = {}) {
    const def = heroDef(heroId);
    if (!def) throw new Error(`Unknown hero ${heroId}`);
    const u = new Unit(`u${this._nextId++}`, def, { team, star, hex, cardId, summon, hpOverride, boss });
    if (team === 'B') {
      u.maxHp = u.hp = Math.round(u.maxHp * this.trial.hp);
      u.baseAd *= this.trial.ad;
    }
    this.units.push(u);
    if (hex) this.occ.set(key(hex), u);
    return u;
  }

  /** Spawn a unit mid-battle (summons). Returns null if no free hex is available. */
  spawn(heroId, team, nearHex, opts = {}) {
    if (heroId === 'husk' && this.units.filter((x) => x.alive && x.team === team && x.heroId === 'husk').length >= MAX_HUSKS) return null;
    const hex = this.nearestFreeHex(nearHex);
    if (!hex) return null;
    const u = this._createUnit(heroId, team, hex, { summon: true, ...opts });
    this.traits.applyToUnit(u);
    this.bus.emit('unit:spawn', { unit: u, initial: false, source: opts.source || null });
    return u;
  }

  /** Remove a unit from the grid (it keeps its last hex for the view). */
  lift(u) {
    if (u.hex && this.occ.get(key(u.hex)) === u) this.occ.delete(key(u.hex));
    u.airborne = true;
    u.move = null;
  }

  /** Put a lifted unit back on the grid at `hex` (reserves it immediately). */
  placeAt(u, hex) {
    if (u.hex && this.occ.get(key(u.hex)) === u) this.occ.delete(key(u.hex));
    u.hex = { ...hex };
    this.occ.set(key(hex), u);
    u.airborne = false;
    u.lastMovedAt = this.time;
  }

  /** Teleport/relocate a grounded unit (blinks, leaps). Emits unit:relocate for the view. */
  relocate(u, hex, { duration = 0.3, kind = 'leap' } = {}) {
    const from = u.hex;
    this.placeAt(u, hex);
    this.bus.emit('unit:relocate', { unit: u, from, to: hex, duration, kind });
  }

  /** Toggle script control (Oathbonds). Performers ignore crowd control and skip their AI. */
  perform(units, on) {
    for (const u of units) {
      if (!u) continue;
      u.performing = on;
      if (on) {
        u.state = 'cast';
        u.move = null;
        this.addStatus(u, 'performing', 99, { flags: { ccImmune: true } });
      } else {
        this.removeStatus(u, 'performing');
        if (u.alive) u.state = 'idle';
      }
    }
  }

  _updateUnit(u, dt) {
    u.attackCd -= dt;
    if (u.performing || u.airborne) return;

    if (u.state === 'move') {
      u.move.elapsed += dt;
      if (u.move.elapsed >= u.move.duration - 1e-9) {
        u.state = 'idle';
        u.move = null;
      } else return;
    }

    if (this.flag(u, 'stun')) {
      if (u.state === 'attack') u.state = 'idle';
      if (u.state === 'cast' && u.channel) this.scheduler.cancel(u.channel);
      if (u.state === 'cast') u.state = 'idle';
      return;
    }

    if (u.state === 'cast') {
      u.castRemaining -= dt;
      if (u.castRemaining <= 0) u.state = 'idle';
      else return;
    }

    if (u.state === 'attack') {
      u.windup -= dt;
      if (u.windup <= 0) {
        u.state = 'idle';
        this._resolveAttack(u);
      }
      return;
    }

    // ---- idle: cast, attack or move
    if (u.manaMax > 0 && u.mana >= u.manaMax && u.def.skill && !this.flag(u, 'silence')) {
      if (this._startCast(u)) return;
    }

    const t = this._acquireTarget(u);
    if (!t) return;
    const d = distance(u.hex, t.hex);
    if (d <= u.range) {
      if (u.attackCd <= 0) this._startAttack(u, t);
      return;
    }
    if (this.flag(u, 'root')) return;
    if (this.time < u.repathAt) return;
    const step = firstStep(
      u.hex,
      (h) => distance(h, t.hex) <= u.range,
      (h) => this.isFree(h),
      t.hex,
    );
    if (step) this._startMove(u, step);
    else {
      // blocked: try a neighbour that gets closer, otherwise wait a moment and re-target
      u.repathAt = this.time + 0.25;
      u.target = null;
    }
  }

  _acquireTarget(u) {
    const taunt = u.statuses.get('taunt');
    if (taunt && taunt.source && taunt.source.alive) return (u.target = taunt.source);
    const cur = u.target;
    if (cur && cur.alive && !this.flag(cur, 'untargetable')) {
      // keep the current target while it is in range; otherwise allow switching to something closer
      if (distance(u.hex, cur.hex) <= u.range) return cur;
    }
    const n = this.nearestEnemy(u.team, u.hex);
    if (n !== cur) {
      u.target = n;
      if (n) this.bus.emit('unit:target', { unit: u, target: n });
    }
    return n;
  }

  _startMove(u, to) {
    const from = u.hex;
    this.occ.delete(key(from));
    this.occ.set(key(to), u);
    u.hex = { ...to };
    u.state = 'move';
    u.move = { from, to, elapsed: 0, duration: MOVE_TIME };
    u.lastMovedAt = this.time + MOVE_TIME;
    this.bus.emit('unit:move', { unit: u, from, to, duration: MOVE_TIME });
  }

  _startAttack(u, t) {
    const period = 1 / this.stat(u, 'as');
    u.state = 'attack';
    u.windup = u.def.attackWindup * period;
    u.attackCd = period;
    u.attackTarget = t;
    this.bus.emit('unit:attack', { unit: u, target: t, windup: u.windup, period, ranged: u.range > 1 });
  }

  _resolveAttack(u) {
    const t = u.attackTarget;
    u.attackTarget = null;
    if (!t || !t.alive || this.flag(t, 'untargetable')) return;
    this.gainMana(u, 10);
    if (u.range > 1) {
      this.launch({ kind: u.def.projectile || 'arrow', source: u, target: t, onHit: (tgt) => this._attackHit(u, tgt) });
    } else this._attackHit(u, t);
  }

  _attackHit(u, t) {
    const dealt = this.dealDamage(u, t, this.stat(u, 'ad'), 'phys', { origin: 'attack', canCrit: true });
    if (u.trait.rangerPerStack && u.rangerStacks < 8) u.rangerStacks++;
    for (const s of Array.from(u.statuses.values())) if (s.onHit) s.onHit(u, t, dealt);
    this.shards.onAttackHit(u, t, dealt);
  }

  _startCast(u) {
    const skill = SKILLS[u.def.skill.id];
    if (!skill) return false;
    if (skill.canCast && !skill.canCast(this, u)) return false;
    const intent = { caster: u, skillId: u.def.skill.id, replacedBy: null, context: null };
    this.bus.emit('skill:willCast', intent);
    u.mana = 0;
    if (intent.replacedBy && this.oathbonds) {
      this.oathbonds.start(intent.replacedBy, u, intent);
      return true;
    }
    u.state = 'cast';
    u.castRemaining = skill.castTime;
    u.manaLockUntil = this.time + skill.castTime;
    this.bus.emit('skill:cast', { unit: u, skillId: intent.skillId, castTime: skill.castTime, castPoint: skill.castPoint });
    skill.cast(this, u);
    return true;
  }

  gainMana(u, amount) {
    if (!u.alive || u.manaMax <= 0 || this.time < u.manaLockUntil || u.performing) return;
    u.mana = Math.min(u.manaMax, u.mana + amount);
  }

  // ------------------------------------------------------------------ combat maths

  /**
   * Apply damage through the full pipeline: spell power, crit, mark, overtime,
   * resistances, damage reduction, shields, mana, omnivamp, death.
   * Returns the damage dealt (before shields).
   */
  dealDamage(src, tgt, amount, type = 'phys', { origin = 'attack', canCrit = false, silent = false } = {}) {
    if (!tgt.alive || this.flag(tgt, 'invulnerable')) return 0;
    let dmg = amount;
    if (src && (origin === 'skill' || origin === 'combo')) dmg *= 1 + this.stat(src, 'sp') / 100;
    if (src && origin === 'combo') dmg *= this.shards.comboMult(src.team);
    let crit = false;
    if (canCrit && src && this.rng.chance(this.stat(src, 'crit'))) {
      crit = true;
      dmg *= 1.5;
    }
    const mark = tgt.statuses.get('mark');
    if (mark) dmg *= 1 + (mark.data.amp || 0);
    dmg *= this.overtimeMult;
    if (type === 'phys') dmg *= 100 / (100 + Math.max(0, this.stat(tgt, 'armor')));
    else if (type === 'magic') dmg *= 100 / (100 + Math.max(0, this.stat(tgt, 'mr')));
    dmg *= 1 - this.stat(tgt, 'dr');
    dmg = Math.max(0, Math.round(dmg));
    if (dmg <= 0) return 0;

    let absorbed = 0;
    let remaining = dmg;
    for (const sh of tgt.shields) {
      if (remaining <= 0) break;
      const take = Math.min(sh.amount, remaining);
      sh.amount -= take;
      remaining -= take;
      absorbed += take;
    }
    if (absorbed > 0) this._cleanupShields(tgt, false);
    tgt.hp -= remaining;
    tgt.dmgTaken += dmg;
    if (src) src.dmgDealt += dmg;
    this.gainMana(tgt, Math.min(20, dmg * 0.07));

    if (src && src.alive) {
      const ov = this.stat(src, 'omnivamp');
      if (ov > 0) this.heal(src, src, dmg * ov, { silent: true });
    }
    this.bus.emit('damage', { source: src, target: tgt, amount: dmg, absorbed, type, crit, origin, silent });

    if (tgt.hp <= 0) this.kill(tgt, src);
    else {
      this.traits.onDamaged(tgt, src);
      const passive = PASSIVES[tgt.heroId];
      if (passive && passive.onDamaged && tgt.alive) passive.onDamaged(this, tgt);
    }
    return dmg;
  }

  heal(src, tgt, amount, { silent = false } = {}) {
    if (!tgt.alive) return 0;
    const v = Math.min(tgt.maxHp - tgt.hp, amount);
    if (v <= 0) return 0;
    tgt.hp += v;
    if (src) src.healingDone += v;
    this.bus.emit('heal', { source: src, target: tgt, amount: v, silent });
    return v;
  }

  addShield(tgt, amount, duration, { id = 'shield', source = null, onEnd = null } = {}) {
    if (!tgt.alive) return null;
    const sh = { id, amount: Math.round(amount), initial: Math.round(amount), until: this.time + duration, source, onEnd };
    tgt.shields.push(sh);
    tgt.shields.sort((a, b) => a.until - b.until);
    this.bus.emit('shield', { target: tgt, shield: sh });
    return sh;
  }

  _cleanupShields(u, expireByTime) {
    if (!u.shields.length) return;
    const keep = [];
    for (const sh of u.shields) {
      const gone = sh.amount <= 0 || (expireByTime && this.time >= sh.until);
      if (gone) {
        this.bus.emit('shield:end', { target: u, shield: sh, broken: sh.amount <= 0 });
        if (sh.onEnd) sh.onEnd(u, sh);
      } else keep.push(sh);
    }
    u.shields = keep;
  }

  /**
   * Add or refresh a status. opts: { source, data, mods: {stat: add}, flags: {stun,root,...},
   * onHit(u,t,dmg), onTick(u, status), tickInterval, onExpire(u, status) }.
   * Crowd control is ignored on units with the ccImmune flag.
   */
  addStatus(u, id, duration, opts = {}) {
    if (!u.alive) return null;
    if (opts.flags && CC_FLAGS.some((f) => opts.flags[f]) && this.flag(u, 'ccImmune')) return null;
    if (u.boss && opts.flags && CC_FLAGS.some((f) => opts.flags[f])) duration *= BOSS_CC;
    const prev = u.statuses.get(id);
    const s = {
      id,
      until: this.time + duration,
      duration,
      source: opts.source || null,
      data: opts.data || {},
      mods: opts.mods || null,
      flags: opts.flags || null,
      onHit: opts.onHit || null,
      onTick: opts.onTick || null,
      tickInterval: opts.tickInterval || 0,
      nextTick: this.time + (opts.tickInterval || 0),
      onExpire: opts.onExpire || null,
    };
    u.statuses.set(id, s);
    if (s.flags && (s.flags.stun || s.flags.root) && u.state === 'move') {
      // finish the step instantly so the unit stands on a real hex
      u.state = 'idle';
      u.move = null;
    }
    this.bus.emit('status:add', { unit: u, status: s, refreshed: !!prev });
    return s;
  }

  removeStatus(u, id) {
    const s = u.statuses.get(id);
    if (!s) return;
    u.statuses.delete(id);
    this.bus.emit('status:remove', { unit: u, status: s });
  }

  _updateStatuses() {
    for (const u of this.units) {
      if (!u.alive) continue;
      if (u.shields.length) this._cleanupShields(u, true);
      if (!u.statuses.size) continue;
      for (const s of Array.from(u.statuses.values())) {
        if (s.onTick && s.tickInterval && this.time >= s.nextTick) {
          s.nextTick += s.tickInterval;
          s.onTick(u, s);
          if (!u.alive) break;
        }
        if (this.time >= s.until) {
          u.statuses.delete(s.id);
          if (s.onExpire) s.onExpire(u, s);
          this.bus.emit('status:remove', { unit: u, status: s, expired: true });
        }
      }
    }
  }

  kill(u, killer) {
    if (!u.alive) return;
    if (this.shards.preventDeath(u)) return;
    u.alive = false;
    u.hp = 0;
    u.state = 'dead';
    u.move = null;
    u.shields = [];
    if (u.channel) this.scheduler.cancel(u.channel);
    if (u.hex && this.occ.get(key(u.hex)) === u) this.occ.delete(key(u.hex));
    u.statuses.clear();
    this.bus.emit('unit:death', { unit: u, killer });
    this.traits.onDeath(u, killer);
    this.shards.onDeath(u, killer);
  }

  /** Remove a unit without a death (sacrifices): no killer, no on-death effects. */
  consume(u) {
    if (!u.alive) return;
    u.alive = false;
    u.hp = 0;
    u.state = 'dead';
    u.move = null;
    u.shields = [];
    if (u.hex && this.occ.get(key(u.hex)) === u) this.occ.delete(key(u.hex));
    u.statuses.clear();
    this.bus.emit('unit:consumed', { unit: u });
  }

  /** Board hexes in a cone: up to `length` hexes from `hex`, within `half` radians of direction (dx, dz). */
  coneHexes(hex, dx, dz, length, half = 0.62) {
    const o = this.layout.toWorld(hex);
    const a0 = Math.atan2(dz, dx);
    return this.layout.all().filter((h) => {
      const d = distance(h, hex);
      if (d < 1 || d > length) return false;
      const w = this.layout.toWorld(h);
      let da = Math.atan2(w.z - o.z, w.x - o.x) - a0;
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      return Math.abs(da) <= half;
    });
  }

  // ------------------------------------------------------------------ projectiles

  launch({ kind = 'arrow', source, target, onHit, flight = null, speed = null, data = null }) {
    const from = source.hex;
    if (flight == null) {
      const a = this.layout.toWorld(from);
      const b = this.layout.toWorld(target.hex);
      const dist = Math.hypot(a.x - b.x, a.z - b.z);
      flight = Math.max(0.08, dist / (speed || PROJECTILE_SPEED[kind] || PROJECTILE_SPEED.default));
    }
    const p = { id: this._nextProjectile++, kind, source, target, t: 0, flight, onHit, data };
    this.projectiles.push(p);
    this.bus.emit('projectile:launch', { id: p.id, kind, source, target, flight, fromHex: { ...from }, data });
    return p;
  }

  _updateProjectiles(dt) {
    if (!this.projectiles.length) return;
    const keep = [];
    for (const p of this.projectiles) {
      p.t += dt;
      if (p.t < p.flight) {
        keep.push(p);
        continue;
      }
      const hit = p.target.alive && !this.flag(p.target, 'untargetable');
      this.bus.emit('projectile:end', { id: p.id, kind: p.kind, target: p.target, hit });
      if (hit && p.onHit) p.onHit(p.target);
    }
    this.projectiles = keep;
  }

  // ------------------------------------------------------------------ scripting helpers

  run(gen, opts) {
    return this.scheduler.run(gen, opts);
  }

  after(delay, fn, opts) {
    return this.scheduler.after(delay, fn, opts);
  }

  /** Presentation cue: VFX, camera, time scale. Never affects the outcome. */
  cue(name, data = {}) {
    this.bus.emit('cue', { name, time: this.time, ...data });
  }

  // ------------------------------------------------------------------ end

  _checkEnd() {
    const aliveA = this.units.some((u) => u.alive && u.team === 'A');
    const aliveB = this.units.some((u) => u.alive && u.team === 'B');
    let winner;
    if (!aliveA || !aliveB) winner = aliveA ? 'A' : aliveB ? 'B' : 'draw';
    else if (this.time >= RULES.combatTimeout) winner = 'timeout';
    else return;
    this.ended = true;
    const survivors = { A: this.alliesOf('A').filter((u) => !u.isSummon), B: this.alliesOf('B').filter((u) => !u.isSummon) };
    this.result = { winner, survivors, time: this.time, units: this.units };
    this.bus.emit('battle:end', this.result);
  }
}

export { spiral };
