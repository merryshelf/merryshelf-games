import * as THREE from 'three';

/**
 * Presentation table: maps simulation `cue` events to visuals. Combo animations
 * come from the manifest's comboCues (view.playCue), so swapping sprites for
 * Blender renders keeps the timing: each cue says how far ahead (lead) its key
 * frame must land.
 */
export class VfxCues {
  constructor(battle) {
    this.b = battle;
    this.timers = [];
    this.live = new Map(); // persistent effects keyed by name (beams, auras)
    this.handlers = this._handlers();
  }

  get vfx() {
    return this.b.ctx.vfx;
  }

  after(delay, fn) {
    this.timers.push({ t: delay, fn });
  }

  update(dt) {
    if (!this.timers.length) return;
    const due = [];
    this.timers = this.timers.filter((tm) => {
      tm.t -= dt;
      if (tm.t <= 0) {
        due.push(tm.fn);
        return false;
      }
      return true;
    });
    for (const fn of due) fn();
  }

  clear() {
    this.timers = [];
    this.live.clear();
  }

  handle(cue) {
    // 1) combo animation declared in the manifest (reserved comboCues fields)
    if (cue.unit) {
      const v = this.b.viewOf(cue.unit);
      if (v) v.playCue(cue.name, cue.lead || 0);
    }
    // 2) effect handler
    const h = this.handlers[cue.name];
    if (h) h(cue);
  }

  /** Called by a view when a manifest vfxFrames entry is reached. */
  vfxFrame(name, delay, view) {
    this.after(delay, () => {
      if (name === 'dust_burst') {
        this.vfx.dust(view.root.position, { count: 16, size: 1.0 });
        this.b.ctx.rig.shake(0.12);
      } else if (name === 'camera_kick') this.b.ctx.rig.punch(0, -0.2);
      else this.vfx.burst(view.socketWorld('chest'), { count: 12 });
    });
  }

  _pos(unit) {
    const v = this.b.viewOf(unit);
    return v ? v.root.position.clone() : this.b.worldOfHex(unit.hex);
  }

  _handlers() {
    const b = this.b;
    const ctx = b.ctx;
    const vfx = () => ctx.vfx;
    const chest = (u) => b.chestOf(u, new THREE.Vector3());
    const hexW = (hex) => b.worldOfHex(hex);

    return {
      // ---------------------------------------------------------- engine-level cues
      'time:hitstop': (c) => ctx.clock.hitstopFor(c.duration),
      'time:slow': (c) => {
        ctx.clock.slowMo(c.factor, c.duration);
        ctx.screenFx.slowMo(c.duration / c.factor / Math.max(1, ctx.clock.speed));
      },
      'camera:shake': (c) => ctx.rig.shake(c.strength || 0.15),
      'camera:kick': (c) => ctx.rig.punch(0, -(c.strength || 0.2)),

      // ---------------------------------------------------------- hero skills
      hearthquake: (c) => {
        const p = this._pos(c.unit);
        vfx().ring(p, { color: 0xffa24a, from: 0.4, to: 3.4, life: 0.5 });
        vfx().hexFlash(b.hexWorlds(c.hex, 1), { color: 0xff8a3a, life: 0.5, opacity: 0.6 });
        vfx().dust(p, { count: 16, size: 1 });
        vfx().burst(p.clone().setY(0.3), { color: 0xffc070, count: 22, speed: 5, up: 2.5, size: 0.3 });
        ctx.rig.shake(0.18);
      },
      thornvolley: (c) => {
        const v = b.viewOf(c.unit);
        if (v) vfx().flare(v.socketWorld('projectile'), { color: 0x9dff9a, size: 1.6, life: 0.25 });
      },
      'huntersMark.shot': (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        vfx().flare(v.socketWorld('projectile'), { color: 0xffd36b, size: 2, life: 0.3 });
        vfx().beam((o) => v.socketWorld('projectile', o), (o) => b.chestOf(c.target, o), { color: 0xffb84a, width: 0.03, life: 0.25, opacity: 0.6 });
      },
      bloodrage: (c) => {
        const p = this._pos(c.unit);
        vfx().ring(p, { color: 0xff4040, from: 0.5, to: 2.4, life: 0.45 });
        vfx().burst(chest(c.unit), { color: 0xff5a4a, count: 26, speed: 4, up: 2, size: 0.35 });
        ctx.rig.shake(0.1);
      },
      cleave: (c) => {
        for (const s of c.splash) vfx().burst(chest(s), { color: 0xff7a5a, count: 6, speed: 2.5, size: 0.22, life: 0.25 });
      },
      graspingRoots: (c) => {
        const p = this._pos(c.unit);
        vfx().ring(p, { color: 0x6fe07a, from: 0.5, to: 5.4, life: 0.6, ease: 3 });
        vfx().hexFlash(b.hexWorlds(c.hex, c.radius), { color: 0x4fbf6a, life: 0.8, opacity: 0.45 });
        for (const t of c.targets) {
          const q = this._pos(t);
          for (let i = 0; i < 6; i++) vfx().particle(vfx().add, q.x + (Math.random() - 0.5) * 0.8, 0.1, q.z + (Math.random() - 0.5) * 0.5, { vy: 2 + Math.random() * 2, color: 0x7dff6a, size: 0.3, life: 0.6, drag: 3 });
        }
      },
      wardRune: (c) => {
        const v = b.viewOf(c.unit);
        for (const t of c.targets) {
          const q = this._pos(t);
          vfx().ring(q, { color: 0xffa04a, from: 1.8, to: 1.4, life: 0.8, texture: 'rune', ease: 1, spin: 2 });
          if (v) vfx().beam((o) => v.socketWorld('projectile', o), (o) => b.chestOf(t, o), { color: 0xffa04a, width: 0.08, life: 0.35, jag: 0.25 });
        }
      },
      'wardRune.burst': (c) => {
        const p = this._pos(c.unit);
        vfx().ring(p, { color: 0xff9a3a, from: 0.4, to: 2.6, life: 0.4 });
        vfx().burst(chest(c.unit), { color: 0xffb060, count: 18, speed: 4, size: 0.3 });
      },
      'rune.shield': (c) => {
        const p = this._pos(c.unit);
        vfx().ring(p, { color: 0xff8a2a, from: 2.2, to: 1.5, life: 0.9, texture: 'rune', ease: 1, spin: 3 });
        vfx().flare(chest(c.unit), { color: 0xffb060, size: 2.2, life: 0.35 });
      },
      'rune.burst': (c) => {
        const p = this._pos(c.unit);
        vfx().ring(p, { color: 0xff7a2a, from: 0.4, to: 3, life: 0.45 });
        vfx().burst(chest(c.unit), { color: 0xffa040, count: 20, speed: 4.5, size: 0.3 });
      },
      'siphon.start': (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        const beam = vfx().beam((o) => v.socketWorld('projectile', o), (o) => b.chestOf(c.target, o), { color: 0xb06cff, width: 0.14, life: c.duration + 0.1, jag: 0.18, flicker: true });
        this.live.set(`siphon:${c.unit.id}`, beam);
        const tick = () => {
          if (!this.live.has(`siphon:${c.unit.id}`)) return;
          const from = chest(c.target);
          const to = v.socketWorld('projectile');
          for (let i = 0; i < 3; i++) {
            const k = Math.random();
            vfx().particle(vfx().add, from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k, from.z + (to.z - from.z) * k, {
              vx: (to.x - from.x) * 1.2, vy: (to.y - from.y) * 1.2, vz: (to.z - from.z) * 1.2, color: 0xd59cff, size: 0.25, life: 0.3, drag: 0,
            });
          }
          this.after(0.06, tick);
        };
        tick();
      },
      'siphon.end': (c) => {
        const beam = this.live.get(`siphon:${c.unit.id}`);
        this.live.delete(`siphon:${c.unit.id}`);
        if (beam) {
          const eff = vfx().effects.find((e) => e.obj === beam);
          if (eff) eff.life = Math.min(eff.life, eff.age + 0.12);
        }
      },
      arcaneBarrage: (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        vfx().ring(v.root.position, { color: 0x9f8bff, from: 1.2, to: 2.2, life: 0.8, texture: 'rune', ease: 1, spin: 2 });
        vfx().flare(v.socketWorld('projectile'), { color: 0xb59cff, size: 2.2, life: 0.4 });
      },
      'husk.rise': (c) => {
        const p = this._pos(c.unit);
        vfx().dust(p, { count: 14, color: 0x4a3a5a, size: 1 });
        vfx().burst(p.clone().setY(0.4), { color: 0x9fe07a, count: 14, speed: 2, up: 3, size: 0.25, gravity: 1 });
      },

      // ---------------------------------------------------------- Oathbond: Skyfall Barrage
      'skyfall.gather': (c) => {
        const lv = b.viewOf(c.lysa);
        const bv = b.viewOf(c.brannoc);
        if (lv && bv) {
          const from = lv.root.position;
          const to = bv.root.position;
          lv.arcTo({ x: from.x, z: from.z }, { x: to.x + 0.25 * bv.facing, z: to.z + 0.05 }, c.duration, 0.9, null, { y0: 0, y1: 0.55 });
          lv.holdAir = true;
          lv.face(hexW(c.target).x - to.x, hexW(c.target).z - to.z);
        }
        const tele = vfx().hexFlash(b.hexWorlds(c.target, 1), { color: 0xff9a3a, life: 2.3, opacity: 0.35, fadeIn: 0.6 });
        this.live.set('skyfall:telegraph', tele);
      },
      'skyfall.launch': (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        const from = v.root.position.clone();
        const to = hexW(c.toHex);
        v.holdAir = true;
        v.arcTo({ x: from.x, z: from.z }, { x: to.x, z: to.z + 0.4 }, c.duration, 1.6, null, { y0: from.y, y1: c.apex });
        v.face(to.x - from.x, to.z - from.z);
        vfx().dust(from.clone().setY(0), { count: 18, size: 1.1 });
        const trail = () => {
          if (!v.tween) return;
          const p = v.root.position;
          vfx().particle(vfx().add, p.x, p.y + 0.6, p.z, { color: 0x8dff8a, size: 0.55, size1: 0.05, life: 0.4, drag: 0 });
          this.after(0.03, trail);
        };
        trail();
      },
      'skyfall.apex': (c) => {
        const v = b.viewOf(c.unit);
        const center = hexW(c.hex);
        vfx().hexFlash(b.hexWorlds(c.hex, c.radius), { color: 0xffc24a, life: 1.5, opacity: 0.75, fadeIn: 0.05 });
        vfx().ring(center, { color: 0xffd27a, from: 4.5, to: 3.6, life: 1.4, texture: 'rune', ease: 1, spin: 1.5 });
        if (v) vfx().flare(v.socketWorld('chest'), { color: 0xd8ffb0, size: 3.2, life: 0.5 });
        ctx.screenFx.flash('#fff3c4', 0.18, 0.3);
      },
      'skyfall.wave': (c) => {
        const v = b.viewOf(c.unit);
        const center = hexW(c.hex);
        const origin = v ? v.socketWorld('chest', new THREE.Vector3()) : center.clone().setY(4);
        const n = 14 + c.wave * 4;
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.sqrt(Math.random()) * 1.9;
          const target = new THREE.Vector3(center.x + Math.cos(a) * r * 1.1, 0.1, center.z + Math.sin(a) * r);
          const src = origin.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.4, 0));
          const flight = c.lead * (0.75 + Math.random() * 0.5);
          vfx().projectile(`sky${c.wave}-${i}-${Math.random()}`, 'thorn', (o) => o.copy(src), (o) => o.copy(target), flight, {
            arc: 0.05,
            onArrive: (pos) => vfx().burst(pos, { color: 0xb6ff9a, count: 3, speed: 2, up: 1.2, size: 0.2, life: 0.25 }),
          });
        }
        this.after(c.lead, () => {
          vfx().ring(center, { color: 0xc8ff9a, from: 0.6, to: 3.6 + c.wave * 0.4, life: 0.4 });
          vfx().dust(center, { count: 10 + c.wave * 4, color: 0xc8b89a, size: 0.9 });
          vfx().hexFlash(b.hexWorlds(c.hex, c.radius), { color: 0xffffff, life: 0.25, opacity: 0.5 });
          if (c.wave === 2) ctx.screenFx.flash('#d8ffc0', 0.15, 0.25);
        });
      },
      'skyfall.land': (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        const from = v.root.position.clone();
        const to = hexW(c.hex);
        v.arcTo({ x: from.x, z: from.z }, { x: to.x, z: to.z }, c.duration, 0.4, () => {
          v.holdAir = false;
          vfx().dust(to, { count: 16, size: 1 });
          vfx().ring(to, { color: 0x9dff9a, from: 0.3, to: 2.4, life: 0.35 });
          v.play('idle');
        }, { y0: from.y, y1: 0 });
      },

      // ---------------------------------------------------------- Oathbond: Starfall Sigil
      'starfall.arm': (c) => {
        const kv = b.viewOf(c.kael);
        const mv = b.viewOf(c.maelis);
        if (kv) vfx().beam((o) => kv.socketWorld('projectile', o), (o) => b.chestOf(c.host, o), { color: 0xffd36b, width: 0.06, life: 0.45, jag: 0.1 });
        if (mv) {
          vfx().ring(mv.root.position, { color: 0x9f8bff, from: 0.3, to: 1.8, life: 0.5 });
          vfx().flare(mv.socketWorld('chest'), { color: 0xa78bff, size: 1.8, life: 0.35 });
        }
        vfx().flare(chest(c.host), { color: 0xffe08a, size: 2.6, life: 0.4 });
      },
      'starfall.levitate': (c) => {
        const v = b.viewOf(c.unit);
        if (!v) return;
        const ring = vfx().ring(v.root.position, { color: 0x8f7bff, from: 2.8, to: 3.2, life: c.duration, texture: 'rune', ease: 1, spin: 2.5, opacity: 0.9 });
        this.live.set(`levitate:${c.unit.id}`, ring);
        const start = v.elevation;
        let t = 0;
        const rise = () => {
          t += 0.03;
          const k = Math.min(1, t / c.duration);
          v.elevation = start + Math.sin(Math.PI * Math.min(1, k * 1.15)) * 0.7;
          if (k < 1) this.after(0.03, rise);
          else v.elevation = 0;
        };
        rise();
      },
      'starfall.flare': (c) => {
        vfx().flare(chest(c.host), { color: 0xc3b2ff, size: 3.4, life: 0.5, rotate: 1.2 });
        ctx.screenFx.flash('#b9a6ff', 0.15, 0.35);
      },
      'starfall.star': (c) => {
        const target = () => chest(c.host);
        const t0 = target();
        const sky = new THREE.Vector3(t0.x + 2.6, t0.y + 9, t0.z - 3);
        vfx().projectile(`star-${c.index}-${Math.random()}`, 'arcane', (o) => o.copy(sky), (o) => b.chestOf(c.host, o), c.lead, {
          arc: 0,
          onArrive: () => {},
        });
        // a big leading flare on top of the orb
        const flare = vfx().flare(sky, { color: 0xe4dcff, size: 1.6, life: c.lead, texture: 'star', grow: 1.6 });
        let t = 0;
        const follow = () => {
          t += 0.016;
          const k = Math.min(1, t / c.lead);
          const tp = chest(c.host);
          flare.position.lerpVectors(sky, tp, k);
          vfx().particle(vfx().add, flare.position.x, flare.position.y, flare.position.z, { color: 0x9f8bff, size: 0.8, size1: 0.1, life: 0.35, drag: 0 });
          if (Math.random() < 0.5) vfx().particle(vfx().mote, flare.position.x + (Math.random() - 0.5) * 0.5, flare.position.y, flare.position.z, { vy: 0.5, color: 0xffffff, size: 0.35, size1: 0.05, life: 0.6, drag: 0.5 });
          if (k < 1) this.after(0.016, follow);
        };
        follow();
      },
      'starfall.impact': (c) => {
        const p = chest(c.host);
        vfx().flare(p, { color: 0xffffff, size: 2.8, life: 0.25 });
        vfx().burst(p, { color: 0xc3b2ff, count: 26, speed: 5, up: 2.5, size: 0.32 });
        vfx().ring(hexW(c.hex), { color: 0xa78bff, from: 0.4, to: 2.8, life: 0.35 });
        for (const ch of c.chained) {
          vfx().beam((o) => b.chestOf(c.host, o), (o) => b.chestOf(ch, o), { color: 0xcdbaff, width: 0.09, life: 0.28, jag: 0.45, segments: 12, flicker: true });
          vfx().burst(chest(ch), { color: 0xcdbaff, count: 8, speed: 3, size: 0.22, life: 0.3 });
        }
      },
      'starfall.jump': (c) => {
        const from = hexW(c.from).setY(0.8);
        vfx().beam((o) => o.copy(from), (o) => b.chestOf(c.host, o), { color: 0xffe08a, width: 0.1, life: 0.3, jag: 0.3 });
        vfx().flare(chest(c.host), { color: 0xffe08a, size: 2.2, life: 0.3 });
      },
      'starfall.collapse': (c) => {
        const p = chest(c.host);
        for (let i = 0; i < 40; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = 2 + Math.random() * 1.5;
          const sx = p.x + Math.cos(a) * r;
          const sz = p.z + Math.sin(a) * r * 0.7;
          const sy = p.y + (Math.random() - 0.3) * 1.5;
          vfx().particle(vfx().add, sx, sy, sz, { vx: (p.x - sx) / c.lead, vy: (p.y - sy) / c.lead, vz: (p.z - sz) / c.lead, drag: 0, color: 0xb59cff, size: 0.35, size1: 0.1, life: c.lead });
        }
        this.after(c.lead, () => {
          const q = chest(c.host);
          vfx().flare(q, { color: 0xffffff, size: 5, life: 0.45, grow: 1.5 });
          vfx().ring(q.clone().setY(0.05), { color: 0xd7c9ff, from: 0.5, to: 6, life: 0.6 });
          vfx().burst(q, { color: 0xe4dcff, count: 40, speed: 7, up: 3, size: 0.4 });
          ctx.screenFx.flash('#ffffff', 0.35, 0.4);
        });
      },
      // per-hero signature visuals (charge, release, impact, linger) override the basics above
      ...(b.hero ? b.hero.handlers() : {}),
    };
  }
}
