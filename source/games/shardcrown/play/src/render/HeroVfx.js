import * as THREE from 'three';
import { heroDef } from '../data/heroes.js';
import { K, rosterCast, rosterHandlers, ROSTER_STATUS } from './RosterVfx.js';
import { bondHandlers, BOND_STATUS, BOND_STATUS_END } from './BondVfx.js';
import { bossHandlers, BOSS_STATUS } from './BossVfx.js';
import { cut, finalBlow, impact, screenAngle, spikes, spray, styleOf, swing, trail } from './SwingVfx.js';

/**
 * Signature visuals for every hero, layered in four beats:
 *
 *   charge   skill:cast, while the hero winds up (sigils, converging motes, glows)
 *   release  the skill cue (shockwaves, beams, muzzle flares, roars)
 *   impact   on the targets (cracks, roots, bursts, impact lights on the board)
 *   linger   statuses that stay on screen while they last (auras, shields, marks, coils)
 *
 * Basic attacks have three beats of their own: the weapon's trail, an impact that flies on along
 * the blow (both in SwingVfx) and a weapon-specific mark (claws, leaves, magma, frost) added here.
 * Everything scales with star level: a 3-star hero's skill is visibly bigger.
 *
 * RosterVfx holds the second wave of heroes, BondVfx the newer Oathbonds, BossVfx the act
 * bosses and Crown Shards; all of them plug into the tables here.
 */

const C = {
  forge: 0xff8a3a, ember: 0xffc060, rock: 0x7a6655, earth: 0x6b4a2e,
  thorn: 0x8dff8a, leaf: 0x7fd35a,
  gold: 0xffd36b, sun: 0xffe7a0,
  blood: 0xff3a2a, rage: 0xff6a3a,
  grove: 0x6fe07a, sap: 0xd6ff8a,
  rune: 0xff9a3a,
  void: 0xb06cff, voidDark: 0x3a1858, soul: 0xd59cff,
  arcane: 0xb59cff, star: 0xe4dcff,
  grave: 0x9fe07a, graveDark: 0x4a3a5a,
};

const HIT_STYLE = {
  axe: 'slash', sword: 'slash', pike: 'slash', daggers: 'moon', scythe: 'grave',
  greataxe: 'cleave', hammer: 'blunt', branch: 'rake', claws: 'claw',
  bow: 'arrow', longbow: 'arrow', orb: 'void', staff: 'arcane',
  greatsword: 'oath', fists: 'magma', anvil: 'quake', wyrm: 'spore', kingsword: 'frost',
};

const STATUS = { ...ROSTER_STATUS, ...BOND_STATUS, ...BOSS_STATUS };
const SHIELD_COLOR = { ward: 0xffa04a, bulwark: 0x8fc0ff, oathbreaker: 0xa55cff, titan: 0xff8a30, banner: 0xffd257 };

export class HeroVfx {
  constructor(battle) {
    this.b = battle;
    this.linger = new Map(); // `${unitId}:${key}` -> [objects]
    this._v = new THREE.Vector3();
  }

  get ctx() {
    return this.b.ctx;
  }

  get vfx() {
    return this.b.ctx.vfx;
  }

  S(unit) {
    return 1 + 0.25 * ((unit && unit.star) || 1) - 0.25;
  }

  pos(unit) {
    const v = this.b.viewOf(unit);
    return v ? v.root.position.clone() : this.b.worldOfHex(unit.hex);
  }

  chest(unit) {
    return this.b.chestOf(unit, new THREE.Vector3());
  }

  follow(unit) {
    const v = this.b.viewOf(unit);
    return (o) => (v ? o.copy(v.root.position) : o.copy(this.b.worldOfHex(unit.hex)));
  }

  followSocket(unit, socket = 'chest') {
    const v = this.b.viewOf(unit);
    return (o) => (v ? v.socketWorld(socket, o) : this.b.chestOf(unit, o));
  }

  facing(unit) {
    const v = this.b.viewOf(unit);
    return v ? v.facing : 1;
  }

  keep(unit, key, ...objs) {
    const k = `${unit.id}:${key}`;
    this.end(unit, key);
    this.linger.set(k, objs.filter(Boolean));
  }

  end(unit, key, fade = 0.35) {
    const k = `${unit.id}:${key}`;
    const objs = this.linger.get(k);
    if (!objs) return;
    for (const o of objs) this.vfx.end(o, fade);
    this.linger.delete(k);
  }

  clear() {
    this.linger.clear();
  }

  /** Drop everything that lingers on a unit (it died or left the board). */
  endAll(unit, fade = 0.2) {
    for (const k of Array.from(this.linger.keys())) if (k.startsWith(`${unit.id}:`)) this.end(unit, k.slice(k.indexOf(':') + 1), fade);
  }

  // =================================================================== charge (skill:cast)
  cast(unit, castPoint = 0.4) {
    const v = this.b.viewOf(unit);
    if (!v) return;
    const fx = this.vfx;
    const S = this.S(unit);
    const p = v.root.position;
    const T = Math.max(0.2, castPoint);
    const hand = this.followSocket(unit, 'projectile');
    switch (unit.heroId) {
      case 'brannoc':
        fx.decal(p, { texture: 'glow', color: C.forge, size: 1.2, size1: 2.4 * S, life: T + 0.2, fadeIn: 0.1, fadeOut: 0.2, opacity: 0.8, follow: this.follow(unit) });
        fx.converge(v.socketWorld('projectile', new THREE.Vector3()), { color: C.ember, count: 16, radius: 1.4, life: T });
        fx.emitter(T, (dt) => {
          if (Math.random() < 0.5) {
            const q = hand(this._v);
            fx.particle(fx.flame, q.x + (Math.random() - 0.5) * 0.3, q.y, q.z, { vy: 1.5, color: C.forge, size: 0.3, size1: 0.05, life: 0.35, drag: 1 });
          }
        });
        break;
      case 'lysa': {
        fx.decal(p, { texture: 'sigil_nature', color: C.thorn, size: 1.4, size1: 1.9 * S, life: T + 0.4, fadeIn: 0.1, fadeOut: 0.3, spin: 1.5, opacity: 0.6 });
        const center = p.clone();
        for (let i = 0; i < 14 * S; i++) {
          fx.particle(fx.leaf, center.x, 0.2 + Math.random() * 0.3, center.z, {
            orbit: 5 + Math.random() * 2, center, oa: Math.random() * 6.28, or: 0.5 + Math.random() * 0.3, vy: 1.4 + Math.random(),
            color: i % 3 ? C.leaf : 0xbfe86a, size: 0.25, size1: 0.18, life: T + 0.3, spin: 6, fadeIn: 0.05,
          });
        }
        fx.sprite(hand, { texture: 'glow', color: C.thorn, size: 0.6, size1: 1.4, life: T + 0.1, fadeIn: T * 0.8, fadeOut: 0.1 });
        break;
      }
      case 'kael':
        fx.decal(p, { texture: 'sigil_sun', color: C.gold, size: 2.2 * S, life: T + 0.5, fadeIn: 0.15, fadeOut: 0.35, spin: -1.2, opacity: 0.85 });
        fx.sprite(this.followSocket(unit, 'chest'), { texture: 'sigil_sun', color: C.sun, size: 1.6, size1: 2.4 * S, life: T + 0.35, fadeIn: 0.2, fadeOut: 0.3, spin: 1.4, opacity: 0.45, order: 59000 });
        fx.converge(v.socketWorld('projectile', new THREE.Vector3()), { color: C.gold, count: 22, radius: 1.8, life: T, size: 0.3 });
        fx.sprite(hand, { texture: 'star', color: C.sun, size: 0.4, size1: 1.3 * S, life: T + 0.1, fadeIn: T * 0.9, fadeOut: 0.1, spin: 3 });
        break;
      case 'grokka':
        fx.decal(p, { texture: 'glow', color: C.blood, size: 1.4, size1: 2.6 * S, life: T + 0.3, fadeIn: 0.1, fadeOut: 0.25, opacity: 0.7 });
        fx.converge(this.chest(unit), { color: C.rage, count: 14, radius: 1.5, life: T, pool: 'flame', size: 0.35 });
        break;
      case 'oldbark':
        fx.decal(p, { texture: 'sigil_nature', color: C.grove, size: 1.5, size1: 2.8 * S, life: T + 0.4, fadeIn: 0.15, fadeOut: 0.3, spin: 0.8, opacity: 0.7 });
        fx.rise(p, { pool: 'leaf', count: 10 * S, radius: 0.8, color: C.leaf, speed: 1.4, size: 0.28, life: T + 0.4, spin: 5 });
        fx.light(p, { color: C.grove, intensity: 8, life: T + 0.3, distance: 4 });
        break;
      case 'dagna':
        fx.decal(p, { texture: 'sigil_forge', color: C.rune, size: 1.4, size1: 2.6 * S, life: T + 0.7, fadeIn: 0.1, fadeOut: 0.4, spin: 1.6 });
        fx.emitter(Math.min(T, 0.5), () => {
          const q = hand(this._v);
          for (let i = 0; i < 2; i++) {
            fx.particle(fx.sparks, q.x, q.y, q.z, { vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 3, vz: (Math.random() - 0.5) * 2, gravity: 9, color: C.ember, size: 0.22, life: 0.45, drag: 0.5 });
          }
        });
        fx.light(p, { color: C.rune, intensity: 10, life: T + 0.3, distance: 4 });
        break;
      case 'vexmora': {
        fx.decal(p, { texture: 'sigil_void', color: C.void, size: 1.4, size1: 2.6 * S, life: T + 0.8, fadeIn: 0.2, fadeOut: 0.5, spin: -1.0 });
        const center = p.clone();
        for (let i = 0; i < 12; i++) {
          fx.particle(fx.smoke, center.x, 0.2, center.z, { orbit: -3.5, center, oa: (i / 12) * 6.28, or: 0.7, vy: 0.8, color: C.voidDark, size: 0.6, size1: 1.0, life: T + 0.5, alpha: 0.7, fadeIn: 0.1 });
        }
        fx.converge(v.socketWorld('projectile', new THREE.Vector3()), { color: C.soul, count: 14, radius: 1.5, life: T });
        break;
      }
      case 'maelis':
        fx.decal(p, { texture: 'sigil_arcane', color: C.arcane, size: 1.6, size1: 3.4 * S, life: T + 1.2, fadeIn: 0.2, fadeOut: 0.6, spin: 0.9 });
        fx.sprite(this.followSocket(unit, 'chest'), { texture: 'sigil_arcane', color: C.star, size: 1.4, size1: 2.6 * S, life: T + 0.9, fadeIn: 0.2, fadeOut: 0.5, spin: -0.7, opacity: 0.4, order: 59000 });
        fx.pillar(p, { color: C.arcane, height: 4.5, width: 1.4 * S, life: T + 0.5, opacity: 0.6 });
        {
          const center = v.socketWorld('projectile', new THREE.Vector3());
          for (let i = 0; i < 10 * S; i++) fx.particle(fx.mote, center.x, center.y, center.z, { orbit: 6, center, oa: (i / 10) * 6.28, or: 0.45, vy: 0.2, color: C.star, size: 0.3, size1: 0.1, life: T + 0.3 });
        }
        fx.light(p, { color: C.arcane, intensity: 12, life: T + 0.5, distance: 5 });
        break;
      default:
        rosterCast(this, unit, T);
        break;
    }
  }

  // =================================================================== release + impact (cues)
  handlers() {
    const fx = () => this.vfx;
    const ctx = this.ctx;
    const b = this.b;
    return {
      hearthquake: (c) => {
        const p = this.pos(c.unit);
        const S = this.S(c.unit);
        const f = fx();
        f.shockwave(p, { color: C.forge, radius: 3.2 * S, life: 0.5 });
        this.b.cues.after(0.06, () => f.shockwave(p, { color: 0xffd8a0, radius: 2.2 * S, life: 0.35, opacity: 0.45 }));
        f.decal(p, { texture: 'crack', color: 0xff6a1a, size: 3.2 * S, life: 2.4, fadeIn: 0.03, fadeOut: 1.4, rot: Math.random() * 6.28, order: 885 });
        f.decal(p, { texture: 'glow', color: C.forge, size: 3.2 * S, life: 0.6, fadeIn: 0, fadeOut: 0.5, opacity: 0.55 });
        f.hexFlash(b.hexWorlds(c.hex, 1), { color: C.forge, life: 0.6, opacity: 0.55 });
        f.debris(p, { count: 18 * S, color: C.rock, speed: 4.5, up: 5, size: 0.32 });
        f.burst(p.clone().setY(0.3), { color: C.ember, count: 26 * S, speed: 5.5, up: 2.5, size: 0.3 });
        f.rise(p, { pool: 'flame', count: 14 * S, radius: 1.5 * S, color: C.forge, speed: 2, size: 0.4, life: 0.7 });
        f.dust(p, { count: 18, size: 1.1 });
        f.light(p, { color: C.forge, intensity: 26, life: 0.8, distance: 7 });
        ctx.rig.shake(0.26);
        ctx.rig.punch(0, -0.15);
      },
      thornvolley: (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        const at = v.socketWorld('projectile', new THREE.Vector3());
        fx().flare(at, { color: C.thorn, size: 2.0, life: 0.28 });
        fx().burst(at, { pool: 'leaf', color: C.leaf, count: 10, speed: 3, up: 1.5, size: 0.28, life: 0.6, gravity: 2 });
      },
      'huntersMark.shot': (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        const S = this.S(c.unit);
        const at = v.socketWorld('projectile', new THREE.Vector3());
        fx().flare(at, { color: C.sun, size: 2.8 * S, life: 0.35, rotate: 1 });
        fx().sprite(at, { texture: 'shock', color: C.gold, size: 0.4, size1: 2.4 * S, life: 0.3, fadeIn: 0, fadeOut: 0.25 });
        fx().beam((o) => v.socketWorld('projectile', o), (o) => b.chestOf(c.target, o), { color: 0xffb84a, width: 0.05, life: 0.3, opacity: 0.7 });
        fx().burst(at, { color: C.gold, count: 14, speed: 3.5, up: 1, size: 0.25, life: 0.4 });
        fx().light(at, { color: C.gold, intensity: 14, life: 0.4, distance: 5 });
        ctx.rig.punch(-0.06 * this.facing(c.unit), 0);
      },
      bloodrage: (c) => {
        const p = this.pos(c.unit);
        const S = this.S(c.unit);
        fx().shockwave(p, { color: C.blood, radius: 2.8 * S, life: 0.45 });
        this.b.cues.after(0.09, () => fx().shockwave(p, { color: C.rage, radius: 2.0 * S, life: 0.35, opacity: 0.8 }));
        fx().burst(this.chest(c.unit), { pool: 'flame', color: C.rage, count: 22 * S, speed: 4, up: 2.5, size: 0.4, life: 0.6, gravity: -1 });
        fx().sprite(this.followSocket(c.unit, 'head'), { texture: 'shock', color: C.blood, size: 0.5, size1: 2.8 * S, life: 0.35, fadeIn: 0, fadeOut: 0.3 });
        fx().light(p, { color: C.blood, intensity: 20, life: 0.7, distance: 5 });
        ctx.screenFx.flash('#ff2418', 0.14, 0.35);
        ctx.rig.shake(0.14);
        ctx.rig.punch(0, -0.1);
      },
      cleave: (c) => {
        const S = this.S(c.unit);
        const t = this.chest(c.target);
        // the axe does not stop at the first body: a flat sweep right round Grokka
        this.sweep(c.unit, { color: C.blood, hot: 0xffd8b8, r: 2.0 * S, w: 0.85 * S, from: 105, to: -115, tilt: 1.35, sweep: 0.13, fade: 0.2 });
        fx().burst(t, { color: C.blood, count: 14, speed: 4, up: 1.2, size: 0.25, life: 0.35 });
        for (const s of c.splash) {
          const q = this.chest(s);
          spikes(fx(), q, { color: 0xffe0c8, size: 1.1 * S });
          fx().burst(q, { color: C.rage, count: 8, speed: 3, size: 0.22, life: 0.3 });
        }
        fx().light(t, { color: C.blood, intensity: 10, life: 0.3, distance: 4 });
      },
      graspingRoots: (c) => {
        const p = this.pos(c.unit);
        const S = this.S(c.unit);
        const f = fx();
        f.decal(p, { texture: 'sigil_nature', color: C.grove, size: 2.2, size1: (c.radius * 2 + 1.5) * 1.6, life: 1.2, fadeIn: 0.05, fadeOut: 0.75, spin: 0.6, ease: 4, opacity: 0.5 });
        f.shockwave(p, { color: C.grove, radius: c.radius * 1.9 + 0.8, life: 0.6 });
        f.hexFlash(b.hexWorlds(c.hex, c.radius), { color: 0x4fbf6a, life: 0.9, opacity: 0.4 });
        f.light(p, { color: C.grove, intensity: 16, life: 0.9, distance: 7 });
        f.rise(p, { pool: 'leaf', count: 18, radius: 2.2, color: C.leaf, speed: 2.5, size: 0.3, life: 0.9, spin: 6 });
        ctx.rig.shake(0.12);
        const dur = heroDef('oldbark').skill.values.root[Math.min(2, (c.unit.star || 1) - 1)] || 1.5;
        for (const t of c.targets) {
          const q = this.pos(t);
          f.debris(q, { count: 8, color: C.earth, speed: 2.5, up: 4, size: 0.26 });
          f.dust(q, { count: 8, size: 0.8, color: 0x8a7a5a });
          for (let i = 0; i < 3; i++) {
            const a = (i / 3) * 6.28 + Math.random() * 0.8;
            const at = new THREE.Vector3(q.x + Math.cos(a) * 0.36, 0, q.z + Math.sin(a) * 0.22);
            const sz = (0.62 + Math.random() * 0.3) * S;
            // the root sprite stands on the ground: its pivot is its centre, so lift it by half its size
            f.sprite(at, { texture: 'root', color: 0xffffff, additive: false, size: 0.15, size1: sz, life: dur + 0.2, fadeIn: 0.05, fadeOut: 0.35, grow: 0.18, offset: new THREE.Vector3(0, sz * 0.42, 0), rot: (Math.random() - 0.5) * 0.5, order: 59900 });
          }
        }
      },
      wardRune: (c) => {
        const v = b.viewOf(c.unit);
        const S = this.S(c.unit);
        for (const t of c.targets) {
          const q = this.pos(t);
          fx().decal(q, { texture: 'sigil_forge', color: C.rune, size: 2.2 * S, size1: 1.5 * S, life: 0.9, fadeIn: 0.05, fadeOut: 0.4, spin: 3 });
          if (v) fx().beam((o) => v.socketWorld('projectile', o), (o) => b.chestOf(t, o), { color: C.rune, width: 0.1, life: 0.4, jag: 0.25, flicker: true });
          fx().burst(this.chest(t), { color: C.ember, count: 10, speed: 2.5, up: 1.5, size: 0.24, life: 0.4 });
        }
      },
      'wardRune.burst': (c) => this._runeBurst(c),
      'rune.burst': (c) => this._runeBurst(c),
      'siphon.start': (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        const f = fx();
        const key = `siphon:${c.unit.id}`;
        const beam = f.beam((o) => v.socketWorld('projectile', o), (o) => b.chestOf(c.target, o), { color: C.void, width: 0.16, life: c.duration + 0.1, jag: 0.2, flicker: true });
        const core = f.beam((o) => v.socketWorld('projectile', o), (o) => b.chestOf(c.target, o), { color: 0xffffff, width: 0.04, life: c.duration + 0.1, jag: 0.12, opacity: 0.8 });
        const sig = f.decal(this.pos(c.target), { texture: 'sigil_void', color: C.void, size: 1.2, size1: 1.9, life: c.duration + 0.2, fadeIn: 0.15, fadeOut: 0.3, spin: 2, follow: this.follow(c.target), grow: 0.4 });
        const tv = b.viewOf(c.target);
        const drain = f.emitter(c.duration, (dt) => {
          if (!tv) return;
          const from = tv.socketWorld('chest', new THREE.Vector3());
          const to = v.socketWorld('projectile', new THREE.Vector3());
          if (Math.random() < 0.35) {
            f.particle(f.skull, from.x, from.y, from.z, { vx: (to.x - from.x) * 1.6, vy: (to.y - from.y) * 1.6 + 0.5, vz: (to.z - from.z) * 1.6, drag: 0.2, color: C.soul, size: 0.45, size1: 0.25, life: 0.6, fadeIn: 0.1 });
          }
          if (Math.random() < 0.6) f.particle(f.smoke, from.x + (Math.random() - 0.5) * 0.5, from.y - 0.3, from.z, { vy: 0.8, color: C.voidDark, size: 0.5, size1: 0.9, life: 0.6, alpha: 0.6 });
          for (let i = 0; i < 2; i++) {
            const k = Math.random();
            f.particle(f.mote, from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k, from.z + (to.z - from.z) * k, { vx: (to.x - from.x) * 1.2, vy: (to.y - from.y) * 1.2, vz: (to.z - from.z) * 1.2, color: C.soul, size: 0.22, life: 0.3, drag: 0 });
          }
        });
        this.b.cues.live.set(key, [beam, core, sig, drain]);
        f.light(this.pos(c.target), { color: C.void, intensity: 12, life: c.duration, distance: 4 });
      },
      'siphon.end': (c) => {
        const key = `siphon:${c.unit.id}`;
        const objs = this.b.cues.live.get(key);
        this.b.cues.live.delete(key);
        if (objs) for (const o of objs) fx().end(o, 0.15);
        const at = this.chest(c.unit);
        fx().flare(at, { color: C.soul, size: 2.4 * this.S(c.unit), life: 0.35 });
        fx().converge(at, { color: C.soul, count: 18, radius: 1.4, life: 0.35 });
        fx().rise(this.pos(c.unit), { pool: 'mote', count: 10, radius: 0.5, color: C.soul, speed: 1.8, size: 0.28, life: 0.8 });
      },
      arcaneBarrage: (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        const S = this.S(c.unit);
        const at = v.socketWorld('projectile', new THREE.Vector3());
        fx().flare(at, { color: C.star, size: 2.6 * S, life: 0.45, rotate: 1.5 });
        fx().sprite(at, { texture: 'shock', color: C.arcane, size: 0.4, size1: 3 * S, life: 0.4, fadeIn: 0, fadeOut: 0.35 });
        fx().burst(at, { pool: 'mote', color: C.star, count: 18, speed: 3, up: 1.5, size: 0.3, life: 0.6, gravity: 0 });
        fx().light(at, { color: C.arcane, intensity: 18, life: 0.6, distance: 6 });
      },
      'husk.rise': (c) => {
        const p = this.pos(c.unit);
        const f = fx();
        const col = c.frost ? K.frost : K.grave;
        f.decal(p, { texture: c.frost ? 'sigil_frost' : 'sigil_grave', color: col, size: 0.8, size1: 2.4, life: 1.2, fadeIn: 0.05, fadeOut: 0.6, spin: 1.5, opacity: 0.9 });
        f.debris(p, { count: 10, color: c.frost ? 0x8fb8dc : 0x4a3f4f, speed: 2.5, up: 4.5, size: 0.28 });
        f.dust(p, { count: 14, color: c.frost ? 0x9fb8d8 : C.graveDark, size: 1 });
        f.rise(p, { pool: 'flame', count: 14, radius: 0.6, color: col, speed: 2.2, size: 0.38, life: 0.8 });
        f.rise(p, { pool: 'skull', count: 3, radius: 0.4, color: c.frost ? 0xd8f4ff : 0xcfffb0, speed: 1.6, size: 0.55, life: 1.1 });
        f.pillar(p, { color: col, height: 3.4, width: 1.0, life: 0.7, opacity: 0.5 });
        f.light(p, { color: col, intensity: 10, life: 0.8, distance: 4 });
        const v = b.viewOf(c.unit);
        if (v && c.frost) v.setRim(K.frost, 0.7);
      },
      ...rosterHandlers(this),
      ...bondHandlers(this),
      ...bossHandlers(this),
    };
  }

  _runeBurst(c) {
    const p = this.pos(c.unit);
    const f = this.vfx;
    f.shockwave(p, { color: C.rune, radius: 2.4, life: 0.4 });
    f.decal(p, { texture: 'sigil_forge', color: C.rune, size: 1.4, size1: 2.6, life: 0.5, fadeIn: 0, fadeOut: 0.4, spin: 4 });
    f.burst(this.chest(c.unit), { pool: 'flame', color: C.forge, count: 26, speed: 4.5, up: 2.5, size: 0.42, life: 0.55, gravity: -1 });
    f.burst(this.chest(c.unit), { color: C.ember, count: 16, speed: 5, up: 2, size: 0.26, life: 0.5 });
    f.light(p, { color: C.rune, intensity: 18, life: 0.5, distance: 5 });
    this.ctx.rig.shake(0.08);
  }

  // =================================================================== basic-attack impacts
  /** The attacker's side of a basic attack that lands in T seconds. */
  swing(unit, target, T) {
    swing(this, unit, target, T);
  }

  /** A free trail round a unit's shoulder, along the way it faces (skills). */
  sweep(unit, o) {
    const v = this.b.viewOf(unit);
    if (!v) return;
    const at = (q) => q.set(v.root.position.x + v.ox, v.root.position.y + v.lift + 0.72 * v.scaleMul, v.root.position.z + v.oz);
    trail(this.vfx, at, { x: v.dirX, z: v.dirZ }, o);
  }

  finalBlow(kill) {
    finalBlow(this, kill);
  }

  hit(e, dir = { x: 1, z: 0 }) {
    const src = e.source;
    const t = e.target;
    if (!src || !t) return;
    const def = heroDef(src.heroId) || {};
    const style = src.heroId === 'husk' ? 'claw' : HIT_STYLE[def.weapon] || 'slash';
    const f = this.vfx;
    const at = this.chest(t);
    const face = dir.x >= 0 ? 1 : -1;
    const S = this.S(src) * (e.crit ? 1.35 : 1);
    impact(this, src, at, this.pos(t), dir, { crit: e.crit, S: this.S(src) });
    switch (style) {
      case 'slash':
        break; // the common impact is a blade's
      case 'cleave':
        f.burst(at, { color: C.rage, count: 9, speed: 3.5, up: 1, size: 0.24, life: 0.3 });
        break;
      case 'blunt':
        f.burst(at, { color: C.ember, count: 7, speed: 3, up: 1.2, size: 0.22, life: 0.3 });
        break;
      case 'rake':
        f.sprite(at, { texture: 'claw', color: 0xc8ff9a, size: 1.2 * S, size1: 1.4 * S, life: 0.25, fadeIn: 0, fadeOut: 0.2, rot: face > 0 ? 0 : Math.PI / 2 });
        f.burst(at, { pool: 'leaf', color: C.leaf, count: 5, speed: 2.5, up: 1.5, size: 0.22, life: 0.5, gravity: 3 });
        break;
      case 'claw':
        f.sprite(at, { texture: 'claw', color: 0xd8ffc0, size: 1.0 * S, size1: 1.2 * S, life: 0.22, fadeIn: 0, fadeOut: 0.18, rot: face > 0 ? 0 : Math.PI / 2 });
        break;
      case 'arrow':
        f.burst(at, { pool: 'rock', color: 0x9b7a52, count: 3, speed: 2, up: 1.5, size: 0.12, life: 0.4, gravity: 9 });
        break;
      case 'void':
        f.flare(at, { color: C.void, size: 1.2 * S, life: 0.2 });
        f.burst(at, { color: C.soul, count: 8, speed: 2.5, up: 1, size: 0.22, life: 0.3 });
        f.burst(at, { pool: 'smoke', color: C.voidDark, count: 3, speed: 1, up: 0.5, size: 0.5, life: 0.5, gravity: 0 });
        break;
      case 'arcane':
        f.flare(at, { color: C.star, size: 1.2 * S, life: 0.2, rotate: 1 });
        f.burst(at, { pool: 'mote', color: C.arcane, count: 8, speed: 2.5, up: 1, size: 0.24, life: 0.35, gravity: 0 });
        break;
      case 'moon':
        cut(f, at, screenAngle(f, dir) + 0.8, { color: K.moonHot, len: 1.5 * S, width: 0.14 * S });
        f.burst(at, { color: K.moon, count: 5, speed: 3, up: 1, size: 0.18, life: 0.22 });
        break;
      case 'grave':
        f.flare(at, { color: K.grave, size: 1.1 * S, life: 0.2 });
        f.burst(at, { pool: 'skull', color: K.grave, count: 1, speed: 0.5, up: 1.4, size: 0.4, life: 0.5, gravity: 0 });
        f.burst(at, { color: K.grave, count: 6, speed: 2.4, up: 1, size: 0.2, life: 0.28 });
        break;
      case 'oath':
        f.burst(at, { pool: 'flame', color: K.oath, count: 5, speed: 2.4, up: 1.4, size: 0.34, life: 0.35, gravity: -1 });
        break;
      case 'magma':
        f.flare(at, { color: K.magmaHot, size: 1.5 * S, life: 0.18 });
        f.burst(at, { pool: 'flame', color: K.magma, count: 8, speed: 3.2, up: 1.6, size: 0.36, life: 0.35, gravity: 1 });
        f.burst(at, { pool: 'rock', color: K.rock, count: 3, speed: 3, up: 2, size: 0.16, life: 0.45, gravity: 10 });
        break;
      case 'quake':
        f.flare(at, { color: K.deepHot, size: 1.7 * S, life: 0.2 });
        f.burst(at, { color: K.gold, count: 12, speed: 4.5, up: 1.6, size: 0.24, life: 0.35 });
        f.shockwave(this.pos(t), { color: K.deep, radius: 1.4 * S, life: 0.25, opacity: 0.7 });
        f.light(at, { color: K.deep, intensity: 6, life: 0.2, distance: 3 });
        break;
      case 'spore':
        f.flare(at, { color: K.spore, size: 1.4 * S, life: 0.2 });
        f.burst(at, { pool: 'leaf', color: K.moss, count: 5, speed: 2.6, up: 1.4, size: 0.24, life: 0.5, gravity: 3 });
        f.burst(at, { pool: 'mote', color: K.spore, count: 6, speed: 2.4, up: 1, size: 0.24, life: 0.4, gravity: 0 });
        break;
      case 'frost':
        f.burst(at, { pool: 'mote', color: K.frost, count: 14, speed: 4.5, up: 1.8, size: 0.28, life: 0.45, gravity: 3 });
        f.light(at, { color: K.frost, intensity: 9, life: 0.25, distance: 4 });
        break;
      default:
        break;
    }
    if (e.crit) {
      f.flare(at, { color: 0xffe2a8, size: 1.9, life: 0.22, rotate: 0.8 });
      f.light(at, { color: 0xffd08a, intensity: 8, life: 0.25, distance: 3 });
    }
  }

  /** Skill damage arriving on a target (projectile skills land here). */
  skillHit(e, dir = { x: 0, z: 0 }, tick = false) {
    const src = e.source;
    if (!src) return;
    const f = this.vfx;
    const at = this.chest(e.target);
    const S = this.S(src);
    if (!e.silent && !tick) {
      const W = styleOf(src);
      spikes(f, at, { color: W.hot, size: 1.5 * S, life: 0.15 });
      spray(f, at, new THREE.Vector3(dir.x, 0.3, dir.z), { color: W.color, count: 9 * S, speed: 7, cone: 0.7, size: 0.26, life: 0.35 });
    }
    switch (src.heroId) {
      case 'lysa': {
        f.sprite(at, { texture: 'claw', color: C.thorn, size: 0.7 * S, size1: 0.9 * S, life: 0.18, fadeIn: 0, fadeOut: 0.15, rot: Math.random() * 6.28, opacity: 0.8 });
        f.burst(at, { pool: 'leaf', color: C.leaf, count: 5, speed: 2.6, up: 1.4, size: 0.22, life: 0.5, gravity: 3 });
        f.burst(at, { color: C.thorn, count: 6, speed: 3, size: 0.2, life: 0.25 });
        break;
      }
      case 'kael':
        f.flare(at, { color: C.sun, size: 2.4 * S, life: 0.3, rotate: 1 });
        f.sprite(at, { texture: 'sigil_sun', color: C.gold, size: 0.8, size1: 2.2 * S, life: 0.45, fadeIn: 0, fadeOut: 0.35, spin: 4 });
        f.burst(at, { color: C.gold, count: 18, speed: 4.5, up: 1.5, size: 0.28, life: 0.45 });
        f.light(at, { color: C.gold, intensity: 16, life: 0.45, distance: 5 });
        this.ctx.rig.shake(0.08);
        break;
      case 'maelis':
        f.flare(at, { color: C.star, size: 1.6 * S, life: 0.22, rotate: 1.2 });
        f.sprite(at, { texture: 'shock', color: C.arcane, size: 0.3, size1: 1.6 * S, life: 0.25, fadeIn: 0, fadeOut: 0.2 });
        f.burst(at, { pool: 'mote', color: C.star, count: 8, speed: 3, up: 1, size: 0.26, life: 0.4, gravity: 0 });
        f.light(at, { color: C.arcane, intensity: 7, life: 0.25, distance: 3 });
        break;
      case 'dagna':
        f.burst(at, { pool: 'flame', color: C.forge, count: 8, speed: 3, up: 1.5, size: 0.35, life: 0.4, gravity: -1 });
        break;
      default:
        break;
    }
  }

  // =================================================================== linger (statuses, shields)
  status(unit, id, on) {
    const v = this.b.viewOf(unit);
    if (!v) return;
    const f = this.vfx;
    if (!on) {
      this.end(unit, id);
      if (BOND_STATUS_END[id]) BOND_STATUS_END[id](this, unit, v);
      return;
    }
    if (STATUS[id]) {
      // refreshed statuses (Sanctuary re-applies every pulse) keep the effect they already have
      if (!this.linger.has(`${unit.id}:${id}`)) this.keep(unit, id, ...STATUS[id](this, unit, v, f));
      return;
    }
    const S = this.S(unit);
    switch (id) {
      case 'braced': {
        const a = f.decal(v.root.position, { texture: 'sigil_forge', color: C.forge, size: 2.2, size1: 1.5, life: 60, fadeIn: 0.15, fadeOut: 0.3, spin: 0.5, opacity: 0.75, follow: this.follow(unit), grow: 0.3 });
        const b = f.sprite(this.followSocket(unit, 'chest'), { texture: 'hexshield', color: 0xffb36b, size: 1.8, size1: 1.4, life: 60, fadeIn: 0.15, fadeOut: 0.3, opacity: 0.35, pulse: 6, grow: 0.3 });
        this.keep(unit, id, a, b);
        break;
      }
      case 'mark': {
        const a = f.decal(v.root.position, { texture: 'sigil_sun', color: 0xff7a4a, size: 1.5, life: 60, fadeIn: 0.1, fadeOut: 0.25, spin: 2.2, opacity: 0.9, follow: this.follow(unit) });
        const b = f.sprite(this.followSocket(unit, 'chest'), { texture: 'sigil_sun', color: 0xffb04a, size: 1.2, life: 60, fadeIn: 0.1, fadeOut: 0.2, spin: -2.5, opacity: 0.55 });
        this.keep(unit, id, a, b);
        break;
      }
      case 'bloodrage': {
        const glow = f.decal(v.root.position, { texture: 'glow', color: C.blood, size: 2.2 * S, life: 60, fadeIn: 0.2, fadeOut: 0.4, opacity: 0.6, follow: this.follow(unit) });
        const aura = f.emitter(60, () => {
          const p = v.root.position;
          for (let i = 0; i < 2; i++) {
            const a = Math.random() * 6.28;
            f.particle(f.flame, p.x + Math.cos(a) * 0.35, 0.08 + Math.random() * 0.35, p.z + Math.sin(a) * 0.2, { vy: 1.5 + Math.random(), color: Math.random() < 0.6 ? C.blood : C.rage, size: 0.3 * S, size1: 0.05, life: 0.42, drag: 0.8, alpha: 0.6 });
          }
          if (Math.random() < 0.15) f.particle(f.smoke, p.x, 1.4, p.z, { vy: 0.8, color: 0x3a1010, size: 0.5, size1: 1.0, life: 0.7, alpha: 0.5 });
        });
        this.keep(unit, id, glow, aura);
        break;
      }
      case 'root': {
        const a = f.decal(v.root.position, { texture: 'sigil_nature', color: C.grove, size: 0.9, size1: 1.25, life: 60, fadeIn: 0.1, fadeOut: 0.3, spin: -1, opacity: 0.6, follow: this.follow(unit), grow: 0.3 });
        this.keep(unit, id, a);
        break;
      }
      case 'regrowth': {
        const e = f.emitter(60, () => {
          if (Math.random() < 0.3) f.rise(v.root.position, { pool: 'mote', count: 1, radius: 0.5, color: C.sap, speed: 1.5, size: 0.3, life: 0.9 });
          if (Math.random() < 0.08) f.rise(v.root.position, { pool: 'leaf', count: 1, radius: 0.5, color: C.leaf, speed: 1.2, size: 0.25, life: 1.0, spin: 5 });
        });
        this.keep(unit, id, e);
        break;
      }
      case 'skyborn': {
        const e = f.emitter(60, () => {
          if (Math.random() < 0.4) {
            const p = v.socketWorld('chest', new THREE.Vector3());
            f.particle(f.mote, p.x + (Math.random() - 0.5) * 0.6, p.y + (Math.random() - 0.5) * 0.6, p.z, { vy: -0.3, color: 0xd8ffb0, size: 0.3, size1: 0.05, life: 0.6 });
          }
        });
        this.keep(unit, id, e);
        break;
      }
      default:
        break;
    }
  }

  shield(e, on) {
    const t = e.target;
    const v = this.b.viewOf(t);
    if (!v) return;
    const key = `shield:${e.shield && e.shield.id}`;
    const f = this.vfx;
    if (!on) {
      this.end(t, key, e.broken ? 0.08 : 0.35);
      if (e.broken) {
        const at = this.chest(t);
        f.burst(at, { pool: 'mote', color: 0xffe0c0, count: 16, speed: 4, up: 1.5, size: 0.24, life: 0.4, gravity: 3 });
        f.sprite(at, { texture: 'hexshield', color: 0xffffff, size: 1.6, size1: 2.4, life: 0.2, fadeIn: 0, fadeOut: 0.2 });
      }
      return;
    }
    const ward = e.shield && e.shield.id === 'ward';
    const color = SHIELD_COLOR[e.shield && e.shield.id] || 0xbfd8ff;
    const k = v.scaleMul;
    const bubble = f.sprite(this.followSocket(t, 'chest'), { texture: 'hexshield', color, size: 0.6, size1: 1.9 * k, life: 60, fadeIn: 0.12, fadeOut: 0.3, opacity: ward ? 0.65 : 0.5, pulse: 5, order: 60950, grow: 0.25 });
    f.sprite(this.followSocket(t, 'chest'), { texture: 'shock', color, size: 0.5, size1: 2.6, life: 0.3, fadeIn: 0, fadeOut: 0.25 });
    this.keep(t, key, bubble);
  }

  // =================================================================== deaths
  death(unit, dir = null) {
    const v = this.b.viewOf(unit);
    if (!v) return;
    const f = this.vfx;
    const p = v.root.position.clone();
    const ally = unit.team === 'A';
    const col = ally ? 0x9fd8ff : 0xff9f8f;
    const at = v.socketWorld('chest', new THREE.Vector3());
    f.burst(at, { color: col, count: 18, speed: 3.5, size: 0.3 });
    if (dir) {
      spikes(f, at, { color: 0xffffff, size: 2.1, life: 0.2 });
      spray(f, at, new THREE.Vector3(dir.x, 0.35, dir.z), { color: col, count: 20, speed: 9, cone: 0.5, size: 0.3, life: 0.5, floor: true });
      f.sprite(at, { texture: 'shock', color: col, size: 0.4, size1: 2.8, life: 0.3, fadeIn: 0, fadeOut: 0.25 });
      // it hits the ground a moment later, further on
      this.b.cues.after(0.36, () => f.dust(v.feet(), { count: 10, size: 0.9 }));
      this.ctx.rig.shake(0.07);
    }
    f.dust(p, { count: 12, size: 0.9 });
    f.decal(p, { texture: 'glow', color: col, size: 1.4, size1: 2.2, life: 0.6, fadeIn: 0, fadeOut: 0.5, opacity: 0.5 });
    // the soul rises
    f.rise(p, { pool: unit.heroId === 'husk' || heroDef(unit.heroId)?.faction === 'umbral' ? 'skull' : 'mote', count: 3, radius: 0.2, color: col, speed: 1.4, size: 0.5, life: 1.3, y: 0.8 });
    f.pillar(p, { color: col, height: 2.6, width: 0.8, life: 0.6, opacity: 0.35 });
  }
}
