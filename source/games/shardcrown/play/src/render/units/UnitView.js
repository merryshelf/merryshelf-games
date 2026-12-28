import * as THREE from 'three';
import { glowMaterial } from '../GlowBlend.js';
import { HealthBar } from './HealthBar.js';

const _v = new THREE.Vector3();
let _baseGeo = null;
const baseGeometry = () => _baseGeo || (_baseGeo = new THREE.PlaneGeometry(1.3, 1.3).rotateX(-Math.PI / 2));

/**
 * Base class for anything that draws a unit (sprite sheet or rigged .glb).
 *
 * Interface used by the rest of the engine:
 *   setGround(x, z) / elevation       feet position on the board (+ height for jumps)
 *   arcTo(fromW, toW, dur, apex)      view-only leap / throw tween
 *   play(anim, { syncEvent, syncTime, loop })
 *   playCue(cueName, lead)            combo animation from the manifest's comboCues
 *   face(dx, dz)                      turn towards a board direction (world x, z)
 *   setFacing(+1 | -1)                face the camera, looking right or left (planning, showcases)
 *   strike(T, opts), hurt(opts), die(opts), cheer(), brace(T), setStatus(id, on), setGhost(on)
 *   update(dt, data)                  data = { hp, maxHp, shield, mana, manaMax }
 *   socketWorld(name)                 world position of a named socket
 *   dispose()
 *
 * On top of the baked animation every figure has a body that reacts: `ox, oz` push it off its hex
 * (lunges, knockback), `lean` tips it at the feet and `sq` flattens or stretches it. All of it is
 * view-only and springs back; the simulation, the base ring and the HP bar stay on the hex.
 */
const spring = (s, k, c, dt) => {
  s.v += (-k * s.x - c * s.v) * dt;
  s.x += s.v * dt;
};
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => x * x * (3 - 2 * x);

export class UnitView {
  constructor(ctx, { heroId, team, star, asset }) {
    this.ctx = ctx;
    this.heroId = heroId;
    this.team = team;
    this.star = star;
    this.asset = asset;
    this.root = new THREE.Group();
    this.root.name = `unit:${heroId}`;
    this.billboard = new THREE.Group();
    this.billboard.quaternion.copy(ctx.renderer.camera.quaternion);
    this.root.add(this.billboard);
    this.ground = new THREE.Vector3();
    this.elevation = 0;
    this.tween = null;
    this.facing = 1; // which way the picture is mirrored: 1 = looking right
    this.view = 'front'; // front | side | back: which side of the hero the camera sees
    this.dirX = 1; // where the hero looks on the board (unit vector in world x, z)
    this.dirZ = 0;
    this.turn = 0;
    this.flash = 0;
    this.knockX = { x: 0, v: 0 };
    this.knockZ = { x: 0, v: 0 };
    this.tilt = { x: 0, v: 0 };
    this.squash = { x: 0, v: 0 };
    this.lunge = null;
    this.slide = null; // thrown back by the killing blow
    this.hop = null;
    this.charge = null;
    this.stop = 0; // hit-stop: this figure alone freezes for a few hundredths of a second
    this.jolt = 0;
    this.running = 0;
    this.ox = this.oz = this.lift = this.lean = this.sq = 0;
    this.flinchAt = 0;
    this.dead = false;
    this.removeAt = Infinity;
    this.age = 0;
    this.opacity = 1;
    this.scaleMul = 1;
    this.scaleTarget = 1; // bosses, champions and the Molten Titan stand taller
    this.showBars = true;
    this.statusOn = new Set();

    // blob shadow
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.25, 0.72),
      new THREE.MeshBasicMaterial({ map: ctx.assets.vfxTexture('shadow'), transparent: true, depthWrite: false, toneMapped: false }),
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.03;
    sh.renderOrder = 20;
    this.shadow = sh;
    this.root.add(sh);

    // the base under the feet: blue for you, red for the enemy (also readable on the bench and mid-fight)
    const base = new THREE.Mesh(
      baseGeometry(),
      new THREE.MeshBasicMaterial({ map: ctx.assets.vfxTexture('teambase'), color: team === 'A' ? 0x55c4ff : 0xff5548, transparent: true, opacity: 0.95, depthWrite: false, depthTest: false, toneMapped: false }),
    );
    base.userData.sharedGeometry = true;
    base.position.y = 0.035;
    base.renderOrder = 21;
    this.teamRing = new THREE.Group();
    this.teamRing.add(base);
    this.root.add(this.teamRing);

    this.bar = new HealthBar(team, star);
    this.barHeight = asset.hpBarHeight || 1.45;
    this.bar.group.position.y = this.barHeight;
    this.billboard.add(this.bar.group);

    this.markers = new THREE.Group();
    this.root.add(this.markers);
    this._markerMeshes = {};
    ctx.renderer.scene.add(this.root);
  }

  setGround(x, z) {
    this.ground.set(x, 0, z);
  }

  /** View-only arc (throws, leaps): from/to are world {x,z}. */
  arcTo(from, to, duration, apex = 1.5, onDone = null, { y0 = 0, y1 = 0 } = {}) {
    this.tween = { from: { ...from }, to: { ...to }, t: 0, duration: Math.max(0.01, duration), apex, onDone, y0, y1 };
  }

  setFacing(dir) {
    if (dir === 0) return;
    this._look(dir > 0 ? 1 : -1, 0, 'front', dir > 0 ? 1 : -1);
  }

  /** Turn towards a direction on the board. The hex board has six: three views, mirrored. */
  face(dx, dz) {
    const len = Math.hypot(dx, dz);
    if (len < 1e-3) return;
    const slope = dz / Math.max(1e-6, Math.abs(dx));
    const edge = this.view === 'side' ? 0.72 : 0.46; // around tan 30 degrees; the current view holds on a little longer
    const view = slope > edge ? 'front' : slope < -edge ? 'back' : 'side';
    // straight up or down the board: keep the side it already shows
    const facing = Math.abs(dx) > 0.12 * len ? Math.sign(dx) : this.facing;
    this._look(dx / len, dz / len, view, facing);
  }

  _look(x, z, view, facing) {
    this.dirX = x;
    this.dirZ = z;
    if (view === this.view && facing === this.facing) return;
    if (this.age > 0) this.turn = 1;
    this.view = view;
    this.facing = facing;
    this._applyFacing();
  }

  _applyFacing() {}

  /** Mid-swing: do not turn until the blow has landed. */
  get committed() {
    return false;
  }

  /**
   * The body behind a basic attack that lands in T seconds: weight back, then a lunge along the
   * line of attack (melee) or a recoil (ranged).
   */
  strike(T, { reach = 0.34, ranged = false } = {}) {
    // neighbours up and down the board stand closer together on screen: step in less, or one hides the other
    const step = reach * (1 - 0.4 * Math.abs(this.dirZ));
    this.lunge = { t: 0, T, reach: step, ranged, dx: this.dirX, dz: this.dirZ };
  }

  /** A skill winds up: sink, then spring open at the cast point. */
  brace(T) {
    this.charge = { t: 0, T };
  }

  /**
   * Struck. dx, dz: direction the blow travels; power 1 = a solid basic attack.
   * Returns true when the hero flinches (otherwise it is busy and only its body reacts).
   */
  hurt({ dx = 0, dz = 0, power = 1, crit = false, flinch = true } = {}) {
    // a bright but partial flash: a full white-out on many units at once (AoE) reads as noise
    this.flash = Math.min(0.62, 0.26 * power + 0.2);
    const w = 1 / Math.max(1, this.scaleMul); // giants barely budge
    const push = Math.min(11, 5.2 * power) * w;
    this.knockX.v += dx * push;
    this.knockZ.v += dz * push;
    this.tilt.v += -dx * Math.min(8, 3.4 * power) * w;
    this.squash.v += Math.min(4.5, 1.9 * power) * w;
    if (crit) this.jolt = 0.12;
    if (!flinch || this.dead || this.age < this.flinchAt) return false;
    this.flinchAt = this.age + 0.5;
    return this._flinch();
  }

  _flinch() {
    return false;
  }

  /** Freeze this figure for a moment (the weight of a blow). */
  hitStop(seconds) {
    this.stop = Math.max(this.stop, seconds);
  }

  /** dx, dz: direction of the killing blow. */
  die({ dx = 0, dz = 0, power = 1 } = {}) {
    this.dead = true;
    this.play('death');
    this.removeAt = this.age + 1.6;
    this.showBars = false;
    this.lunge = this.charge = this.hop = null;
    this.flash = 0.7;
    if (dx || dz) this.slide = { t: 0, T: 0.42, dx: dx * 0.62 * power, dz: dz * 0.62 * power, up: 0.24 * power };
    for (const k of Array.from(this.statusOn)) this.setStatus(k, false);
  }

  /** The fight is won: face the camera and jump for joy. */
  cheer(delay = 0) {
    if (this.dead) return;
    this.hop = { t: -delay, T: 0.42, n: 4, h: 0.3 };
  }

  /** Resize the figure (eased); its bar, base and sockets follow. */
  setSize(k, instant = false) {
    this.scaleTarget = k;
    if (instant) this.scaleMul = k;
  }

  /** Taken off the board without a corpse (a Husk offered to the Requiem). */
  vanish() {
    this.dead = true;
    this.removeAt = this.age;
    this.showBars = false;
    for (const k of Array.from(this.statusOn)) this.setStatus(k, false);
  }

  setSelected(on) {
    this.selected = !!on;
  }

  setGhost(on) {
    this.opacity = on ? 0.55 : 1;
  }

  setStatus(id, on) {
    if (on) this.statusOn.add(id);
    else this.statusOn.delete(id);
    let m = this._markerMeshes[id];
    if (!m && on) m = this._markerMeshes[id] = this._makeMarker(id);
    if (m) m.visible = on;
  }

  _makeMarker(id) {
    const tex = this.ctx.assets.vfxTexture(id === 'stun' ? 'star' : id === 'mark' || id === 'sigil' ? 'rune' : 'ring');
    const colors = { stun: 0xffe066, root: 0x5fd068, mark: 0xff5a4a, sigil: 0xa78bff, pinned: 0xbfc7d5, shielded: 0xdfe8ff, taunt: 0xffa94d };
    const material = glowMaterial({ map: tex, color: colors[id] || 0xffffff });
    let mesh;
    if (id === 'stun') {
      mesh = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const s = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.28), material);
        s.userData.phase = (i / 3) * Math.PI * 2;
        mesh.add(s);
      }
      mesh.userData.kind = 'orbit';
    } else {
      const size = id === 'sigil' ? 1.9 : id === 'mark' ? 1.4 : 1.5;
      mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), material);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.05;
      mesh.userData.kind = id === 'sigil' || id === 'mark' ? 'spin' : 'pulse';
    }
    mesh.renderOrder = 30;
    this.markers.add(mesh);
    return mesh;
  }

  /** Camera-plane offset (metres) of a socket relative to the feet; override per view type. */
  socketOffset(name) {
    const k = this.scaleMul;
    if (name === 'head') return { x: 0, y: (this.barHeight - 0.25) * k };
    if (name === 'chest') return { x: 0, y: this.barHeight * 0.55 * k };
    return { x: 0.25 * this.facing * k, y: this.barHeight * 0.6 * k };
  }

  socketWorld(name = 'projectile', out = new THREE.Vector3()) {
    const o = this.socketOffset(name);
    const r = this.ctx.renderer;
    out.copy(this.root.position).addScaledVector(r.right, o.x).addScaledVector(r.up, o.y);
    out.x += this.ox;
    out.y += this.lift;
    out.z += this.oz;
    return out;
  }

  /** Feet on the board, lunge and knockback included. */
  feet(out = new THREE.Vector3()) {
    return out.set(this.root.position.x + this.ox, 0, this.root.position.z + this.oz);
  }

  _motion(dt) {
    this.jolt = Math.max(0, this.jolt - dt);
    if (this.stop > 0) {
      this.stop -= dt;
      return 0;
    }
    // small steps keep the stiff springs stable on slow frames
    let left = Math.min(dt, 0.1);
    while (left > 1e-5) {
      const h = Math.min(left, 1 / 120);
      left -= h;
      spring(this.knockX, 170, 17, h);
      spring(this.knockZ, 170, 17, h);
      spring(this.tilt, 260, 17, h);
      spring(this.squash, 340, 17, h);
    }
    let ox = this.knockX.x;
    let oz = this.knockZ.x;
    let lean = this.tilt.x;
    let sq = this.squash.x;
    let lift = 0;
    const L = this.lunge;
    if (L) {
      L.t += dt;
      const snap = Math.min(0.1, L.T * 0.45);
      const back = smooth(clamp01(L.t / Math.max(0.01, L.T - snap)));
      const go = clamp01((L.t - (L.T - snap)) / snap) ** 2;
      const home = smooth(clamp01((L.t - L.T - 0.1) / 0.3));
      const w = 1 / Math.max(1, this.scaleMul * 0.9);
      let k;
      if (L.ranged) {
        // aim, then the shot kicks back
        k = (-0.1 * back * (1 - go) - 0.17 * go * (1 - home)) * w;
        lean += (0.03 * back - 0.1 * go * (1 - home)) * L.dx;
        sq += 0.03 * back * (1 - go) - 0.03 * go * (1 - home);
      } else {
        k = (-0.3 * back * (1 - go) + go * (1 - home)) * L.reach;
        lean += (0.08 * back * (1 - go) - 0.13 * go * (1 - home)) * L.dx;
        sq += 0.05 * back * (1 - go) - 0.07 * go * (1 - home);
      }
      ox += L.dx * k;
      oz += L.dz * k;
      if (home >= 1) this.lunge = null;
    }
    const C = this.charge;
    if (C) {
      C.t += dt;
      const down = smooth(clamp01(C.t / Math.max(0.01, C.T - 0.05)));
      const open = clamp01((C.t - C.T) / 0.28);
      sq += C.t < C.T ? 0.09 * down : -0.15 * Math.sin(Math.PI * open) * (1 - open * 0.5);
      if (open >= 1) this.charge = null;
    }
    const D = this.slide;
    if (D) {
      D.t = Math.min(D.T, D.t + dt);
      const k = D.t / D.T;
      const e = 1 - (1 - k) ** 2.2;
      ox += D.dx * e;
      oz += D.dz * e;
      lift += 4 * D.up * k * (1 - k);
    }
    const H = this.hop;
    if (H) {
      H.t += dt;
      if (H.t >= 0) {
        const n = Math.floor(H.t / H.T);
        if (n >= H.n) this.hop = null;
        else {
          const k = (H.t % H.T) / H.T;
          const air = clamp01((k - 0.14) / 0.72);
          lift += H.h * (n % 2 ? 0.7 : 1) * 4 * air * (1 - air);
          sq += air > 0 && air < 1 ? -0.07 * Math.sin(Math.PI * air) : 0.1;
        }
      }
    }
    // running heroes lean into it
    this.running += ((this.moving ? 1 : 0) - this.running) * Math.min(1, dt * 14);
    lean -= 0.06 * this.running * this.dirX;
    if (this.tween && !this.dead) {
      const tw = this.tween;
      const vy = (4 * tw.apex * (1 - 2 * (tw.t / tw.duration)) + (tw.y1 - tw.y0)) / tw.duration;
      sq -= Math.min(0.13, Math.abs(vy) * 0.011); // stretched by speed
    }
    if (this.jolt > 0) ox += Math.sin(this.age * 190) * 0.05 * (this.jolt / 0.12);
    this.ox = ox;
    this.oz = oz;
    this.lift = lift;
    this.lean = Math.max(-0.4, Math.min(0.4, lean));
    this.sq = Math.max(-0.22, Math.min(0.28, sq));
    this.turn = Math.max(0, this.turn - dt * 9);
    return dt;
  }

  /** Depth used for painter's sorting: nearer the camera = drawn later. */
  depth() {
    return this.root.position.z + this.oz * 0.5 + this.root.position.y * 0.01;
  }

  update(dt, data) {
    this.age += dt;
    if (this.tween) {
      const tw = this.tween;
      tw.t += dt;
      const k = Math.min(1, tw.t / tw.duration);
      const e = k;
      const y = tw.y0 + (tw.y1 - tw.y0) * e + 4 * tw.apex * k * (1 - k);
      this.root.position.set(tw.from.x + (tw.to.x - tw.from.x) * e, y, tw.from.z + (tw.to.z - tw.from.z) * e);
      this.shadow.position.y = 0.03 - y;
      this.shadow.scale.setScalar(Math.max(0.35, 1 - y * 0.12));
      this.teamRing.position.y = -y;
      if (k >= 1) {
        this.tween = null;
        this.ground.set(tw.to.x, 0, tw.to.z);
        this.elevation = tw.y1;
        if (tw.y1 <= 0.01 && tw.apex > 0.2) this.squash.v += 3.2; // the landing sinks into the knees
        if (tw.onDone) tw.onDone();
      }
    } else {
      this.root.position.set(this.ground.x, this.elevation, this.ground.z);
      this.shadow.position.y = 0.03 - this.elevation;
      this.shadow.scale.setScalar(Math.max(0.35, 1 - this.elevation * 0.12));
      this.teamRing.position.y = -this.elevation;
    }
    this.teamRing.visible = !this.dead;
    this.scaleMul += (this.scaleTarget - this.scaleMul) * Math.min(1, dt * 9);
    this.bar.group.position.y = this.barHeight * Math.max(1, this.scaleMul);
    this.flash = Math.max(0, this.flash - dt * (this.flash > 0.3 ? 9 : 4));
    this.bodyDt = this._motion(dt);
    this.shadow.position.x = this.ox;
    this.shadow.position.z = this.oz;
    if (data && this.showBars) this.bar.update(dt, data);
    this.bar.group.visible = this.showBars;
    // on small boards: thicker bars, only slightly wider, so neighbours' bars do not overlap
    const bs = this.ctx.barScale || 1;
    this.bar.group.scale.set(Math.min(1.15, bs), bs, 1);
    const ring = Math.max(1, this.scaleMul) * (this.selected ? 1.18 + Math.sin(this.age * 7) * 0.07 : 1);
    this.teamRing.scale.set(ring, 1, ring);
    this.teamRing.rotation.y = this.selected ? this.age * 1.2 : 0;

    const t = this.age;
    for (const m of this.markers.children) {
      if (!m.visible) continue;
      if (m.userData.kind === 'orbit') {
        m.position.y = this.barHeight * 0.72 + 0.35;
        m.children.forEach((s) => {
          const a = t * 5 + s.userData.phase;
          s.position.set(Math.cos(a) * 0.35, Math.sin(a * 2) * 0.05, Math.sin(a) * 0.2);
          s.quaternion.copy(this.billboard.quaternion);
        });
      } else if (m.userData.kind === 'spin') m.rotation.z = t * 1.5;
      else m.material.opacity = 0.6 + Math.sin(t * 6) * 0.25;
    }

    const d = this.depth();
    this.setRenderOrder(1000 + Math.round((d + 30) * 20));
    if (this.dead && this.age > this.removeAt) this.opacity = Math.max(0, this.opacity - dt * 3);
  }

  setRenderOrder(base) {
    this.bar.setRenderOrder(base + 20000);
  }

  get removable() {
    return this.dead && this.age > this.removeAt + 0.4;
  }

  setTint() {}
  setRim() {}
  afterimage() {}
  play() {}
  playCue() {
    return false;
  }

  dispose() {
    this.ctx.renderer.scene.remove(this.root);
    this.root.traverse((o) => {
      if (o.geometry && !o.userData.sharedGeometry) o.geometry.dispose();
      if (o.material && o.material.dispose) o.material.dispose();
    });
  }
}
