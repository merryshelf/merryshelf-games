/** Screen shake (trauma model), directional kicks and zoom punches, on top of the fixed camera pose. */
export class CameraRig {
  constructor(renderer) {
    this.r = renderer;
    this.trauma = 0;
    this.kick = { x: 0, y: 0 };
    this.zoom = 0;
    this.t = 0;
    this.enabled = true;
  }

  shake(strength = 0.2) {
    this.trauma = Math.min(1, this.trauma + strength);
  }

  punch(x = 0, y = -0.15) {
    this.kick.x += x;
    this.kick.y += y;
  }

  /** Lean in for a moment (0.06 = 6 % closer). */
  zoomPunch(k = 0.05) {
    if (this.enabled) this.zoom = Math.max(this.zoom, k);
  }

  update(realDt) {
    this.t += realDt;
    this.trauma = Math.max(0, this.trauma - realDt * 1.6);
    const k = Math.exp(-realDt * 14);
    this.kick.x *= k;
    this.kick.y *= k;
    const amp = this.enabled ? this.trauma * this.trauma * 0.45 : 0;
    const t = this.t * 38;
    const ox = amp * (Math.sin(t * 1.1) + Math.sin(t * 2.3 + 1.7) * 0.5) + this.kick.x;
    const oy = amp * (Math.sin(t * 1.3 + 0.4) + Math.sin(t * 2.9 + 2.1) * 0.5) + this.kick.y;
    const cam = this.r.camera;
    if (this.zoom > 0 || cam.zoom !== 1) {
      this.zoom = this.zoom < 0.0005 ? 0 : this.zoom * Math.exp(-realDt * 3.2);
      cam.zoom = 1 + this.zoom;
      cam.updateProjectionMatrix();
    }
    cam.position.copy(this.r.basePosition).addScaledVector(this.r.right, ox).addScaledVector(this.r.up, oy);
  }
}
