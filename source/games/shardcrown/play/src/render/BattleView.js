import * as THREE from 'three';
import { createUnitView } from './units/UnitViewFactory.js';
import { VfxCues } from './VfxCues.js';
import { HeroVfx } from './HeroVfx.js';
import { STATUS_TINT } from './RosterVfx.js';
import { heroDef } from '../data/heroes.js';
import { spiral } from '../hex/Hex.js';

const weaponOf = (unit) => heroDef(unit.heroId)?.weapon;
/** Weapons that hit like a wall: longer hit-stop, deeper lunge, a nudge of the camera. */
const HEAVY = new Set(['greataxe', 'greatsword', 'anvil', 'fists', 'branch', 'kingsword', 'hammer']);
const STATUS_MARKERS = new Set(['stun', 'root', 'sigil', 'pinned', 'taunt']);

/**
 * Glue between one CombatSim and the render layer. Subscribes to the simulation
 * bus, creates unit views on spawn, and turns events into animation, numbers and
 * VFX. It only reads simulation state; it never changes it.
 */
/** Bosses are bigger, tinted and outlined in their act's colour (also used by the scouting view). */
export function dressBoss(view, boss) {
  view.restSize = boss.size || 1;
  view.setSize(view.restSize, true);
  view.baseTint = boss.tint;
  view.setTint(boss.tint);
  view.setRim(boss.color, 0.75);
}

export class BattleView {
  constructor(ctx) {
    this.ctx = ctx; // { renderer, assets, layout, vfx, rig, clock, floating, screenFx, appBus }
    this.views = new Map();
    this.sim = null;
    this.offs = [];
    this.hero = new HeroVfx(this);
    this.cues = new VfxCues(this);
    this._v = new THREE.Vector3();
  }

  attach(sim) {
    this.sim = sim;
    this.lastKill = null;
    const b = sim.bus;
    const on = (t, fn) => this.offs.push(b.on(t, fn));
    on('unit:spawn', (e) => this.spawn(e.unit, e));
    on('unit:attack', (e) => {
      const v = this.views.get(e.unit.id);
      if (!v) return;
      this.faceToward(v, e.target);
      v.play('attack', { syncEvent: 'hit', syncTime: e.windup, period: e.period });
      v.strike(e.windup, { ranged: e.ranged, reach: HEAVY.has(weaponOf(e.unit)) ? 0.42 : 0.34 });
      this.hero.swing(e.unit, e.target, e.windup);
    });
    on('skill:cast', (e) => {
      const v = this.views.get(e.unit.id);
      if (v) {
        this.faceToward(v, this.foeOf(e.unit));
        v.play('skill', { syncEvent: 'cast', syncTime: e.castPoint, period: e.castTime });
        v.brace(e.castPoint);
      }
      this.hero.cast(e.unit, e.castPoint);
    });
    on('damage', (e) => this.onDamage(e));
    on('heal', (e) => {
      if (e.silent || e.amount < 25) return;
      this.ctx.floating.spawn(this.headOf(e.target), `+${Math.round(e.amount)}`, { kind: 'heal', scale: 0.85, key: `${e.target.id}:heal`, amount: e.amount });
    });
    on('shield', (e) => this.hero.shield(e, true));
    on('shield:end', (e) => this.hero.shield(e, false));
    on('status:add', (e) => this.onStatus(e.unit, e.status.id, true));
    on('status:remove', (e) => this.onStatus(e.unit, e.status.id, false));
    on('unit:death', (e) => {
      const v = this.views.get(e.unit.id);
      if (!v) return;
      const k = this.views.get(e.killer && e.killer.id);
      const dir = k && k !== v ? this.lineOf(k, v) : { x: -v.dirX, z: -v.dirZ };
      if (k && k !== v) v.face(-dir.x, -dir.z); // falls away from the blow
      v.die({ dx: dir.x, dz: dir.z, power: 1 / Math.max(1, v.scaleMul) });
      this.lastKill = { at: v.root.position.clone(), dir };
      this.hero.death(e.unit, dir);
      this.hero.endAll(e.unit);
    });
    on('unit:relocate', (e) => {
      const v = this.views.get(e.unit.id);
      if (!v) return;
      const a = this.ctx.layout.toWorld(e.from);
      const c = this.ctx.layout.toWorld(e.to);
      v.face(c.x - a.x, c.z - a.z);
      v.lunge = null;
      // how high it travels depends on how it travels
      v.arcTo(a, c, e.duration, { leap: 1.3, blink: 0.35, charge: 0.06, slam: 3.4 }[e.kind] ?? 1.2);
      if (e.kind === 'blink') {
        for (let i = 0; i < 4; i++) this.cues.after((e.duration * i) / 4, () => v.afterimage(0x9f8cff, 0.32, 0.6));
      }
    });
    on('unit:consumed', (e) => {
      const v = this.views.get(e.unit.id);
      if (!v) return;
      this.ctx.vfx.burst(this.chestOf(e.unit), { pool: 'mote', color: 0x9affc8, count: 16, speed: 3, up: 2, size: 0.3, life: 0.6, gravity: -1 });
      this.hero.endAll(e.unit);
      v.vanish();
    });
    on('projectile:launch', (e) => this.onProjectile(e));
    on('cue', (e) => this.cues.handle(e));
    on('oathbond:trigger', (e) => {
      this.ctx.screenFx.banner(e.bond, e.members, e.team);
      this.ctx.screenFx.flash(e.bond.colors[0], 0.28, 0.4);
      this.ctx.rig.punch(0, -0.12);
      if (this.ctx.appBus) this.ctx.appBus.emit('oathbond:trigger', e);
    });
    on('battle:end', (r) => {
      let n = 0;
      for (const v of this.views.values()) {
        if (v.setStatus) ['stun', 'root'].forEach((s) => v.setStatus(s, false));
        if (v.dead || !v.unit || v.unit.team !== r.winner) continue;
        // the winners turn to the camera and cheer once the last body has fallen
        this.cues.after(0.75 + 0.07 * n++, () => {
          v.celebrating = true;
          v.setFacing(v.facing);
          if (!v.tween && v.elevation < 0.05) v.cheer(0);
        });
      }
      if (this.lastKill) this.hero.finalBlow(this.lastKill);
    });
  }

  detach() {
    for (const off of this.offs) off();
    this.offs = [];
    for (const v of this.views.values()) v.dispose();
    this.views.clear();
    this.cues.clear();
    this.hero.clear();
    this.ctx.vfx.clear();
    this.ctx.floating.clear();
    this.sim = null;
  }

  spawn(unit, { initial } = {}) {
    const v = createUnitView(this.ctx, { heroId: unit.heroId, team: unit.team, star: unit.star });
    v.unit = unit;
    const w = this.ctx.layout.toWorld(unit.hex);
    v.setGround(w.x, w.z);
    v.setFacing(unit.team === 'A' ? 1 : -1);
    v.turnAt = initial ? 0.12 + Math.random() * 0.25 : 0; // they greet you, then turn to the enemy
    if (unit.boss) dressBoss(v, unit.boss);
    v.onVfxFrame = (name, delay, view) => this.cues.vfxFrame(name, delay, view);
    this.views.set(unit.id, v);
    if (!initial) {
      v.elevation = 0;
      this.ctx.vfx.dust(v.root.position, { count: 8, color: 0x6b5a7a });
      v.play('skill');
    }
    v.update(0, unit);
    return v;
  }

  viewOf(unit) {
    return unit ? this.views.get(unit.id) : null;
  }

  worldOfHex(hex) {
    const w = this.ctx.layout.toWorld(hex);
    return new THREE.Vector3(w.x, 0, w.z);
  }

  headOf(unit) {
    const v = this.views.get(unit.id);
    if (v) return v.socketWorld('head', new THREE.Vector3());
    return this.worldOfHex(unit.hex).setY(1.2);
  }

  chestOf(unit, out = new THREE.Vector3()) {
    const v = this.views.get(unit.id);
    if (v) return v.socketWorld('chest', out);
    const w = this.ctx.layout.toWorld(unit.hex);
    return out.set(w.x, 0.8, w.z);
  }

  faceToward(v, target) {
    const t = this.views.get(target && target.id);
    if (!t || t === v) return;
    v.face(t.root.position.x - v.root.position.x, t.root.position.z - v.root.position.z);
  }

  /** Whom a hero is minding right now: its target, else the nearest living enemy. */
  foeOf(unit) {
    const t = unit.attackTarget || unit.target;
    if (t && t.alive) return t;
    return this.sim && !this.sim.ended ? this.sim.nearestEnemy(unit.team, unit.hex) : null;
  }

  /** Unit vector on the board from one view to another. */
  lineOf(from, to) {
    const x = to.root.position.x - from.root.position.x;
    const z = to.root.position.z - from.root.position.z;
    const n = Math.hypot(x, z);
    return n > 0.05 ? { x: x / n, z: z / n } : { x: from.dirX, z: from.dirZ };
  }

  onDamage(e) {
    const t = e.target;
    const v = this.views.get(t.id);
    if (!v) return;
    const frac = e.amount / Math.max(1, t.maxHp);
    const src = e.source && this.views.get(e.source.id);
    const blow = e.origin === 'attack' || e.origin === 'skill' || e.origin === 'combo';
    const dir = src && src !== v ? this.lineOf(src, v) : { x: 0, z: 0 };
    // fields and volleys hit again and again: the first one lands like a blow, the rest only glint
    const tick = e.origin === 'skill' && !e.crit && frac < 0.08 && v.age - (v.skillHitAt ?? -9) < 0.7;
    if (e.origin === 'skill') v.skillHitAt = v.age;
    if (e.silent || tick || !blow || !(src && src !== v)) {
      // burning, bleeding, sparks: a glint, no stagger
      v.flash = Math.max(v.flash, 0.25);
    } else {
      const heavy = e.origin === 'attack' && HEAVY.has(weaponOf(e.source));
      const power = Math.min(2, 0.55 + frac * 5 + (e.crit ? 0.5 : 0) + (heavy ? 0.25 : 0) + (e.origin === 'attack' ? 0 : 0.25));
      const flinch = !t.performing && !t.airborne && (e.crit || frac > 0.025);
      v.hurt({ dx: dir.x, dz: dir.z, power, crit: e.crit, flinch });
      // both sides of a melee blow freeze for an instant; shots and spells stop only the one they hit
      const stop = e.crit ? 0.085 : heavy ? 0.06 : 0.04;
      if (e.origin === 'attack') {
        v.hitStop(stop);
        if (e.source.range <= 1) src.hitStop(stop);
        if (heavy || e.crit) this.ctx.rig.punch(dir.x * 0.05, -dir.z * 0.035);
      } else if (power > 1.1) v.hitStop(0.05);
    }
    if (!e.silent && e.amount >= 1) {
      const kind = e.origin === 'combo' ? 'combo' : e.type;
      const scale = e.origin === 'combo' ? 1.25 : e.origin === 'skill' ? 1.05 : 0.9;
      this.ctx.floating.spawn(this.headOf(t), `${Math.round(e.amount)}${e.crit ? '!' : ''}`, { kind, crit: e.crit, scale, key: e.origin === 'attack' ? null : `${t.id}:${kind}`, amount: e.amount });
    }
    if (e.origin === 'attack') {
      this.hero.hit(e, dir);
      if (e.crit) this.ctx.rig.shake(0.1);
    } else if (e.origin === 'skill') this.hero.skillHit(e, dir, tick);
  }

  onStatus(unit, id, on) {
    const v = this.views.get(unit.id);
    if (!v) return;
    if (STATUS_MARKERS.has(id)) v.setStatus(id, on);
    if (STATUS_TINT[id]) {
      if (!v.tints) v.tints = new Set();
      if (on) v.tints.add(id);
      else v.tints.delete(id);
      const top = Object.keys(STATUS_TINT).filter((k) => v.tints.has(k)).pop();
      v.setTint(top ? STATUS_TINT[top] : v.baseTint ?? 0xffffff);
    }
    this.hero.status(unit, id, on);
  }

  onProjectile(e) {
    const src = this.views.get(e.source.id);
    const fromPos = src ? src.socketWorld('projectile', new THREE.Vector3()) : this.worldOfHex(e.fromHex).setY(0.9);
    const target = e.target;
    const getTo = (out) => this.chestOf(target, out);
    const getFrom = (out) => out.copy(fromPos);
    if (src && !src.committed) this.faceToward(src, target);
    this.ctx.vfx.projectile(e.id, e.kind, getFrom, getTo, e.flight, {
      onArrive: (pos) => {
        const colors = { spore: 0xb6ff62, thorn: 0x8dff8a, markshot: 0xffc857, arcane: 0xb59cff, shadowbolt: 0xb06cff, ember: 0xffa04a, bolt: 0x7dffb0 };
        if (colors[e.kind]) this.ctx.vfx.burst(pos, { color: colors[e.kind], count: 8, speed: 2.5, size: 0.25, life: 0.3 });
      },
    });
  }

  /** Per-frame: position views from simulation state (exact sync, interpolated within a tick). */
  update(dt, alpha = 0) {
    const sim = this.sim;
    const L = this.ctx.layout;
    for (const [id, v] of this.views) {
      const u = v.unit;
      if (v.holdAir && u && !u.performing && !u.airborne && !v.tween) {
        // an Oathbond was interrupted (e.g. its partner died): drop back to the grid
        v.holdAir = false;
        v.elevation = 0;
      }
      if (u && !v.tween && !u.airborne && !v.holdAir) {
        if (u.move && u.alive) {
          const k = Math.min(1, (u.move.elapsed + alpha * sim.dt) / u.move.duration);
          const a = L.toWorld(u.move.from);
          const b = L.toWorld(u.move.to);
          v.setGround(a.x + (b.x - a.x) * k, a.z + (b.z - a.z) * k);
          v.face(b.x - a.x, b.z - a.z);
          v.moving = true;
          v.restAt = v.age + 0.09; // a path of several hexes is one run, not a stop at every hex
          const now = v.animator ? v.animator.name : v.currentName;
          if (now === 'idle' || now === 'hurt') v.play('walk', { loop: true, rate: 0.5 / u.move.duration });
          this._footfall(v, dt);
        } else if (u.hex) {
          const w = L.toWorld(u.hex);
          v.setGround(w.x, w.z);
          if (v.moving && v.age > v.restAt) {
            v.moving = false;
            if ((v.animator ? v.animator.name : v.currentName) === 'walk') v.play('idle');
          }
        }
      }
      if (u && u.alive && !v.dead && !v.moving && !v.committed && !v.tween && !v.holdAir && !u.performing && !v.celebrating && v.age > v.turnAt) {
        const foe = this.foeOf(u);
        if (foe) this.faceToward(v, foe);
      } else if (u && u.attackTarget && u.attackTarget.alive && v.lunge && v.lunge.t < v.lunge.T && !v.dead) {
        // the target was thrown, pulled or leapt away while the weapon was coming down: follow it round
        this.faceToward(v, u.attackTarget);
        v.lunge.dx = v.dirX;
        v.lunge.dz = v.dirZ;
      }
      v.update(dt, u ? { hp: u.hp, maxHp: u.maxHp, shield: u.shieldTotal, mana: u.mana, manaMax: u.manaMax } : null);
      if (v.removable) {
        v.dispose();
        this.views.delete(id);
      }
    }
    this.cues.update(dt);
  }

  /** Little puffs of dust behind running feet. */
  _footfall(v, dt) {
    v.stepT = (v.stepT ?? 0.1) - dt;
    if (v.stepT > 0 || v.scaleMul < 0.5) return;
    v.stepT = 0.25;
    const fx = this.ctx.vfx;
    const p = v.root.position;
    for (let i = 0; i < 2; i++) {
      fx.particle(fx.smoke, p.x - v.dirX * 0.15 + (Math.random() - 0.5) * 0.3, 0.08, p.z - v.dirZ * 0.15 + (Math.random() - 0.5) * 0.2, {
        vx: -v.dirX * 0.9, vz: -v.dirZ * 0.9, vy: 0.35, drag: 3, color: 0xc8b89a, size: 0.28, size1: 0.75, life: 0.45, alpha: 0.42,
      });
    }
  }

  hexWorlds(center, radius) {
    return spiral(center, radius)
      .filter((h) => this.ctx.layout.inBounds(h))
      .map((h) => this.worldOfHex(h));
  }
}
