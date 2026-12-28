import * as THREE from 'three';
import { distance } from '../hex/Hex.js';
import { K, span, aura } from './RosterVfx.js';

/**
 * The three Phase 2 Oathbonds. They follow the older two (VfxCues) in structure: gather,
 * a held breath, one overwhelming hit, and something that lingers on the board.
 */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = (a, b) => a + Math.random() * (b - a);
const SOUL = 0x7dffb0;
const VOID = 0xa45cff;

export function bondHandlers(h) {
  const b = h.b;
  const fx = () => h.vfx;
  const after = (t, fn) => b.cues.after(t, fn);
  const W = (hex) => b.worldOfHex(hex);
  const keep = (key, objs) => b.cues.live.set(key, objs);
  const drop = (key, fade = 0.3) => {
    const o = b.cues.live.get(key);
    b.cues.live.delete(key);
    if (o) for (const x of o) fx().end(x, fade);
  };

  return {
    // =============================================================== Hollow Requiem
    'requiem.gather': (c) => {
      const f = fx();
      const vv = b.viewOf(c.vexmora);
      if (!vv) return;
      const T = c.duration;
      const p = vv.root.position;
      const orb = (o) => vv.socketWorld('head', o).add(V3(0, 0.75, 0));
      h.ctx.terrain?.setDim(0.62);
      f.decal(p, { texture: 'sigil_void', color: VOID, size: 2, size1: 7, life: T + 1.6, fadeIn: 0.15, fadeOut: 0.7, spin: -1.4, grow: 0.5, ease: 3 });
      f.decal(p, { texture: 'sigil_grave', color: SOUL, size: 1.4, size1: 4.4, life: T + 1.4, fadeIn: 0.15, fadeOut: 0.6, spin: 1.8, grow: 0.5, ease: 3 });
      keep('requiem', [
        f.sprite(orb, { texture: 'glow', color: VOID, size: 0.4, size1: 3.4, life: 6, fadeIn: 0.1, fadeOut: 0.1, grow: T, pulse: 18 }),
        f.sprite(orb, { texture: 'sigil_void', color: SOUL, size: 0.3, size1: 2.2, life: 6, fadeIn: 0.1, fadeOut: 0.1, grow: T, spin: 5 }),
        f.sprite(orb, { texture: 'glow', color: 0xffffff, size: 0.1, size1: 1.0, life: 6, fadeIn: 0.1, fadeOut: 0.1, grow: T }),
      ]);
      for (const husk of c.husks) {
        const v = b.viewOf(husk);
        if (!v) continue;
        // the Husk is lifted by the chest and comes apart
        const from = v.root.position.clone();
        v.arcTo({ x: from.x, z: from.z }, { x: from.x, z: from.z }, T, 0, null, { y0: 0, y1: 0.9 });
        v.holdAir = true;
        f.decal(from, { texture: 'sigil_grave', color: SOUL, size: 1.0, size1: 2.2, life: T + 0.2, fadeIn: 0.05, fadeOut: 0.3, spin: 3 });
        f.beam((o) => v.socketWorld('chest', o), orb, { color: SOUL, width: 0.14, life: T, jag: 0.4, flicker: true });
        f.emitter(T, () => {
          const a = v.socketWorld('chest', V3());
          const z = orb(V3());
          for (let i = 0; i < 2; i++) f.particle(i ? f.mote : f.skull, a.x + rnd(-0.3, 0.3), a.y + rnd(-0.4, 0.4), a.z, { vx: (z.x - a.x) * 2.1 + rnd(-1, 1), vy: (z.y - a.y) * 2.1 + rnd(-0.5, 1), vz: (z.z - a.z) * 2.1, drag: 0.1, color: i ? SOUL : 0xd8ffe8, size: i ? 0.3 : 0.46, size1: 0.14, life: 0.48, fadeIn: 0.05 });
        });
      }
      f.light(p, { color: VOID, intensity: 20, life: T + 0.6, distance: 8 });
    },
    'requiem.implode': (c) => {
      const f = fx();
      const vv = b.viewOf(c.vexmora);
      drop('requiem', c.lead);
      if (!vv) return;
      const at = vv.socketWorld('head', V3()).add(V3(0, 0.75, 0));
      f.converge(at, { color: SOUL, count: 46, radius: 4.2, life: c.lead, size: 0.42 });
      f.converge(at, { color: VOID, count: 30, radius: 3.4, life: c.lead, size: 0.5, pool: 'add' });
      f.sprite(at, { texture: 'shock', color: VOID, size: 7, size1: 0.3, life: c.lead, fadeIn: 0.05, fadeOut: 0.05 });
      f.sprite(at, { texture: 'star', color: 0xffffff, size: 0.2, size1: 2.6, life: c.lead + 0.05, fadeIn: c.lead * 0.8, fadeOut: 0.05, spin: 9 });
    },
    'requiem.wave': (c) => {
      const f = fx();
      const o = W(c.hex);
      const hot = c.amplified ? 0xffd0ff : SOUL;
      h.ctx.terrain?.setDim(0);
      h.ctx.terrain?.pulse(1.4);
      h.ctx.screenFx.flash(c.amplified ? '#d9a6ff' : '#a6ffd0', 0.32, 0.5);
      h.ctx.rig.punch(0, -0.25);
      const D = 13 * c.ring;
      f.shockwave(o, { color: hot, radius: 13 * 1.62, life: D * 1.15, opacity: 1 });
      after(0.07, () => f.shockwave(o, { color: VOID, radius: 12 * 1.62, life: D * 1.2, opacity: 0.8 }));
      f.pillar(o, { color: SOUL, height: 9, width: 2.6, life: 0.7, opacity: 0.9 });
      f.pillar(o, { color: VOID, height: 7, width: 4.2, life: 0.6, opacity: 0.6 });
      f.decal(o, { texture: 'crack', color: VOID, size: 4.6, life: 2.2, fadeIn: 0.02, fadeOut: 1.4, order: 885 });
      f.light(o, { color: VOID, intensity: 26, life: 1.0, distance: 12 });
      // every hex lights up as the ring passes, and the dead ride the front
      const hexes = b.ctx.layout.all();
      for (let d = 1; d <= 11; d++) {
        const ring = hexes.filter((x) => distance(x, c.hex) === d).map(W);
        if (!ring.length) continue;
        after(d * c.ring, () => {
          f.hexFlash(ring, { color: d % 2 ? VOID : SOUL, life: 0.55, opacity: 0.5, fadeIn: 0 });
          for (const w of ring) if (Math.random() < 0.55) {
            const l = Math.hypot(w.x - o.x, w.z - o.z) || 1;
            f.particle(f.skull, w.x, rnd(0.4, 1.0), w.z, { vx: ((w.x - o.x) / l) * 6, vz: ((w.z - o.z) / l) * 6, vy: 0.7, color: hot, size: 0.6, size1: 0.25, life: 0.55, drag: 1.2 });
          }
        });
      }
    },
    'requiem.tithe': (c) => {
      const f = fx();
      for (const a of c.allies) {
        f.beam((o) => b.chestOf(c.vexmora, o), (o) => b.chestOf(a, o), { color: SOUL, width: 0.07, life: 0.4, jag: 0.15 });
        f.rise(h.pos(a), { pool: 'mote', count: 8, radius: 0.45, color: SOUL, speed: 1.8, size: 0.28, life: 0.8 });
      }
    },

    // =============================================================== Sunroot Sanctuary
    'sanctuary.channel': (c) => {
      const f = fx();
      const T = c.duration;
      h.ctx.terrain?.setDim(0.4);
      f.beam((o) => b.chestOf(c.isolde, o), (o) => b.chestOf(c.oldbark, o), { color: K.holy, width: 0.3, life: T + 0.2, jag: 0.1, flicker: true });
      f.beam((o) => b.chestOf(c.isolde, o), (o) => b.chestOf(c.oldbark, o), { color: 0xffffff, width: 0.08, life: T + 0.2 });
      for (const [u, tex, col] of [[c.isolde, 'sigil_holy', K.holy], [c.oldbark, 'sigil_nature', K.moss]]) {
        f.decal(h.pos(u), { texture: tex, color: col, size: 1.2, size1: 3, life: T + 0.3, fadeIn: 0.1, fadeOut: 0.3, spin: 1.4 });
        f.converge(h.chest(u), { color: col, count: 18, radius: 1.8, life: T, size: 0.34 });
      }
      f.light(h.pos(c.oldbark), { color: K.holy, intensity: 16, life: T + 0.3, distance: 6 });
    },
    'sanctuary.grow': (c) => {
      const f = fx();
      const p = W(c.hex);
      const D = c.duration;
      const size = span(c.radius);
      h.ctx.terrain?.setDim(0);
      h.ctx.terrain?.pulse(0.7);
      h.ctx.screenFx.flash('#fff0b8', 0.12, 0.4);
      f.shockwave(p, { color: K.holyHot, radius: size * 0.6, life: 0.6 });
      f.pillar(p, { color: K.holyHot, height: 9, width: 3, life: 0.9, opacity: 0.9 });
      // the tree: it stands behind the fighters and sways in its own light
      const tall = 6.2;
      const order = 1000 + Math.round((p.z - 0.4 + 30) * 20) - 1;
      f.sprite(p, { texture: 'tree', color: 0xffe9a0, size: 1.2, size1: tall, life: D, fadeIn: 0.15, fadeOut: 0.9, grow: 0.55, opacity: 0.9, offset: V3(0, tall * 0.33, -tall * 0.33), pulse: 1.6, order });
      f.sprite(p, { texture: 'tree', color: 0x9dff7a, size: 1.2, size1: tall * 1.05, life: D, fadeIn: 0.3, fadeOut: 0.9, grow: 0.65, opacity: 0.45, offset: V3(0.06, tall * 0.33, -tall * 0.33), pulse: 2.3, order });
      f.decal(p, { texture: 'sigil_nature', color: K.moss, size: 1.4, size1: size, life: D, fadeIn: 0.1, fadeOut: 0.7, spin: 0.25, grow: 0.5, ease: 3, opacity: 0.7, order: 884 });
      f.decal(p, { texture: 'sigil_holy', color: K.holy, size: 1.0, size1: size * 0.62, life: D, fadeIn: 0.1, fadeOut: 0.7, spin: -0.35, grow: 0.5, ease: 3, opacity: 0.6, order: 884 });
      f.decal(p, { texture: 'glow', color: 0xe8ff9a, size: size * 1.1, life: D, fadeIn: 0.4, fadeOut: 0.8, opacity: 0.32, order: 883 });
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * 6.283;
        const at = V3(p.x + Math.cos(a) * size * 0.46, 0, p.z + Math.sin(a) * size * 0.46);
        const sz = rnd(0.7, 1.05);
        after(0.15 + i * 0.02, () => {
          f.sprite(at, { texture: 'root', color: 0xfff0c0, additive: false, size: 0.15, size1: sz, life: D - 0.4, fadeIn: 0.05, fadeOut: 0.4, grow: 0.2, offset: V3(0, sz * 0.42, 0), rot: rnd(-0.3, 0.3), order: 1000 + Math.round((at.z + 30) * 20) });
          f.debris(at, { count: 4, color: K.bark, speed: 2, up: 3, size: 0.2 });
        });
      }
      f.emitter(D - 0.5, () => {
        const a = rnd(0, 6.283);
        const r = Math.sqrt(Math.random()) * size * 0.46;
        if (Math.random() < 0.45) f.particle(f.leaf, p.x + Math.cos(a) * r, rnd(2.4, 4.2), p.z + Math.sin(a) * r - 0.6, { vx: rnd(-0.5, 0.5), vy: -0.9, color: Math.random() < 0.5 ? 0xffe27a : 0xa8f06a, size: 0.28, size1: 0.2, life: 2.2, spin: 4, drag: 0.4, fadeIn: 0.2 });
        if (Math.random() < 0.55) f.particle(f.mote, p.x + Math.cos(a) * r, 0.05, p.z + Math.sin(a) * r, { vy: rnd(0.8, 1.8), color: K.holy, size: 0.28, size1: 0.05, life: 1.2, drag: 0.3, fadeIn: 0.1 });
      });
      f.light(p, { color: K.holy, intensity: 22, life: 1.4, distance: 9 });
    },
    'sanctuary.pulse': (c) => {
      const f = fx();
      const p = W(c.hex);
      f.shockwave(p, { color: 0xdfff9a, radius: span(c.radius) * 0.52, life: 0.5, opacity: 0.35 });
      f.light(p, { color: K.holy, intensity: 7, life: 0.5, distance: 7 });
    },

    // =============================================================== Anvil of the Deep
    'anvil.leap': (c) => {
      const v = b.viewOf(c.unit);
      const f = fx();
      f.dust(h.pos(c.unit), { count: 14 });
      f.shockwave(h.pos(c.unit), { color: K.gold, radius: 1.8, life: 0.3 });
      h.ctx.terrain?.setDim(0.5);
      if (v) {
        let t = 0;
        f.emitter(0.34, (dt) => {
          t += dt;
          if (t > 0.04) {
            t = 0;
            v.afterimage(K.gold, 0.25, 0.5);
          }
        });
      }
    },
    'anvil.strike': (c) => {
      const f = fx();
      const v = b.viewOf(c.thrain);
      const last = c.index === 2;
      h.ctx.terrain?.setDim(last ? 0.25 : 0.55);
      if (v) v.play('attack', { syncEvent: 'hit', syncTime: c.lead });
      const face = b.viewOf(c.golem);
      if (v && face) {
        v.face(face.root.position.x - v.root.position.x, face.root.position.z - v.root.position.z);
        v.strike(c.lead, { reach: 0.2 });
      }
      const at = h.chest(c.golem).add(V3(0, 0.35, 0));
      const s = 2.2 + c.index * 0.7;
      f.sprite(at.clone(), { texture: 'warhammer', color: K.gold, size: s * 1.3, size1: s, life: c.lead + 0.1, fadeIn: c.lead * 0.6, fadeOut: 0.1, offset: V3(0, 1.3, 0), order: 60800, opacity: 0.8 });
      after(c.lead, () => {
        const p = h.pos(c.golem);
        const k = 1 + c.index * 0.4;
        f.flare(at, { color: 0xfff2c8, size: 3.0 * k, life: 0.25, rotate: 1 });
        f.shockwave(p, { color: K.gold, radius: 2.6 * k, life: 0.4 });
        f.decal(p, { texture: 'sigil_forge', color: 0xffa23a, size: 1.6 * k, size1: 2.6 * k, life: 1.1, fadeIn: 0.02, fadeOut: 0.8, spin: 2 * (c.index % 2 ? -1 : 1), ease: 4 });
        for (let i = 0; i < 40 * k * f.quality; i++) {
          const a = rnd(0, 6.283);
          const sp = rnd(2, 7) * (0.8 + 0.2 * k);
          f.particle(f.sparks, at.x, at.y, at.z, { vx: Math.cos(a) * sp, vz: Math.sin(a) * sp * 0.6, vy: rnd(2, 7), gravity: 13, drag: 0.5, color: i % 3 ? 0xffb84a : 0xfff0c0, size: rnd(0.16, 0.34), size1: 0.04, life: rnd(0.4, 0.9), floor: true });
        }
        f.light(p, { color: 0xffa040, intensity: 20 + 4 * c.index, life: 0.4, distance: 7 });
        h.ctx.screenFx.flash('#ffd890', 0.08 + 0.05 * c.index, 0.2);
        h.ctx.rig.punch(0, -0.12 - 0.06 * c.index);
        if (face) face.setSize(1 + 0.08 * (c.index + 1));
      });
    },
    'anvil.titan': (c) => {
      const f = fx();
      const v = b.viewOf(c.golem);
      const p = h.pos(c.golem);
      h.ctx.terrain?.setDim(0);
      h.ctx.terrain?.pulse(1);
      if (v) v.setSize(1.5);
      f.pillar(p, { color: K.magma, height: 9, width: 3.6, life: 1.0, opacity: 0.9 });
      f.shockwave(p, { color: K.magmaHot, radius: 6, life: 0.6 });
      f.decal(p, { texture: 'crack', color: K.magma, size: 6, life: 3, fadeIn: 0.02, fadeOut: 2, order: 885 });
      f.burst(h.chest(c.golem), { pool: 'flame', color: K.magma, count: 44, speed: 7, up: 4.5, size: 0.65, life: 0.9, gravity: 2 });
      f.debris(p, { count: 24, color: K.rock, speed: 6, up: 7.5, size: 0.4 });
      f.light(p, { color: K.magma, intensity: 28, life: 1.4, distance: 10 });
      h.ctx.rig.shake(0.35);
      h.ctx.screenFx.flash('#ff9a40', 0.26, 0.5);
      if (c.dagna && c.dagna.alive) {
        for (const t of [c.golem, c.thrain]) f.beam((o) => b.chestOf(c.dagna, o), (o) => b.chestOf(t, o), { color: K.gold, width: 0.12, life: 0.6, jag: 0.25, flicker: true });
      }
    },
    'titan.punch': (c) => {
      const f = fx();
      const p = h.pos(c.target);
      f.shockwave(p, { color: K.magma, radius: 2.6, life: 0.35 });
      f.burst(h.chest(c.target), { pool: 'flame', color: K.magma, count: 16, speed: 5, up: 2.4, size: 0.5, life: 0.5, gravity: 1 });
      f.debris(p, { count: 6, color: K.rock, speed: 3.5, up: 4, size: 0.26 });
      f.light(p, { color: K.magma, intensity: 14, life: 0.35, distance: 5 });
      h.ctx.rig.shake(0.1);
    },
  };
}

export const BOND_STATUS = {
  titan: (h, u, v, f) => {
    v.setRim(0xff9a30, 0.95);
    return [
      f.decal(v.root.position, { texture: 'glow', color: K.magma, size: 4.4, life: 60, fadeIn: 0.3, fadeOut: 0.6, opacity: 0.7, follow: h.follow(u), order: 886 }),
      f.decal(v.root.position, { texture: 'sigil_forge', color: 0xffa23a, size: 3.4, life: 60, fadeIn: 0.3, fadeOut: 0.6, opacity: 0.55, spin: 0.7, follow: h.follow(u) }),
      aura(f, v, 'flame', K.magma, { rate: 1.6, size: 0.55, r: 0.5, top: 1.3, vy: 2.2 }),
    ];
  },
};
/** Undo view changes a status made when it ends. */
export const BOND_STATUS_END = {
  titan: (h, u, v) => {
    v.setRim(0xffffff, 0);
    v.setSize(v.restSize || 1);
  },
};
