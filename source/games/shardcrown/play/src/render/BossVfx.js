import * as THREE from 'three';
import { K, aura } from './RosterVfx.js';

/** Boss telegraphs, strikes and phases, plus the Crown Shards that show themselves in a fight. */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = (a, b) => a + Math.random() * (b - a);

export function bossHandlers(h) {
  const b = h.b;
  const fx = () => h.vfx;
  const after = (t, fn) => b.cues.after(t, fn);
  const W = (hex) => b.worldOfHex(hex);
  const bossColor = (u) => (u && u.boss ? u.boss.color : '#ff5a3c');

  const iceSpikes = (w, s = 1.3, life = 0.9) => {
    const f = fx();
    f.sprite(w, { texture: 'ice', color: 0xffffff, additive: false, size: 0.2, size1: s, life, fadeIn: 0.03, fadeOut: 0.35, grow: 0.09, offset: V3(rnd(-0.12, 0.12), s * 0.33, 0), order: 1000 + Math.round((w.z + 0.2 + 30) * 20) + 5 });
    f.burst(w.clone().setY(0.4), { pool: 'mote', color: K.frostHot, count: 7, speed: 3, up: 3.5, size: 0.26, life: 0.5, gravity: 5 });
  };

  return {
    // the promise every boss makes: these hexes, this long
    'boss.telegraph': (c) => {
      const f = fx();
      for (const x of c.hexes) {
        const w = W(x);
        f.decal(w, { texture: 'warn', color: c.color, size: 2.02, life: c.duration + 0.1, fadeIn: 0.12, fadeOut: 0.12, opacity: 0.85, order: 895, additive: true });
        f.decal(w, { texture: 'warn', color: 0xffffff, size: 0.2, size1: 2.02, life: c.duration, fadeIn: 0.1, fadeOut: 0.05, opacity: 0.45, order: 896, ease: 1 });
      }
      const v = b.viewOf(c.unit);
      if (v) {
        f.sprite(h.followSocket(c.unit, 'head'), { texture: 'star', color: c.color, size: 0.6, size1: 2.6, life: c.duration, fadeIn: c.duration * 0.8, fadeOut: 0.08, spin: 3 });
        if (!c.unit.performing) v.play('skill', { syncEvent: 'cast', syncTime: c.duration });
      }
    },
    'boss.quake': (c) => {
      const f = fx();
      const p = W(c.hex);
      f.shockwave(p, { color: 0xff6a3c, radius: 5, life: 0.5 });
      f.decal(p, { texture: 'crack', color: 0xff4a1a, size: 5.4, life: 2.6, fadeIn: 0.02, fadeOut: 1.7, order: 885, rot: rnd(0, 6) });
      f.hexFlash(b.hexWorlds(c.hex, 1), { color: 0xff5a2a, life: 0.6, opacity: 0.7, fadeIn: 0 });
      f.debris(p, { count: 26, color: K.rock, speed: 6, up: 7, size: 0.4 });
      f.pillar(p, { color: 0xff5a2a, height: 5, width: 2.4, life: 0.6, opacity: 0.7 });
      f.dust(p, { count: 22, size: 1.4 });
      f.light(p, { color: 0xff5a2a, intensity: 24, life: 0.8, distance: 8 });
      h.ctx.rig.shake(0.32);
      h.ctx.rig.punch(0, -0.2);
    },
    'boss.blight': (c) => {
      const f = fx();
      for (const x of c.hexes) {
        const p = W(x);
        f.pillar(p, { color: 0xa04aff, height: 4, width: 1.3, life: 0.7, opacity: 0.7 });
        f.decal(p, { texture: 'sigil_nature', color: 0xa04aff, size: 1, size1: 2.6, life: 1.2, fadeIn: 0.03, fadeOut: 0.8, spin: 1.5, ease: 4 });
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * 6.28 + 0.4;
          const sz = rnd(0.9, 1.3);
          f.sprite(V3(p.x + Math.cos(a) * 0.55, 0, p.z + Math.sin(a) * 0.4), { texture: 'root', color: 0xc9a0ff, additive: false, size: 0.15, size1: sz, life: 1.8, fadeIn: 0.04, fadeOut: 0.4, grow: 0.16, offset: V3(0, sz * 0.42, 0), rot: rnd(-0.4, 0.4), order: 1000 + Math.round((p.z + Math.sin(a) * 0.4 + 30) * 20) });
        }
        f.debris(p, { count: 10, color: 0x3a2a44, speed: 3, up: 5, size: 0.28 });
        f.burst(p.clone().setY(0.4), { pool: 'smoke', color: 0x4a2070, count: 8, speed: 1.4, up: 1, size: 0.8, life: 0.9, gravity: 0 });
        f.light(p, { color: 0xa04aff, intensity: 14, life: 0.8, distance: 5 });
      }
      h.ctx.rig.shake(0.2);
    },
    'boss.meteor': (c) => {
      const f = fx();
      const p = W(c.hex);
      const from = V3(p.x + 3.4, 10, p.z - 3.5);
      const at = V3();
      let t = 0;
      const fly = (o) => o.copy(from).lerp(p, Math.min(1, t / c.lead));
      f.sprite(fly, { texture: 'glow', color: K.magma, size: 1.4, size1: 2.2, life: c.lead, fadeIn: 0.05, fadeOut: 0.02 });
      f.sprite(fly, { texture: 'glow', color: K.magmaHot, size: 0.7, size1: 1.1, life: c.lead, fadeIn: 0.05, fadeOut: 0.02 });
      f.emitter(c.lead, (dt) => {
        t += dt;
        fly(at);
        for (let i = 0; i < 3; i++) f.particle(f.flame, at.x + rnd(-0.2, 0.2), at.y + rnd(-0.2, 0.2), at.z, { vx: 1.5, vy: 2.5, color: K.magma, size: rnd(0.5, 0.9), size1: 0.1, life: 0.4, drag: 1 });
        f.particle(f.rock, at.x, at.y, at.z, { color: 0x3a2a24, size: 0.5, size1: 0.5, life: 0.05, drag: 0 });
        f.particle(f.smoke, at.x, at.y, at.z, { color: 0x2a2020, size: 0.6, size1: 1.4, life: 0.7, alpha: 0.5, drag: 0 });
      });
      after(c.lead, () => {
        f.shockwave(p, { color: K.magmaHot, radius: 3.6, life: 0.45 });
        f.decal(p, { texture: 'crack', color: K.magma, size: 3.6, life: 2.2, fadeIn: 0.02, fadeOut: 1.5, order: 885, rot: rnd(0, 6) });
        f.burst(p.clone().setY(0.3), { pool: 'flame', color: K.magma, count: 20, speed: 5, up: 4, size: 0.55, life: 0.6, gravity: 3 });
        f.debris(p, { count: 10, color: K.rock, speed: 4.5, up: 6, size: 0.3 });
        f.light(p, { color: K.magma, intensity: 18, life: 0.6, distance: 6 });
        h.ctx.rig.shake(0.13);
      });
    },
    'boss.heat': (c) => {
      const f = fx();
      const p = h.pos(c.unit);
      f.shockwave(p, { color: K.magma, radius: 4.2, life: 0.6, opacity: 0.55 });
      for (let i = 0; i < 14 * f.quality; i++) {
        const a = rnd(0, 6.283);
        f.particle(f.flame, p.x + Math.cos(a) * 3.6, 0.1, p.z + Math.sin(a) * 3.6, { vy: rnd(1.2, 2.6), color: K.magma, size: 0.55, size1: 0.06, life: 0.7, drag: 0.8 });
      }
    },
    'boss.phase': (c) => {
      const f = fx();
      const v = b.viewOf(c.unit);
      const col = bossColor(c.unit);
      const p = h.pos(c.unit);
      h.ctx.terrain?.pulse(2);
      h.ctx.screenFx.flash(col, 0.24, 0.6);
      f.shockwave(p, { color: col, radius: 9, life: 0.7 });
      after(0.12, () => f.shockwave(p, { color: 0xffffff, radius: 6, life: 0.5, opacity: 0.6 }));
      f.sprite(h.followSocket(c.unit, 'head'), { texture: 'crown', color: col, size: 1, size1: 4.6, life: 1.1, fadeIn: 0.05, fadeOut: 0.6, offset: V3(0, 0.9, 0), grow: 0.5 });
      f.pillar(p, { color: col, height: 10, width: 3.6, life: 1.1, opacity: 0.85 });
      f.burst(h.chest(c.unit), { color: col, count: 50, speed: 8, up: 4, size: 0.4, life: 0.8 });
      f.light(p, { color: col, intensity: 28, life: 1.4, distance: 12 });
      h.ctx.rig.shake(0.4);
      if (v) {
        v.setRim(col, 1);
        v.setSize((v.restSize || 1) * 1.06);
        v.play('skill');
      }
    },

    // ------------------------------------------------------------- The Hollow King
    sunder: (c) => {
      const f = fx();
      const p = h.pos(c.unit);
      f.shockwave(p, { color: K.frost, radius: 5.2, life: 0.55 });
      f.decal(p, { texture: 'sigil_frost', color: K.frost, size: 2, size1: 8.4, life: 1.3, fadeIn: 0.02, fadeOut: 1.0, ease: 4, spin: 0.3 });
      f.decal(p, { texture: 'crack', color: K.frost, size: 6, life: 2.2, fadeIn: 0.02, fadeOut: 1.5, order: 885 });
      for (const w of b.hexWorlds(c.hex, c.radius)) {
        const d = Math.hypot(w.x - p.x, w.z - p.z);
        if (d < 0.5) continue;
        after(d * 0.045, () => iceSpikes(w, d > 2.4 ? 1.15 : 1.5));
      }
      f.light(p, { color: K.frost, intensity: 24, life: 0.9, distance: 9 });
      h.ctx.rig.punch(0, -0.22);
    },
    'king.sweep': (c) => {
      const f = fx();
      const xs = c.hexes.map((x) => ({ w: W(x) })).sort((a, z) => a.w.x - z.w.x);
      const x0 = xs[0].w.x;
      for (const { w } of xs) {
        after((w.x - x0) * 0.028, () => {
          iceSpikes(w, rnd(1.35, 1.75), 1.0);
          f.decal(w, { texture: 'glow', color: K.frost, size: 2.2, life: 0.8, fadeIn: 0, fadeOut: 0.7, opacity: 0.6 });
        });
      }
      const mid = xs[Math.floor(xs.length / 2)].w;
      f.light(mid, { color: K.frost, intensity: 24, life: 0.9, distance: 10 });
      h.ctx.screenFx.flash('#bfe8ff', 0.12, 0.3);
      h.ctx.rig.shake(0.24);
    },
    'king.nova': (c) => {
      const f = fx();
      const p = W(c.hex);
      h.ctx.terrain?.pulse(2.2);
      h.ctx.screenFx.flash('#d8f2ff', 0.34, 0.7);
      f.shockwave(p, { color: K.frostHot, radius: 16, life: 0.9 });
      after(0.1, () => f.shockwave(p, { color: K.frostDeep, radius: 14, life: 0.9, opacity: 0.8 }));
      f.decal(p, { texture: 'sigil_frost', color: K.frost, size: 3, size1: 13, life: 1.6, fadeIn: 0.02, fadeOut: 1.2, ease: 4, spin: 0.25 });
      for (let i = 0; i < 90 * f.quality; i++) {
        const a = rnd(0, 6.283);
        const s = rnd(5, 13);
        f.particle(f.mote, p.x, rnd(0.3, 1.6), p.z, { vx: Math.cos(a) * s, vz: Math.sin(a) * s * 0.8, vy: rnd(0, 1.5), drag: 1.4, color: K.frostHot, size: rnd(0.2, 0.45), size1: 0.05, life: rnd(0.6, 1.3) });
      }
      f.light(p, { color: K.frost, intensity: 30, life: 1.4, distance: 14 });
    },

    // ------------------------------------------------------------- Crown Shards
    'shard.chill': (c) => {
      for (const t of c.targets) {
        const p = h.pos(t);
        fx().decal(p, { texture: 'sigil_frost', color: K.frost, size: 2.2, size1: 1.4, life: 0.9, fadeIn: 0.05, fadeOut: 0.5, spin: 1.5, opacity: 0.8 });
        fx().rise(p, { pool: 'mote', count: 6, radius: 0.5, color: K.frost, speed: 1.2, size: 0.26, life: 0.8 });
      }
    },
    'shard.winter': (c) => {
      const f = fx();
      const p = h.pos(c.target);
      f.pillar(p, { color: K.frost, height: 7, width: 2, life: 0.9, opacity: 0.85 });
      f.shockwave(p, { color: K.frostHot, radius: 3, life: 0.5 });
      f.light(p, { color: K.frost, intensity: 20, life: 0.9, distance: 6 });
    },
    'shard.champion': (c) => {
      const f = fx();
      const v = b.viewOf(c.unit);
      const p = h.pos(c.unit);
      if (v) {
        v.restSize = 1.14;
        v.setSize(1.14);
        v.setRim(0xffd257, 0.85);
      }
      f.pillar(p, { color: 0xffd257, height: 7, width: 1.8, life: 1.0, opacity: 0.85 });
      f.sprite(h.followSocket(c.unit, 'head'), { texture: 'crown', color: 0xffd257, size: 0.4, size1: 1.3, life: 1.6, fadeIn: 0.1, fadeOut: 0.5, offset: V3(0, 0.7, 0), grow: 0.4 });
      f.burst(h.chest(c.unit), { pool: 'mote', color: 0xffe08a, count: 24, speed: 3, up: 2, size: 0.3, life: 0.9, gravity: 0 });
      f.light(p, { color: 0xffd257, intensity: 16, life: 1.0, distance: 5 });
    },
    'shard.star': (c) => {
      const f = fx();
      const p = W(c.hex).setY(0.2);
      const sky = V3(p.x + 2.2, 8.5, p.z - 2.8);
      let t = 0;
      const at = V3();
      const fly = (o) => o.copy(sky).lerp(p, Math.min(1, t / c.lead));
      f.sprite(fly, { texture: 'star', color: 0xffe9b0, size: 1.1, size1: 1.8, life: c.lead, fadeIn: 0.04, fadeOut: 0.02, spin: 8 });
      f.emitter(c.lead, (dt) => {
        t += dt;
        fly(at);
        f.particle(f.add, at.x, at.y, at.z, { color: 0xffc65a, size: 0.7, size1: 0.06, life: 0.35, drag: 0 });
        f.particle(f.mote, at.x, at.y, at.z, { vx: rnd(-1, 1), vy: rnd(0, 1), color: 0xffffff, size: 0.3, size1: 0.04, life: 0.5 });
      });
      after(c.lead, () => {
        f.shockwave(p, { color: 0xffe08a, radius: 2.8, life: 0.4 });
        f.burst(p, { color: 0xffe9b0, count: 18, speed: 5, up: 2.6, size: 0.3, life: 0.45 });
        f.decal(p, { texture: 'sigil_sun', color: 0xffc65a, size: 1.2, size1: 2.8, life: 0.6, fadeIn: 0.02, fadeOut: 0.45, spin: 3 });
        f.light(p, { color: 0xffd27a, intensity: 14, life: 0.5, distance: 5 });
        h.ctx.rig.shake(0.07);
      });
    },
    'shard.storm': (c) => {
      const f = fx();
      let from = c.unit;
      for (const e of c.chain) {
        const a = from;
        f.beam((o) => b.chestOf(a, o), (o) => b.chestOf(e, o), { color: 0x8fd0ff, width: 0.1, life: 0.26, jag: 0.6, segments: 12, flicker: true });
        f.beam((o) => b.chestOf(a, o), (o) => b.chestOf(e, o), { color: 0xffffff, width: 0.035, life: 0.2, jag: 0.5, segments: 12 });
        f.burst(h.chest(e), { color: 0xbfe6ff, count: 7, speed: 3.5, size: 0.22, life: 0.25 });
        from = e;
      }
      if (c.chain[0]) f.light(h.pos(c.chain[0]), { color: 0x8fd0ff, intensity: 9, life: 0.25, distance: 4 });
    },
    'shard.phoenix': (c) => {
      const f = fx();
      const p = h.pos(c.unit);
      f.sprite(h.followSocket(c.unit, 'chest'), { texture: 'wings', color: 0xff9a2a, size: 1, size1: 5.2, life: 1.3, fadeIn: 0.05, fadeOut: 0.6, grow: 0.35, offset: V3(0, 0.5, 0) });
      f.sprite(h.followSocket(c.unit, 'chest'), { texture: 'wings', color: 0xffe08a, size: 0.7, size1: 3.8, life: 1.1, fadeIn: 0.05, fadeOut: 0.5, grow: 0.3, offset: V3(0, 0.45, 0) });
      f.pillar(p, { color: 0xff9a2a, height: 8, width: 2.6, life: 1.0, opacity: 0.9 });
      f.shockwave(p, { color: 0xffc65a, radius: 4, life: 0.55 });
      f.burst(h.chest(c.unit), { pool: 'flame', color: 0xff8a1e, count: 34, speed: 5.5, up: 3.5, size: 0.55, life: 0.8, gravity: -1 });
      f.light(p, { color: 0xff9a2a, intensity: 24, life: 1.2, distance: 8 });
      h.ctx.screenFx.flash('#ffb84a', 0.18, 0.5);
    },
    'shard.hunger': (c) => {
      const f = fx();
      const p = h.chest(c.from);
      f.converge(p, { color: 0xff5a7a, count: 12, radius: 1.2, life: 0.25 });
      for (const t of c.targets.slice(0, 9)) f.beam((o) => o.copy(p), (o) => b.chestOf(t, o), { color: 0xff4a6a, width: 0.05, life: 0.4, jag: 0.12 });
    },
  };
}

export const BOSS_STATUS = {
  bossrage: (h, u, v, f) => [
    f.decal(v.root.position, { texture: 'glow', color: 0xff3a1a, size: 3.6, life: 200, fadeIn: 0.3, fadeOut: 0.5, opacity: 0.65, follow: h.follow(u) }),
    aura(f, v, 'flame', 0xff4a1a, { rate: 1.1, size: 0.46, r: 0.45, top: 1.2 }),
  ],
  overheat: (h, u, v, f) => [
    f.decal(v.root.position, { texture: 'crack', color: K.magma, size: 7.2, life: 200, fadeIn: 0.4, fadeOut: 0.6, opacity: 0.8, follow: h.follow(u), order: 885 }),
    aura(f, v, 'flame', K.magma, { rate: 1.3, size: 0.5, r: 0.5, top: 1.2 }),
  ],
  crowned: (h, u, v, f) => [
    f.sprite(h.followSocket(u, 'chest'), { texture: 'hexshield', color: K.frost, size: 1, size1: 4, life: 60, fadeIn: 0.1, fadeOut: 0.3, opacity: 0.8, grow: 0.3, pulse: 6, order: 60950 }),
  ],
  crown0: (h, u, v, f) => [
    f.decal(v.root.position, { texture: 'sigil_frost', color: K.frost, size: 4.6, life: 200, fadeIn: 0.4, fadeOut: 0.5, opacity: 0.55, spin: 0.4, follow: h.follow(u) }),
    aura(f, v, 'mote', K.frost, { rate: 0.7, size: 0.32, r: 0.8, top: 1.8, vy: 0.8 }),
  ],
  crown1: (h, u, v, f) => [aura(f, v, 'flame', 0x58b8ff, { rate: 1.4, size: 0.55, r: 0.5, top: 1.6, vy: 2 })],
};
