import * as THREE from 'three';
import { heroDef } from '../data/heroes.js';
import { COVER, GLOW_OUT, glowBlend } from './GlowBlend.js';

/**
 * What a weapon looks like in motion, in board space: trails that sweep along the real line of
 * attack, thrusts, muzzle bursts, and impacts that fly on in the direction of the blow.
 *
 * WEAPONS is the whole table. `swing` picks the trail; angles are degrees in the swing's own plane,
 * 0 = straight at the enemy, 90 = up, so 140 -> -30 is an overhead chop. `power` scales the impact.
 */
export const WEAPONS = {
  axe: { swing: 'arc', color: 0xffa050, hot: 0xfff2d8, r: 1.15, w: 0.62, power: 1, cut: true },
  sword: { swing: 'arc', color: 0xffcf6a, hot: 0xffffff, r: 1.3, w: 0.6, power: 1, cut: true },
  greatsword: { swing: 'arc', color: 0x9a4dff, hot: 0xf0dcff, r: 1.55, w: 0.85, power: 1.35, cut: true, heavy: true },
  greataxe: { swing: 'arc', color: 0xff4a2a, hot: 0xffe0c8, r: 1.5, w: 0.92, power: 1.35, cut: true, heavy: true },
  anvil: { swing: 'arc', color: 0x3fb4ff, hot: 0xf2fbff, r: 1.4, w: 0.95, power: 1.5, heavy: true },
  kingsword: { swing: 'arc', color: 0x58b8ff, hot: 0xf4fcff, r: 1.9, w: 1.05, power: 1.6, cut: true, heavy: true, from: 160, to: -45 },
  branch: { swing: 'arc', color: 0x74d85a, hot: 0xf2ffd8, r: 1.45, w: 0.9, power: 1.25, heavy: true },
  daggers: { swing: 'cross', color: 0x7fe8ff, hot: 0xffffff, r: 1.05, w: 0.42, power: 0.85, cut: true },
  claws: { swing: 'claws', color: 0x9fe07a, hot: 0xf4ffe0, r: 1.0, w: 0.15, power: 0.75 },
  pike: { swing: 'thrust', color: 0x7fb8ff, hot: 0xffffff, r: 1.55, w: 0.2, power: 1, cut: true },
  fists: { swing: 'punch', color: 0xff6a1a, hot: 0xfff0c0, r: 1.3, w: 0.5, power: 1.4, heavy: true },
  hammer: { swing: 'throw', color: 0xff9a3a, hot: 0xfff0d0, r: 1.05, w: 0.55, power: 1.1 },
  scythe: { swing: 'throw', color: 0x5fe0a0, hot: 0xeafff4, r: 1.35, w: 0.6, power: 0.95 },
  staff: { swing: 'throw', color: 0x9f8bff, hot: 0xffffff, r: 1.25, w: 0.42, power: 0.95 },
  orb: { swing: 'cast', color: 0xb06cff, hot: 0xf6e4ff, power: 0.95 },
  wyrm: { swing: 'cast', color: 0xa8f050, hot: 0xfaffd8, power: 1.05 },
  bow: { swing: 'loose', color: 0xa8ff9a, hot: 0xffffff, power: 0.8 },
  longbow: { swing: 'loose', color: 0xffd36b, hot: 0xffffff, power: 0.9 },
};

const RAD = Math.PI / 180;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = (a, b) => a + Math.random() * (b - a);

export const styleOf = (unit) => WEAPONS[unit.heroId === 'husk' ? 'claws' : heroDef(unit.heroId)?.weapon] || WEAPONS.sword;

// ------------------------------------------------------------------ the trail itself
let _ribbon = null;
const ribbon = () => _ribbon || (_ribbon = new THREE.PlaneGeometry(1, 1, 28, 1));

/** A crescent of light: the ribbon is bent round the shoulder in the vertex shader. */
export function trailMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      fwd: { value: V3(1, 0, 0) }, upv: { value: V3(0, 1, 0) },
      a0: { value: 0 }, a1: { value: 1 }, r: { value: 1 }, w: { value: 0.4 },
      head: { value: 0 }, tail: { value: 0 }, gain: { value: 1 },
      color: { value: new THREE.Color() }, hot: { value: new THREE.Color() }, cover: COVER,
    },
    vertexShader: /* glsl */ `
      uniform vec3 fwd; uniform vec3 upv;
      uniform float a0; uniform float a1; uniform float r; uniform float w;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        float a = mix(a0, a1, uv.x);
        // the ribbon is widest in the middle of the swing and tapers to both ends
        float width = w * (0.25 + 0.75 * sin(3.14159 * clamp(uv.x * 0.92 + 0.04, 0.0, 1.0)));
        float rad = r - width * (1.0 - uv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4((fwd * cos(a) + upv * sin(a)) * rad, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float head; uniform float tail; uniform float gain;
      uniform vec3 color; uniform vec3 hot; uniform float cover;
      varying vec2 vUv;
      void main() {
        float t = vUv.x;
        float run = clamp((t - tail) / max(head - tail, 0.001), 0.0, 1.0);
        float along = pow(run, 0.7) * (1.0 - smoothstep(head, head + 0.02, t));
        float edge = 1.0 - smoothstep(0.94, 1.0, vUv.y);
        float rim = smoothstep(0.7, 0.93, vUv.y) * edge;
        float body = smoothstep(0.0, 0.75, vUv.y) * edge;
        // speed lines inside the crescent
        float lines = 0.66 + 0.34 * sin(vUv.y * 30.0 + sin(t * 7.0) * 1.2);
        float a = along * (body * lines + rim * 0.6);
        gl_FragColor = vec4(mix(color, hot, clamp(rim + run * run * 0.35 * body, 0.0, 1.0)), clamp(a * gain, 0.0, 1.0));
        #include <colorspace_fragment>
        ${GLOW_OUT}
      }`,
    side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, ...glowBlend,
  });
}

/**
 * Sweep a trail round `at` (function or point). dir = {x, z} on the board; from/to in degrees; it
 * starts now and crosses in `sweep` seconds. The swing plane stands on the line of attack and leans
 * `tilt` radians away from the camera, so the crescent shows its broad side whatever the direction.
 */
export function trail(fx, at, dir, { color, hot, r = 1.2, w = 0.4, from = 140, to = -32, tilt = null, sweep = 0.1, fade = 0.17, gain = 1, order = 60700 } = {}) {
  const m = new THREE.Mesh(ribbon(), trailMaterial());
  m.userData.sharedGeometry = true;
  m.frustumCulled = false;
  m.renderOrder = order;
  const u = m.material.uniforms;
  u.color.value.set(color);
  u.hot.value.set(hot);
  u.r.value = r;
  u.w.value = w;
  u.a0.value = from * RAD;
  u.a1.value = to * RAD;
  const lay = tilt ?? 0.4 + 0.5 * Math.abs(dir.z);
  const s = dir.x > 0 ? 1 : -1;
  u.fwd.value.set(dir.x, 0, dir.z);
  u.upv.value.set(dir.z * s * Math.sin(lay), Math.cos(lay), -dir.x * s * Math.sin(lay));
  const p = V3();
  fx._track(m, sweep + fade, (k, age) => {
    if (typeof at === 'function') at(p);
    else p.copy(at);
    m.position.copy(p);
    const h = Math.min(1, age / sweep);
    u.head.value = h * h * (3 - 2 * h) * 1.02;
    u.tail.value = Math.max(0, (age - sweep * 0.55) / (sweep * 0.45 + fade)) ** 1.3 * 1.02 - 0.02;
    u.gain.value = gain * fx.spriteGain * (age < sweep ? 1 : 1 - ((age - sweep) / fade) ** 2);
  });
  return m;
}

// ------------------------------------------------------------------ the blow leaves the attacker
/** Everything the attacker shows in the last tenth of a second before contact. T = seconds to contact. */
export function swing(h, unit, target, T) {
  const v = h.b.viewOf(unit);
  if (!v) return;
  const W = styleOf(unit);
  const fx = h.vfx;
  const S = Math.max(0.85, (v.barHeight / 1.55) * v.scaleMul) * (0.92 + 0.08 * (unit.star || 1));
  const snap = Math.min(0.1, T * 0.45);
  const start = Math.max(0, T - snap * 0.95);
  const alive = () => !v.dead && h.b.viewOf(unit) === v;
  // shoulder height, a little ahead of the hero, moving with the lunge
  const shoulder = (o) => {
    const p = v.root.position;
    return o.set(p.x + v.ox + v.dirX * 0.18, p.y + v.lift + 0.72 * S, p.z + v.oz + v.dirZ * 0.18);
  };
  const hand = (o) => v.socketWorld('projectile', o);
  h.b.cues.after(start, () => {
    if (!alive()) return;
    const dir = { x: v.dirX, z: v.dirZ };
    const o = { color: W.color, hot: W.hot, r: (W.r || 1.2) * S, w: (W.w || 0.4) * S, sweep: snap * 1.05, from: W.from ?? 142, to: W.to ?? -34 };
    switch (W.swing) {
      case 'arc':
        trail(fx, shoulder, dir, { ...o, fade: W.heavy ? 0.22 : 0.17 });
        if (W.heavy) trail(fx, shoulder, dir, { ...o, r: o.r * 0.74, w: o.w * 0.5, gain: 0.5, fade: 0.26 });
        break;
      case 'cross':
        // one blade falls, the other rises through it
        trail(fx, shoulder, dir, { ...o, from: 120, to: -50 });
        trail(fx, shoulder, dir, { ...o, from: -70, to: 95, tilt: 1.15, sweep: o.sweep * 1.25 });
        break;
      case 'claws':
        for (const k of [1, 0.84, 0.68]) trail(fx, shoulder, dir, { ...o, r: o.r * k, from: 95, to: -40, fade: 0.14 });
        break;
      case 'throw':
        trail(fx, shoulder, dir, { ...o, gain: 0.8, fade: 0.14 });
        break;
      case 'thrust':
        thrust(fx, shoulder, dir, o);
        break;
      case 'punch':
        thrust(fx, shoulder, dir, { ...o, r: o.r * 0.95 });
        fx.emitter(o.sweep + 0.05, () => {
          const q = hand(h._v);
          for (let i = 0; i < 2; i++) fx.particle(fx.flame, q.x + rnd(-0.15, 0.15), q.y + rnd(-0.1, 0.1), q.z, { vx: -dir.x, vz: -dir.z, vy: 0.8, color: W.color, size: 0.5, size1: 0.08, life: 0.3, drag: 1 });
        });
        break;
      default:
        break;
    }
  });
  // ranged: the shot leaves the hand or the string
  if (W.swing === 'throw' || W.swing === 'cast' || W.swing === 'loose') {
    if (W.swing !== 'loose' && T > 0.25) fx.converge(hand(V3()), { color: W.color, count: 7, radius: 0.7, life: T * 0.8, size: 0.2 });
    h.b.cues.after(T, () => {
      if (!alive()) return;
      const at = hand(V3());
      const dir = V3(v.dirX, 0.08, v.dirZ);
      const bow = W.swing === 'loose';
      spikes(fx, at, { color: W.hot, size: bow ? 0.6 : 0.95, life: 0.12 });
      if (!bow) fx.sprite(at, { texture: 'shock', color: W.color, size: 0.25, size1: 1.1, life: 0.2, fadeIn: 0, fadeOut: 0.16 });
      spray(fx, at, dir, { color: W.color, count: bow ? 5 : 8, speed: 5, cone: 0.35, size: 0.18, life: 0.2 });
    });
  }
}

/** A stab: a spear of light shot along the line of attack, sharp at both ends. */
function thrust(fx, at, dir, { color, hot, r, w, sweep }) {
  const a = V3();
  const d = V3();
  const turn = new THREE.Quaternion();
  const axis = V3(0, 0, 1);
  const lance = (col, width, life, order) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fx._mat('cut', col, true));
    m.renderOrder = order;
    fx._track(m, life, (k, age) => {
      const reach = r * (0.45 + 0.75 * Math.min(1, age / sweep));
      d.set(dir.x * reach, 0, dir.z * reach);
      const x = d.dot(fx.r.right);
      const y = d.dot(fx.r.up);
      at(a).addScaledVector(d, 0.5 + 0.35 * k);
      m.position.set(a.x, a.y - 0.08, a.z);
      m.quaternion.copy(fx.r.camera.quaternion).multiply(turn.setFromAxisAngle(axis, Math.atan2(y, x)));
      m.scale.set(Math.hypot(x, y) * 1.25, width * (1 - k) ** 0.7 + 0.01, 1);
      m.material.opacity = fx.spriteGain * (1 - k * k);
    });
  };
  lance(color, w * 3.4, sweep + 0.16, 60700);
  lance(hot, w * 1.5, sweep + 0.12, 60710);
}

// ------------------------------------------------------------------ the blow lands
/** Sparks thrown on along `dir` (Vector3, need not be normalised) inside a cone. */
export function spray(fx, at, dir, { count = 10, color = 0xffffff, speed = 6, cone = 0.5, up = 0.6, size = 0.24, life = 0.32, gravity = 7, pool = 'sparks', drag = 2.4, floor = false } = {}) {
  const n = Math.max(1, Math.round(count * fx.quality));
  const P = fx[pool];
  for (let i = 0; i < n; i++) {
    const s = speed * rnd(0.35, 1);
    fx.particle(P, at.x, at.y, at.z, {
      vx: (dir.x + rnd(-cone, cone)) * s, vy: (dir.y + rnd(-cone * 0.5, cone)) * s * 0.6 + up, vz: (dir.z + rnd(-cone, cone)) * s,
      color, size: size * rnd(0.6, 1.4), size1: size * 0.15, life: life * rnd(0.6, 1.2), gravity, drag, floor,
    });
  }
}

/** The white star of a hit: huge for two frames, then gone. */
export function spikes(fx, at, { color = 0xffffff, size = 1.2, life = 0.13, order = 61100 } = {}) {
  return fx.sprite(at, { texture: 'spikes', color, size, size1: size * 0.55, life, fadeIn: 0, fadeOut: life * 0.5, rot: Math.random() * 6.28, order });
}

/** A blade's path across the body: a thin lens of light that snaps open and closes. */
export function cut(fx, at, angle, { color = 0xffffff, len = 1.8, width = 0.2, life = 0.16 } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fx._mat('cut', color, true));
  m.position.copy(at);
  m.quaternion.copy(fx.r.camera.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), angle));
  m.renderOrder = 61120;
  return fx._track(m, life, (k) => {
    const open = Math.min(1, k / 0.25);
    m.scale.set(len * (0.35 + 0.65 * open) * (1 + 0.2 * k), width * (1 - k) ** 1.2 + 0.01, 1);
    m.material.opacity = fx.spriteGain * (1 - k * k);
  });
}

/** Screen angle of a board direction, for marks laid in the camera plane. */
export const screenAngle = (fx, dir) => Math.atan2(-dir.z * Math.cos(fx.r.tilt), dir.x);

/** The common part of every weapon hit; HeroVfx.hit adds each weapon's own signature. */
export function impact(h, src, at, feet, dir, { crit = false, S = 1 } = {}) {
  const fx = h.vfx;
  const W = styleOf(src);
  const P = W.power * S * (crit ? 1.45 : 1);
  const d = V3(dir.x, 0.1, dir.z);
  const mark = at.clone().addScaledVector(d, -0.12);
  fx.sprite(mark, { texture: 'glow', color: W.color, size: 1.15 * P, size1: 0.6 * P, life: 0.14, fadeIn: 0, fadeOut: 0.12, opacity: 0.6, order: 61040 });
  spikes(fx, mark, { color: W.hot, size: 1.25 * P, life: crit ? 0.18 : 0.13 });
  if (W.cut) {
    // across the line of the blow, never the same twice
    const a = screenAngle(fx, dir) - (dir.x >= 0 ? 1 : -1) * rnd(0.7, 1.1);
    cut(fx, mark, a, { color: W.hot, len: 1.9 * P, width: 0.2 * P });
    if (crit) cut(fx, mark, a + 1.5, { color: W.hot, len: 2.2 * P, width: 0.22 * P, life: 0.2 });
  }
  spray(fx, mark, d, { color: W.color, count: 9 * P, speed: 7.5 * Math.sqrt(P), cone: 0.42, size: 0.26, life: 0.3 });
  spray(fx, mark, d, { color: W.hot, count: 5 * P, speed: 10, cone: 0.22, size: 0.16, life: 0.2, gravity: 2 });
  if (W.heavy || crit) {
    fx.sprite(mark, { texture: 'shock', color: W.color, size: 0.3, size1: 2.1 * P, life: 0.22, fadeIn: 0, fadeOut: 0.18, order: 61030 });
    fx.light(at, { color: W.color, intensity: 7 * P, life: 0.22, distance: 3.2 });
    // the ground feels it: dust driven out behind the target
    for (let i = 0; i < 6 * fx.quality; i++) {
      fx.particle(fx.smoke, feet.x + rnd(-0.25, 0.25), 0.1, feet.z + rnd(-0.15, 0.15), { vx: dir.x * rnd(1, 3.4) + rnd(-0.7, 0.7), vz: dir.z * rnd(1, 3.4) + rnd(-0.5, 0.5), vy: rnd(0.2, 0.7), drag: 3.2, color: 0xc8b89a, size: 0.4, size1: 1.15, life: 0.55, alpha: 0.5 });
    }
  }
}

// ------------------------------------------------------------------ the last blow
export function finalBlow(h, { at, dir }) {
  const fx = h.vfx;
  const p = at.clone().setY(0.8);
  const a = screenAngle(fx, dir);
  fx.flare(p, { color: 0xffffff, size: 3.6, life: 0.4, rotate: 0.6 });
  spikes(fx, p, { color: 0xfff4d8, size: 3.4, life: 0.3 });
  cut(fx, p, a, { color: 0xffffff, len: 7, width: 0.34, life: 0.42 });
  fx.shockwave(at, { color: 0xffe2a8, radius: 4.2, life: 0.6 });
  spray(fx, p, V3(dir.x, 0.25, dir.z), { color: 0xffd78a, count: 34, speed: 11, cone: 0.6, size: 0.3, life: 0.6, floor: true });
  fx.light(at, { color: 0xffe0a8, intensity: 24, life: 0.7, distance: 8 });
  fx.dust(at, { count: 16, size: 1.1 });
  h.ctx.rig.shake(0.24);
  h.ctx.rig.zoomPunch(0.07);
  h.ctx.screenFx.flash('#fff4dc', 0.22, 0.45);
  h.ctx.screenFx.slowMo(0.8);
}
