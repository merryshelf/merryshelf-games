import * as THREE from 'three';
import { UnitView } from './UnitView.js';
import { fallbackAnim } from '../../assets/layout.js';

/**
 * Rigged .glb unit (for when sprite sheets are swapped for 3D models).
 * Game animation names map to clip names via manifest `clips`; event frames are
 * given at the clip's own fps, so the same sync rules as sprites apply.
 */
export class GltfUnitView extends UnitView {
  constructor(ctx, opts) {
    super(ctx, opts);
    const a = this.asset;
    this.model = a.instantiate();
    this.model.scale.setScalar(a.scale || 1);
    this.model.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.material = o.material.clone();
        o.material.transparent = true;
      }
    });
    this.root.add(this.model);
    this.shadow.visible = false; // real shadows
    this.mixer = new THREE.AnimationMixer(this.model);
    this.clips = a.gltf.animations || [];
    this.current = null;
    this.currentName = null;
    this.mixer.addEventListener('finished', () => {
      const anim = this.asset.animations[this.currentName] || {};
      if (!anim.holdLast && !this.dead) this.play('idle');
    });
    this.pendingEvents = [];
    this._applyFacing();
    this.play('idle');
  }

  _clip(name) {
    const mapped = (this.asset.clips && this.asset.clips[name]) || name;
    return this.clips.find((c) => c.name === mapped) || null;
  }

  play(name, { loop, syncEvent = null, syncTime = 0 } = {}) {
    if (this.dead && name !== 'death') return;
    const available = {};
    for (const k of Object.keys(this.asset.animations)) if (this._clip(k)) available[k] = this.asset.animations[k];
    const resolved = this._clip(name) ? name : fallbackAnim(name, available);
    const clip = this._clip(resolved);
    if (!clip) return;
    const meta = this.asset.animations[resolved] || { fps: 30, events: {} };
    const action = this.mixer.clipAction(clip);
    const doLoop = loop ?? !!meta.loop;
    action.reset();
    action.setLoop(doLoop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
    action.clampWhenFinished = !doLoop;
    let rate = 1;
    if (syncEvent && syncTime > 0 && meta.events && meta.events[syncEvent] != null) rate = Math.min(4, Math.max(0.3, meta.events[syncEvent] / meta.fps / syncTime));
    action.timeScale = rate;
    if (this.current && this.current !== action) this.current.fadeOut(0.12);
    action.fadeIn(0.12).play();
    this.current = action;
    this.currentName = resolved;
    this.pendingEvents = Object.entries(meta.events || {}).map(([ev, fr]) => ({ ev, at: fr / meta.fps / rate }));
    this.animT = 0;
  }

  playCue(cueName, lead = 0) {
    const cue = this.asset.comboCues && this.asset.comboCues[cueName];
    if (!cue) return false;
    this.play(cue.anim, { syncEvent: cue.syncEvent, syncTime: Math.max(lead, 0.05) });
    return true;
  }

  _applyFacing() {
    if (this.model) this.model.rotation.y = Math.atan2(this.dirX, this.dirZ);
  }

  update(dt, data) {
    super.update(dt, data);
    if (!this.mixer) return;
    this.mixer.update(this.bodyDt);
    this.model.position.set(this.ox, this.lift, this.oz);
    this.model.scale.set(1 + this.sq, 1 - this.sq, 1 + this.sq).multiplyScalar((this.asset.scale || 1) * this.scaleMul);
    this.animT = (this.animT || 0) + dt;
    if (this.pendingEvents.length && this.onAnimEvent) {
      const due = this.pendingEvents.filter((e) => e.at <= this.animT);
      this.pendingEvents = this.pendingEvents.filter((e) => e.at > this.animT);
      for (const e of due) this.onAnimEvent(e.ev, this.currentName, this);
    }
    const f = this.flash;
    this.model.traverse((o) => {
      if (o.isMesh && o.material) {
        if (o.material.emissive) o.material.emissive.setScalar(f * 0.8);
        o.material.opacity = this.opacity;
      }
    });
  }
}
