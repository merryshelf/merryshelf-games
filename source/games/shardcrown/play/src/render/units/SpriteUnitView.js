import * as THREE from 'three';
import { UnitView } from './UnitView.js';
import { SpriteAnimator } from './SpriteAnimator.js';
import { createSpriteMaterial, createShadowMaterial } from '../SpriteMaterial.js';

let _quad = null;
const unitQuad = () => _quad || (_quad = new THREE.PlaneGeometry(1, 1));

/**
 * Billboard sprite-sheet unit (Blender renders or Canvas placeholders).
 *
 * `fig` is the figure: it stands at the feet, inside the billboard, and carries the body quad and a
 * second quad (`extra`) for the smear behind a strike or the next frame of a slow loop.
 */
export class SpriteUnitView extends UnitView {
  constructor(ctx, opts) {
    super(ctx, opts);
    const a = this.asset;
    this.fig = new THREE.Group();
    this.billboard.add(this.fig);
    this.material = createSpriteMaterial(a.texture, new THREE.Vector2(1 / a.width, 1 / a.height));
    // unit quad, sized and placed per frame (trimmed atlas frames differ in size)
    this.body = this._quad(this.material);
    this._box = { x: 0, y: 0, w: a.frameWidth, h: a.frameHeight };
    this.extra = this._quad(createSpriteMaterial(a.texture, this.material.uniforms.texel.value));
    for (const k of ['flipX', 'flash', 'flashColor', 'tint', 'lit', 'rim']) this.extra.material.uniforms[k] = this.material.uniforms[k];
    this.extra.visible = false;
    // the silhouette the key light throws on the ground: the same frame, sheared up and to the right
    this.cast = new THREE.Mesh(unitQuad(), createShadowMaterial(a.texture));
    this.cast.material.uniforms.uvRect = this.material.uniforms.uvRect;
    this.cast.material.uniforms.flipX = this.material.uniforms.flipX;
    this.cast.userData.sharedGeometry = true;
    this.cast.matrixAutoUpdate = false;
    this.cast.renderOrder = 19;
    this.cast.frustumCulled = false;
    this.root.add(this.cast);
    this.animator = new SpriteAnimator(a, (ev, anim) => this.onAnimEvent && this.onAnimEvent(ev, anim, this));
    if (this.animator.anim && this.animator.loop) this.animator.t = Math.random() * 0.8; // no two heroes breathe in step
    this.shown = a.views.front;
    this.sourceFacing = a.facing === 'left' ? -1 : 1;
    this._applyFacing();
    this.update(0, null);
  }

  _quad(material) {
    const m = new THREE.Mesh(unitQuad(), material);
    m.userData.sharedGeometry = true;
    this.fig.add(m);
    return m;
  }

  get committed() {
    return !!this.animator && this.animator.committed;
  }

  _applyFacing() {
    this.flipped = this.facing !== this.sourceFacing;
    this.material.uniforms.flipX.value = this.flipped ? 1 : 0;
  }

  /** The atlas to draw from: the side the camera sees, or the front if that has no such animation (yet). */
  _pickView() {
    const views = this.asset.views;
    let v = views[this.view];
    if (!v || !v.frames[this.animator.name]) v = views.front;
    if (v === this.shown) return v;
    this.shown = v;
    for (const m of [this.material, this.extra.material, this.cast.material]) m.uniforms.map.value = v.texture;
    this.material.uniforms.texel.value.set(1 / v.width, 1 / v.height);
    return v;
  }

  socketOffset(name) {
    const s = (this.shown.sockets && this.shown.sockets[name]) || (this.asset.sockets && this.asset.sockets[name]);
    if (!s) return super.socketOffset(name);
    const a = this.asset;
    const k = (a.scale / a.pixelsPerUnit) * this.scaleMul;
    const x = (this.flipped ? -1 : 1) * (s[0] - a.anchor[0]) * k * (1 + this.sq);
    const y = (a.anchor[1] - s[1]) * k * (1 - this.sq);
    const c = Math.cos(this.lean);
    const n = Math.sin(this.lean);
    return { x: x * c - y * n, y: x * n + y * c };
  }

  play(name, opts = {}) {
    if (this.dead && name !== 'death') return;
    this.animator.play(name, opts);
  }

  /** The recoil animation, unless the hero is busy with something the eye should follow. */
  _flinch() {
    const an = this.animator;
    if (!an.has('hurt') || an.committed || this.tween || this.moving) return false;
    if (an.name !== 'idle' && an.name !== 'attack' && an.name !== 'hurt') return false;
    an.play('hurt');
    return true;
  }

  /** Play the manifest's combo animation for `cueName` so its syncEvent lands `lead` seconds from now. */
  playCue(cueName, lead = 0) {
    const cue = this.asset.comboCues && this.asset.comboCues[cueName];
    if (!cue) return false;
    const anim = this.asset.animations[cue.anim];
    if (!anim) return false;
    let startFrame = 0;
    let syncTime = lead;
    if (cue.syncEvent && anim.events[cue.syncEvent] != null && lead <= 0) {
      // event must fire now: start just before it
      startFrame = Math.max(0, anim.events[cue.syncEvent] - 1);
      syncTime = 1 / anim.fps;
    }
    this.animator.play(cue.anim, { syncEvent: cue.syncEvent, syncTime, startFrame, loop: anim.loop });
    if (cue.vfxFrames && this.onVfxFrame) {
      const rate = this.animator.rate;
      for (const [vfx, frame] of Object.entries(cue.vfxFrames)) {
        const delay = Math.max(0, (frame - startFrame) / anim.fps / rate);
        this.onVfxFrame(vfx, delay, this);
      }
    }
    return true;
  }

  /** Size and place a quad for the frame in `box` (frame pixels), feet at the origin. */
  _place(mesh, box) {
    const a = this.asset;
    const k = a.scale / a.pixelsPerUnit;
    const dx = (box.x + box.w / 2 - a.anchor[0]) * k;
    mesh.scale.set(box.w * k, box.h * k, 1);
    mesh.position.set(this.flipped ? -dx : dx, (a.anchor[1] - box.y - box.h / 2) * k, 0);
  }

  update(dt, data) {
    super.update(dt, data);
    if (!this.animator) return;
    const an = this.animator;
    // hit-stop holds the picture too, except on a hero whose own blow is still on its way
    an.update(an.committed ? dt : this.bodyDt);
    const V = this._pickView();
    const b = this._box;
    an.frameRect(this.material.uniforms.uvRect.value, b, V);
    this._place(this.body, b);
    const u = this.material.uniforms;
    const x = this.extra;
    const second = an.under >= 0 ? an.under : an.over;
    x.visible = second >= 0 && !this.dead;
    if (x.visible) {
      const box = this._box2 || (this._box2 = {});
      an.frameRect(x.material.uniforms.uvRect.value, box, V, second);
      this._place(x, box);
      x.material.uniforms.opacity.value = this.opacity * (an.under >= 0 ? 0.42 : an.mix);
      x.renderOrder = this.body.renderOrder + (an.under >= 0 ? -0.2 : 0.2);
    }
    // the figure as a whole: pushed, tipped at the feet, squashed; turning narrows it for a blink
    const s = this.scaleMul;
    const sx = (1 + this.sq) * (1 - 0.3 * this.turn) * s;
    const sy = (1 - this.sq) * s;
    const tilt = this.ctx.renderer.tilt ?? Math.PI / 4;
    this.fig.position.set(this.ox, this.lift * Math.sin(tilt) - this.oz * Math.cos(tilt), 0);
    this.fig.rotation.z = this.lean;
    this.fig.scale.set(sx, sy, 1);
    u.flash.value = this.flash;
    u.opacity.value = this.opacity;
    this.shadow.material.opacity = this.opacity * 0.85;
    const w = this.body.scale.x * sx;
    const h = this.body.scale.y * sy;
    const px = this.body.position.x * sx;
    const py = this.body.position.y * sy;
    // ground x = sx + 0.55 sy, ground z = -0.62 sy (feet stay put); lifted heroes throw it further away
    const e = this.root.position.y + this.lift;
    this.cast.matrix.set(
      w, 0.55 * h, 0, px + 0.55 * py + e * 0.5 + this.ox,
      0, 0, 1, 0.025 - this.root.position.y,
      0, -0.62 * h, 0, -0.62 * py - e * 0.5 + this.oz,
      0, 0, 0, 1,
    );
    this.cast.material.uniforms.opacity.value = 0.46 * this.opacity * Math.max(0.35, 1 - e * 0.15);
    // impact lights reach the figures too
    const lit = u.lit.value.setRGB(0, 0, 0);
    const c = this.ctx.renderer.camSpace(this.root.position);
    for (const L of this.ctx.renderer.dynLights) {
      if (L.now <= 0) continue;
      const lx = c.x - L.sx;
      const ly = (c.y - L.sy) / 0.74;
      const f = 1 - (lx * lx + ly * ly) / (L.distance * L.distance * 1.3);
      if (f > 0) {
        const s = f * f * L.now * 0.75;
        lit.r += L.color.r * s;
        lit.g += L.color.g * s;
        lit.b += L.color.b * s;
      }
    }
  }

  /** A fading copy of the current frame, left behind by dashes and leaps. */
  afterimage(color = 0xffffff, life = 0.35, strength = 0.6) {
    const m = new THREE.Mesh(unitQuad(), createSpriteMaterial(this.shown.texture));
    m.userData.sharedGeometry = true;
    const u = m.material.uniforms;
    u.uvRect.value.copy(this.material.uniforms.uvRect.value);
    u.flipX.value = this.material.uniforms.flipX.value;
    u.flashColor.value.set(color);
    u.flash.value = 0.75;
    m.material.blending = THREE.AdditiveBlending;
    this.body.updateWorldMatrix(true, false);
    this.body.matrixWorld.decompose(m.position, m.quaternion, m.scale);
    m.renderOrder = this.body.renderOrder - 1;
    this.ctx.vfx._track(m, life, (k) => (u.opacity.value = strength * (1 - k)));
  }

  setRenderOrder(base) {
    this.body.renderOrder = base;
    super.setRenderOrder(base);
  }

  setTint(hex) {
    this.material.uniforms.tint.value.set(hex);
  }

  /** Coloured contour (bosses, champions, auras); strength 0 removes it. */
  setRim(hex, strength = 1) {
    const c = new THREE.Color(hex);
    this.material.uniforms.rim.value.set(c.r, c.g, c.b, strength);
  }
}
