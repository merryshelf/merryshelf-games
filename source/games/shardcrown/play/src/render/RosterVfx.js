import * as THREE from 'three';
import { cut } from './SwingVfx.js';

/**
 * Signature visuals of the second wave of heroes (Tamsin, Morrow, Isolde, Ilyra, Morvane,
 * Cinderheart, Mossfang, Thrain), in the same four beats as HeroVfx: charge, release,
 * impact, linger. `h` is the HeroVfx instance; its helpers find units and sockets.
 */
export const K = {
  steel: 0xbfdcff, banner: 0x5f9dff, holy: 0xffe08a, holyHot: 0xfff6d6,
  grave: 0x7dffb0, graveDark: 0x16382c,
  moon: 0x9ff0ff, moonHot: 0xeafcff, moonDark: 0x12303a,
  oath: 0xa55cff, oathHot: 0xe3c4ff, oathDark: 0x24103c,
  magma: 0xff6a1a, magmaHot: 0xffd27a, rock: 0x4a3a34,
  spore: 0xb6ff62, moss: 0x5fcf5a, bark: 0x7a5a36,
  deep: 0x6fd8ff, deepHot: 0xeafaff, gold: 0xffc65a,
  frost: 0x8fdcff, frostHot: 0xf0fbff, frostDeep: 0x2a5cff,
};
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = (a, b) => a + Math.random() * (b - a);

/** Width in metres of a decal that covers every hex within `r` of the centre. */
export const span = (r) => (r * 2 + 1) * 1.72;

// =================================================================== charge
export function rosterCast(h, unit, T) {
  const fx = h.vfx;
  const v = h.b.viewOf(unit);
  const S = h.S(unit);
  const p = v.root.position;
  const hand = v.socketWorld('projectile', V3());
  const ground = (texture, color, s0, s1, o = {}) => fx.decal(p, { texture, color, size: s0, size1: s1 * S, life: T + 0.45, fadeIn: 0.12, fadeOut: 0.35, spin: 0.9, opacity: 0.8, follow: h.follow(unit), ...o });
  switch (unit.heroId) {
    case 'tamsin':
      ground('sigil_holy', K.banner, 1.0, 2.0, { spin: 0.5, opacity: 0.6 });
      fx.converge(hand, { color: K.steel, count: 16, radius: 1.5, life: T });
      fx.sprite(h.followSocket(unit, 'chest'), { texture: 'glow', color: K.banner, size: 0.6, size1: 1.8 * S, life: T, fadeIn: T * 0.8, fadeOut: 0.1, opacity: 0.6 });
      break;
    case 'morrow': {
      ground('sigil_grave', K.grave, 1.2, 2.5, { spin: -0.8 });
      const center = p.clone();
      for (let i = 0; i < 4; i++) fx.particle(fx.skull, center.x, 0.5, center.z, { orbit: 4, center, oa: (i / 4) * 6.28, or: 0.75, vy: 0.9, color: K.grave, size: 0.42, size1: 0.3, life: T + 0.35, fadeIn: 0.1 });
      for (let i = 0; i < 8; i++) fx.particle(fx.smoke, center.x, 0.15, center.z, { orbit: 2.4, center, oa: (i / 8) * 6.28, or: 0.6, vy: 0.5, color: K.graveDark, size: 0.6, size1: 1.0, life: T + 0.4, alpha: 0.6, fadeIn: 0.1 });
      break;
    }
    case 'isolde':
      ground('sigil_holy', K.holy, 1.4, 3.0);
      fx.converge(hand, { color: K.holy, count: 24, radius: 1.9, life: T, size: 0.32 });
      fx.pillar(p, { color: K.holy, height: 5, width: 1.1 * S, life: T + 0.35, opacity: 0.55 });
      fx.light(p, { color: K.holy, intensity: 12, life: T + 0.4, distance: 5 });
      break;
    case 'ilyra':
      ground('sigil_moon', K.moon, 1.2, 2.2, { spin: -1.6 });
      fx.sprite(h.followSocket(unit, 'chest'), { texture: 'sigil_moon', color: K.moon, size: 0.8, size1: 2.0 * S, life: T + 0.2, fadeIn: 0.12, fadeOut: 0.2, opacity: 0.45, order: 59000, spin: 0.6 });
      for (let i = 0; i < 6; i++) fx.particle(fx.smoke, p.x + rnd(-0.3, 0.3), rnd(0.2, 0.9), p.z, { vy: 0.3, color: K.moonDark, size: 0.6, size1: 1.1, life: T + 0.2, alpha: 0.65, fadeIn: 0.06 });
      break;
    case 'morvane':
      ground('sigil_void', K.oath, 1.2, 2.4, { spin: 1.2 });
      fx.emitter(T, () => {
        const q = v.socketWorld('projectile', V3());
        fx.particle(fx.flame, q.x + rnd(-0.35, 0.35), q.y + rnd(-0.15, 0.15), q.z, { vy: 1.3, color: K.oath, size: 0.42, size1: 0.06, life: 0.4, drag: 1 });
        if (Math.random() < 0.5) fx.particle(fx.smoke, p.x - h.facing(unit) * rnd(0.1, 0.7), 0.15, p.z, { vx: -h.facing(unit) * 1.2, vy: 0.3, color: K.oathDark, size: 0.5, size1: 1.0, life: 0.5, alpha: 0.7 });
      });
      break;
    case 'cinderheart':
      ground('crack', K.magma, 1.0, 2.2, { spin: 0, opacity: 0.9, fadeOut: 0.6 });
      fx.sprite(h.followSocket(unit, 'chest'), { texture: 'glow', color: K.magma, size: 0.4, size1: 2.4 * S, life: T + 0.05, fadeIn: T * 0.7, fadeOut: 0.06, pulse: 40 });
      fx.converge(h.chest(unit), { color: K.magmaHot, count: 22, radius: 1.8, life: T, pool: 'flame', size: 0.4 });
      fx.light(p, { color: K.magma, intensity: 14, life: T + 0.3, distance: 5 });
      break;
    case 'mossfang':
      ground('sigil_nature', K.spore, 1.6, 3.2);
      fx.converge(hand, { color: K.spore, count: 26, radius: 2.4, life: T, pool: 'leaf', size: 0.36 });
      fx.converge(hand, { color: K.spore, count: 20, radius: 2.0, life: T, size: 0.32 });
      fx.sprite(h.followSocket(unit, 'projectile'), { texture: 'glow', color: K.spore, size: 0.3, size1: 1.7 * S, life: T + 0.05, fadeIn: T * 0.8, fadeOut: 0.06 });
      break;
    case 'thrain':
      ground('sigil_forge', K.deep, 1.2, 2.6, { spin: 1.4 });
      fx.sprite(h.followSocket(unit, 'projectile'), { texture: 'star', color: K.deep, size: 0.6, size1: 2.2 * S, life: Math.min(T, 0.4), fadeIn: 0.25, fadeOut: 0.12, spin: 4 });
      fx.light(p, { color: K.deep, intensity: 10, life: T, distance: 4 });
      break;
    case 'hollowking':
      ground('sigil_frost', K.frost, 2.0, 5.0, { spin: 0.4, opacity: 0.9 });
      fx.converge(hand, { color: K.frostHot, count: 30, radius: 2.6, life: T, size: 0.34 });
      fx.sprite(h.followSocket(unit, 'chest'), { texture: 'sigil_frost', color: K.frost, size: 1.4, size1: 3.4, life: T + 0.2, fadeIn: 0.2, fadeOut: 0.2, opacity: 0.4, order: 59000, spin: -0.8 });
      fx.light(p, { color: K.frost, intensity: 16, life: T + 0.3, distance: 6 });
      break;
    default:
      break;
  }
}

// =================================================================== release + impact
export function rosterHandlers(h) {
  const b = h.b;
  const fx = () => h.vfx;
  const after = (t, fn) => b.cues.after(t, fn);
  const W = (hex) => b.worldOfHex(hex);

  return {
    // Tamsin: the shield lands and golden chains drag every eye onto her
    holdTheLine: (c) => {
      const p = h.pos(c.unit);
      const S = h.S(c.unit);
      const f = fx();
      f.shockwave(p, { color: K.banner, radius: 4.2, life: 0.5 });
      f.decal(p, { texture: 'sigil_holy', color: K.holy, size: 1.4, size1: 3.6 * S, life: 0.9, fadeIn: 0.03, fadeOut: 0.6, ease: 4, spin: 0.6 });
      f.hexFlash(b.hexWorlds(c.hex, c.radius), { color: K.banner, life: 0.7, opacity: 0.35 });
      f.sprite(h.followSocket(c.unit, 'chest'), { texture: 'hexshield', color: K.holy, size: 3.4 * S, size1: 1.7, life: 0.45, fadeIn: 0.02, fadeOut: 0.2, grow: 0.25 });
      f.burst(h.chest(c.unit), { color: K.holyHot, count: 20, speed: 4.5, up: 1.5, size: 0.26, life: 0.4 });
      f.dust(p, { count: 12 });
      f.light(p, { color: K.holy, intensity: 18, life: 0.6, distance: 6 });
      h.ctx.rig.punch(0, -0.1);
      for (const t of c.targets) {
        f.beam((o) => b.chestOf(t, o), (o) => b.chestOf(c.unit, o), { color: K.holy, width: 0.07, life: 0.55, jag: 0.06, flicker: true });
        f.flare(h.chest(t), { color: 0xff7a5a, size: 1.1, life: 0.3 });
      }
    },

    // Morrow: a green thread of borrowed life; the Husk itself climbs out in husk.rise
    raiseHusk: (c) => {
      const v = b.viewOf(c.unit);
      const f = fx();
      if (v) f.flare(v.socketWorld('projectile', V3()), { color: K.grave, size: 2.2 * h.S(c.unit), life: 0.35, rotate: 1 });
      if (c.husk && v) f.beam((o) => v.socketWorld('projectile', o), (o) => b.chestOf(c.husk, o), { color: K.grave, width: 0.1, life: 0.4, jag: 0.35, flicker: true });
      if (c.target) {
        const q = h.pos(c.target);
        f.beam((o) => b.chestOf(c.unit, o), (o) => b.chestOf(c.target, o), { color: K.grave, width: 0.08, life: 0.5, jag: 0.12 });
        f.rise(q, { pool: 'mote', count: 12, radius: 0.5, color: K.grave, speed: 1.8, size: 0.3, life: 0.9 });
        f.decal(q, { texture: 'sigil_grave', color: K.grave, size: 1.8, size1: 1.2, life: 0.7, fadeIn: 0.05, fadeOut: 0.4, spin: 2, opacity: 0.7 });
      }
    },

    // Isolde: the ground itself turns to daylight for as long as the zone lasts
    consecration: (c) => {
      const p = W(c.hex);
      const S = h.S(c.unit);
      const f = fx();
      const D = c.duration;
      const size = span(c.radius);
      f.shockwave(p, { color: K.holyHot, radius: size * 0.55, life: 0.55 });
      f.decal(p, { texture: 'sigil_holy', color: K.holy, size: 1.5, size1: size, life: D, fadeIn: 0.1, fadeOut: 0.6, grow: 0.35, ease: 3, spin: 0.22, opacity: 0.62, order: 884 });
      f.decal(p, { texture: 'glow', color: K.holy, size: size * 1.05, life: D, fadeIn: 0.3, fadeOut: 0.6, opacity: 0.34, order: 883 });
      f.hexFlash(b.hexWorlds(c.hex, c.radius), { color: K.holy, life: 0.6, opacity: 0.45 });
      f.pillar(p, { color: K.holyHot, height: 7, width: 2.2 * S, life: 0.7, opacity: 0.85 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.283 + 0.26;
        f.pillar(V3(p.x + Math.cos(a) * size * 0.46, 0, p.z + Math.sin(a) * size * 0.46), { color: K.holy, height: 2.6, width: 0.45, life: D, fadeIn: 0.25, fadeOut: 0.5, opacity: 0.4 });
      }
      f.emitter(D - 0.3, () => {
        if (Math.random() < 0.7) {
          const a = rnd(0, 6.283);
          const r = Math.sqrt(Math.random()) * size * 0.46;
          f.particle(f.mote, p.x + Math.cos(a) * r, 0.05, p.z + Math.sin(a) * r, { vy: rnd(0.8, 1.7), color: K.holy, size: 0.26, size1: 0.05, life: 1.1, drag: 0.4, fadeIn: 0.1 });
        }
      });
      f.light(p, { color: K.holy, intensity: 20, life: 1.0, distance: 7 });
      h.ctx.rig.shake(0.1);
    },

    // Ilyra: gone in a breath of night, then two crescents where the throat was
    pounce: (c) => {
      const f = fx();
      const S = h.S(c.unit) * (c.leap ? 1.25 : 1);
      const from = W(c.from);
      f.burst(from.clone().setY(0.6), { pool: 'smoke', color: K.moonDark, count: 10, speed: 1.6, up: 0.6, size: 0.8, life: 0.6, gravity: 0 });
      f.decal(from, { texture: 'sigil_moon', color: K.moon, size: 1.4, size1: 0.6, life: 0.4, fadeIn: 0, fadeOut: 0.3, spin: -5 });
      after(Math.max(0, c.lead - 0.02), () => {
        const at = h.chest(c.target);
        const face = Math.sign(h.pos(c.target).x - from.x) || 1;
        const blade = { color: K.moon, hot: K.moonHot, r: 1.6 * S, w: 0.6 * S, from: 125, to: -55, sweep: 0.1, fade: 0.22 };
        h.sweep(c.unit, blade);
        after(0.07, () => h.sweep(c.unit, { ...blade, from: -75, to: 110, tilt: 1.15 }));
        cut(f, at, 0.75 * face, { color: K.moonHot, len: 2.8 * S, width: 0.26 * S, life: 0.22 });
        after(0.07, () => cut(f, at, -0.75 * face, { color: K.moon, len: 2.8 * S, width: 0.26 * S, life: 0.22 }));
        f.sprite(at, { texture: 'sigil_moon', color: K.moon, size: 0.8, size1: 2.4 * S, life: 0.4, fadeIn: 0, fadeOut: 0.32, spin: 3 });
        f.burst(at, { color: K.moonHot, count: 16, speed: 5, up: 1.2, size: 0.24, life: 0.35 });
        f.light(at, { color: K.moon, intensity: 14, life: 0.35, distance: 4 });
        h.ctx.rig.punch(0.05 * face, 0);
      });
    },

    // Morvane: a violet wake burned along the ground he crossed
    charge: (c) => {
      const f = fx();
      const a = W(c.from);
      const z = W(c.to);
      const S = h.S(c.unit);
      const n = Math.max(3, c.path.length * 2);
      for (let i = 0; i <= n; i++) {
        const k = i / n;
        after(c.duration * k, () => {
          const q = V3(a.x + (z.x - a.x) * k, 0, a.z + (z.z - a.z) * k);
          f.decal(q, { texture: 'glow', color: K.oath, size: 1.5 * S, life: 1.0, fadeIn: 0, fadeOut: 0.9, opacity: 0.55 });
          for (let j = 0; j < 3; j++) f.particle(f.flame, q.x + rnd(-0.3, 0.3), 0.1, q.z + rnd(-0.2, 0.2), { vy: rnd(1.2, 2.4), color: K.oath, size: 0.55, size1: 0.08, life: rnd(0.4, 0.8), drag: 1 });
          f.particle(f.smoke, q.x, 0.2, q.z, { vy: 0.5, color: K.oathDark, size: 0.7, size1: 1.3, life: 0.8, alpha: 0.6 });
        });
      }
      const v = b.viewOf(c.unit);
      if (v) {
        let t = 0;
        f.emitter(c.duration, (dt) => {
          t += dt;
          if (t < 0.035) return;
          t = 0;
          v.afterimage(K.oath, 0.35, 0.7);
        });
      }
      after(c.duration, () => {
        f.shockwave(z, { color: K.oath, radius: 2.4 * S, life: 0.4 });
        f.debris(z, { count: 8, color: 0x3a3044, speed: 3, up: 3.5, size: 0.24 });
        h.ctx.rig.shake(0.16);
      });
    },
    'charge.hit': (c) => {
      const f = fx();
      const at = h.chest(c.target);
      h.sweep(c.unit, { color: K.oath, hot: K.oathHot, r: 1.9 * h.S(c.unit), w: 0.7, from: 60, to: -70, tilt: 1.1, sweep: 0.1, fade: 0.24 });
      cut(f, at, 0.4, { color: K.oathHot, len: 2.8 * h.S(c.unit), width: 0.28, life: 0.22 });
      f.burst(at, { color: K.oathHot, count: 14, speed: 5, up: 1.6, size: 0.26, life: 0.35 });
      f.light(at, { color: K.oath, intensity: 12, life: 0.3, distance: 4 });
    },

    // Cinderheart: the core opens and the floor stops being solid
    magmaCore: (c) => {
      const p = h.pos(c.unit);
      const S = h.S(c.unit);
      const f = fx();
      const size = span(c.radius);
      f.shockwave(p, { color: K.magmaHot, radius: size * 0.55, life: 0.55 });
      after(0.08, () => f.shockwave(p, { color: K.magma, radius: size * 0.42, life: 0.5, opacity: 0.8 }));
      f.decal(p, { texture: 'crack', color: 0xff5a10, size: size, life: 3.4, fadeIn: 0.03, fadeOut: 2.4, rot: rnd(0, 6.28), order: 885 });
      f.decal(p, { texture: 'glow', color: K.magma, size: size, life: 1.2, fadeIn: 0, fadeOut: 1.1, opacity: 0.7 });
      f.pillar(p, { color: K.magma, height: 5, width: 2.4 * S, life: 0.7, opacity: 0.8 });
      f.burst(h.chest(c.unit), { pool: 'flame', color: K.magma, count: 34 * S, speed: 6, up: 3.5, size: 0.55, life: 0.7, gravity: 3 });
      f.debris(p, { count: 16 * S, color: K.rock, speed: 5, up: 6, size: 0.36 });
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * 6.283 + rnd(-0.2, 0.2);
        const r = rnd(1.4, size * 0.45);
        after(rnd(0.05, 0.3), () => f.rise(V3(p.x + Math.cos(a) * r, 0, p.z + Math.sin(a) * r), { pool: 'flame', count: 6, radius: 0.3, color: K.magma, speed: 3, size: 0.5, life: 0.6 }));
      }
      f.light(p, { color: K.magma, intensity: 24, life: 1.3, distance: 8 });
      h.ctx.rig.shake(0.28);
      h.ctx.rig.punch(0, -0.16);
    },

    // Mossfang: a gale of spores that heals his side and nails the other to the ground
    sporeGale: (c) => {
      const v = b.viewOf(c.unit);
      const p = h.pos(c.unit);
      const S = h.S(c.unit);
      const f = fx();
      const L = c.length * 1.732 + 1.4;
      const ang = Math.atan2(-c.dir.z, c.dir.x);
      const mid = V3(p.x + c.dir.x * L * 0.5, 0, p.z + c.dir.z * L * 0.5);
      f.decal(mid, { texture: 'gust', color: K.spore, size: L * 0.9, size1: L * 1.05, life: 0.9, fadeIn: 0.06, fadeOut: 0.5, rot: ang, opacity: 0.85 });
      after(0.1, () => f.decal(mid, { texture: 'gust', color: K.holyHot, size: L * 0.8, size1: L * 1.1, life: 0.6, fadeIn: 0.05, fadeOut: 0.45, rot: ang, opacity: 0.4 }));
      f.hexFlash(c.hexes.map(W), { color: K.moss, life: 1.0, opacity: 0.4 });
      const mouth = v ? v.socketWorld('projectile', V3()) : p.clone().setY(1.2);
      f.flare(mouth, { color: K.spore, size: 3 * S, life: 0.4 });
      f.emitter(0.5, () => {
        for (let i = 0; i < 5; i++) {
          const a = Math.atan2(c.dir.z, c.dir.x) + rnd(-0.45, 0.45);
          const s = rnd(8, 14);
          const leaf = i < 2;
          f.particle(leaf ? f.leaf : f.mote, mouth.x, rnd(0.5, 1.3), mouth.z, {
            vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: rnd(-0.4, 0.8), drag: 2.0, color: leaf ? K.moss : K.spore, size: leaf ? 0.34 : 0.36, size1: 0.1, life: rnd(0.5, 1.0), spin: 8, floor: true,
          });
        }
        f.particle(f.smoke, mouth.x, 0.8, mouth.z, { vx: c.dir.x * 9 + rnd(-2, 2), vz: c.dir.z * 9 + rnd(-2, 2), drag: 2.2, color: 0x7fae4a, size: 0.7, size1: 2.0, life: 0.9, alpha: 0.35 });
      });
      f.light(mid, { color: K.spore, intensity: 18, life: 0.9, distance: 7 });
      h.ctx.rig.shake(0.16);
    },
    'mossfang.bark': (c) => {
      const p = h.pos(c.unit);
      const f = fx();
      const center = p.clone();
      f.decal(p, { texture: 'sigil_nature', color: K.moss, size: 1.4, size1: 4.0, life: c.duration, fadeIn: 0.1, fadeOut: 0.5, spin: 1.2, grow: 0.4 });
      for (let i = 0; i < 26; i++) f.particle(f.leaf, center.x, rnd(0.1, 0.6), center.z, { orbit: rnd(3, 5), center, oa: rnd(0, 6.28), or: rnd(0.7, 1.2), vy: rnd(0.5, 1.2), color: i % 3 ? K.moss : K.spore, size: 0.34, size1: 0.2, life: rnd(1.0, c.duration), spin: 6, fadeIn: 0.1 });
      f.debris(p, { count: 14, color: K.bark, speed: 3, up: 4, size: 0.3 });
      f.pillar(p, { color: K.moss, height: 5, width: 2, life: 0.9, opacity: 0.6 });
      h.ctx.rig.shake(0.14);
    },

    // Thrain: up, a held breath, and down on the biggest crowd
    'verdict.leap': (c) => {
      const f = fx();
      const p = h.pos(c.unit);
      f.dust(p, { count: 16, size: 1.1 });
      f.shockwave(p, { color: K.deep, radius: 1.8, life: 0.35 });
      f.hexFlash(b.hexWorlds(c.to, 1), { color: K.deep, life: c.duration + 0.15, opacity: 0.6, fadeIn: 0.2 });
      const v = b.viewOf(c.unit);
      const at = W(c.to);
      // the hammer's ghost hangs over the target and grows heavier
      f.sprite(at, { texture: 'warhammer', color: K.deep, size: 1.6, size1: 3.6 * h.S(c.unit), life: c.duration, fadeIn: c.duration * 0.7, fadeOut: 0.05, opacity: 0.6, offset: V3(0, 2.6, 0), order: 60800 });
      if (v) {
        f.emitter(c.duration, () => {
          const q = v.socketWorld('projectile', V3());
          f.particle(f.add, q.x, q.y, q.z, { color: K.deep, size: 0.7, size1: 0.08, life: 0.35, drag: 0 });
          if (Math.random() < 0.4) v.afterimage(K.deep, 0.22, 0.4);
        });
      }
    },
    'verdict.slam': (c) => {
      const p = W(c.hex);
      const S = h.S(c.unit);
      const f = fx();
      f.shockwave(p, { color: K.deepHot, radius: 4.4 * S, life: 0.55 });
      after(0.07, () => f.shockwave(p, { color: K.gold, radius: 3.0 * S, life: 0.45, opacity: 0.8 }));
      f.decal(p, { texture: 'crack', color: K.deep, size: 4.8 * S, life: 2.4, fadeIn: 0.02, fadeOut: 1.6, rot: rnd(0, 6.28), order: 885 });
      f.decal(p, { texture: 'sigil_forge', color: K.gold, size: 2.4, size1: 5.0 * S, life: 1.0, fadeIn: 0.02, fadeOut: 0.8, ease: 4, spin: 0.5 });
      f.hexFlash(b.hexWorlds(c.hex, c.radius), { color: K.deepHot, life: 0.5, opacity: 0.6, fadeIn: 0 });
      f.pillar(p, { color: K.deep, height: 6.5, width: 2.4 * S, life: 0.6, opacity: 0.85 });
      f.debris(p, { count: 24 * S, color: 0x6a6f7c, speed: 5.5, up: 7, size: 0.38 });
      f.burst(p.clone().setY(0.4), { color: K.deepHot, count: 30 * S, speed: 7, up: 3, size: 0.3, life: 0.5 });
      f.dust(p, { count: 20, size: 1.3 });
      f.light(p, { color: K.deep, intensity: 26, life: 0.9, distance: 8 });
      h.ctx.rig.punch(0, -0.32);
      h.ctx.screenFx.flash('#c8ecff', 0.14, 0.3);
    },

    // Shade trait: two puffs of night and a line of after-images between them
    'shade.leap': (c) => {
      const f = fx();
      for (const w of [W(c.from), W(c.to)]) {
        f.burst(w.clone().setY(0.6), { pool: 'smoke', color: 0x1c1430, count: 9, speed: 1.6, up: 0.6, size: 0.85, life: 0.7, gravity: 0 });
        f.decal(w, { texture: 'glow', color: 0x7a5cff, size: 1.8, life: 0.6, fadeIn: 0, fadeOut: 0.5, opacity: 0.5 });
      }
    },
  };
}

// =================================================================== statuses
/** Lingering visuals keyed by status id; returns the effect objects to keep alive. */
export const ROSTER_STATUS = {
  burn: (h, u, v, f) => [aura(f, v, 'flame', K.magma, { rate: 0.5, size: 0.38, r: 0.3, top: 0.8 })],
  molten: (h, u, v, f) => [
    f.decal(v.root.position, { texture: 'glow', color: K.magma, size: 2.8, life: 60, fadeIn: 0.2, fadeOut: 0.5, opacity: 0.6, follow: h.follow(u) }),
    aura(f, v, 'flame', K.magma, { rate: 0.9, size: 0.45, r: 0.5, top: 1.2 }),
  ],
  frozen: (h, u, v, f) => {
    const s = 1.45 * v.scaleMul;
    f.burst(h.chest(u), { pool: 'mote', color: K.frostHot, count: 14, speed: 2.6, up: 1, size: 0.26, life: 0.5, gravity: 2 });
    return [
      f.sprite(h.follow(u), { texture: 'ice', color: 0xffffff, additive: false, size: 0.5, size1: s, life: 60, fadeIn: 0.04, fadeOut: 0.25, grow: 0.14, opacity: 0.72, offset: V3(0, s * 0.33, 0.02), order: 59900 }),
      f.decal(v.root.position, { texture: 'sigil_frost', color: K.frost, size: 1.7, life: 60, fadeIn: 0.1, fadeOut: 0.3, opacity: 0.7, follow: h.follow(u) }),
    ];
  },
  chill: (h, u, v, f) => [aura(f, v, 'mote', K.frost, { rate: 0.16, size: 0.22, r: 0.4, top: 1.2, vy: -0.4 })],
  weakened: (h, u, v, f) => [aura(f, v, 'mote', 0xb06cff, { rate: 0.18, size: 0.24, r: 0.35, top: 1.3, vy: -0.9 })],
  shadowstep: (h, u, v, f) => [aura(f, v, 'smoke', 0x2a1c48, { rate: 0.25, size: 0.45, size1: 0.9, r: 0.3, top: 0.6, alpha: 0.45 })],
  barkskin: (h, u, v, f) => [
    f.sprite(h.followSocket(u, 'chest'), { texture: 'hexshield', color: K.moss, size: 0.8, size1: 2.9, life: 60, fadeIn: 0.1, fadeOut: 0.4, opacity: 0.75, grow: 0.3, pulse: 5, order: 60950 }),
  ],
  blight: (h, u, v, f) => [aura(f, v, 'smoke', 0x4a2070, { rate: 0.3, size: 0.4, size1: 0.8, r: 0.35, top: 0.9, alpha: 0.5 }), aura(f, v, 'mote', 0xc07aff, { rate: 0.2, size: 0.24, r: 0.35, top: 0.9 })],
  sanctuary: (h, u, v, f) => [f.decal(v.root.position, { texture: 'ring', color: K.holy, size: 1.5, life: 60, fadeIn: 0.2, fadeOut: 0.3, opacity: 0.35, follow: h.follow(u) })],
  reborn: (h, u, v, f) => [aura(f, v, 'flame', 0xffa030, { rate: 1.4, size: 0.5, r: 0.45, top: 1.2, vy: 2.6 })],
};

/** Particles around a figure's body while a status lasts. */
export function aura(f, v, pool, color, { rate = 0.4, size = 0.3, size1 = 0.05, r = 0.35, top = 1.1, vy = 1.4, alpha = 0.9 } = {}) {
  return f.emitter(60, (dt) => {
    let n = rate * dt * 60;
    while (n > 0) {
      if (Math.random() < n) {
        const p = v.root.position;
        const a = Math.random() * 6.283;
        const k = v.scaleMul;
        f.particle(f[pool], p.x + Math.cos(a) * r * k, p.y + (0.1 + Math.random() * top) * k, p.z + Math.sin(a) * r * 0.6 * k, { vy: vy * (0.6 + Math.random() * 0.8), color, size: size * k, size1: size1 * k, life: 0.6, drag: 0.8, alpha, fadeIn: 0.05 });
      }
      n -= 1;
    }
  });
}

/** Colour cast on the figure while a status lasts; later entries win. */
export const STATUS_TINT = {
  chill: 0xc4e4ff, winterguard: 0xffffff, weakened: 0xd6c4ee, blight: 0xd0a8f0, shadowstep: 0xb8b0d8, burn: 0xffd0b0,
  bloodrage: 0xffb0a0, bossrage: 0xffa090, skyborn: 0xd9ffd0, molten: 0xffc49a, overheat: 0xffb080, barkskin: 0xb8f0a0,
  titan: 0xffc890, reborn: 0xffd890, offered: 0x9affc8, frozen: 0x8cc8ff, crowned: 0xc4f0ff,
};
