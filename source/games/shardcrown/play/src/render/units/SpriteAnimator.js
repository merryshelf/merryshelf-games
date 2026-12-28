import { fallbackAnim } from '../../assets/layout.js';

/** A strike travels from the wind-up to the contact frame in at most this long (seconds). */
const SNAP = 0.1;

/**
 * Plays named animations from a sprite-sheet asset. Clips can be re-timed so a named
 * event frame (attack "hit", skill "cast", combo "release") lands exactly when the
 * simulation resolves it.
 *
 * Clips with a `wind` frame (full wind-up) are not stretched evenly, which would turn a slow
 * attack into slow motion: the approach to the wind-up fills the time there is, the wind-up is
 * held, the strike always snaps, and the follow-through plays at its natural speed.
 *
 * Each frame also says what to draw with it: `under`, the previous frame of a fast strike (a
 * smear), or `over` + `mix`, the next frame of a slow loop fading in (smooth breathing).
 */
export class SpriteAnimator {
  constructor(asset, onEvent = null) {
    this.asset = asset;
    this.onEvent = onEvent;
    this.anim = null;
    this.name = null;
    this.t = 0;
    this.rate = 1;
    this.frame = 0;
    this.loop = true;
    this.then = 'idle';
    this.fired = new Set();
    this.marks = null; // start time of every frame (clips with a wind-up)
    this.eventAt = 0; // when the synced event lands
    this.under = -1;
    this.over = -1;
    this.mix = 0;
    this.play('idle');
  }

  has(name) {
    return !!this.asset.animations[name];
  }

  /** Mid-swing: the event the simulation is waiting for has not landed yet. */
  get committed() {
    return this.eventAt > 0 && this.t < this.eventAt;
  }

  play(name, { loop, rate = 1, syncEvent = null, syncTime = 0, then = 'idle', startFrame = 0, period = 0 } = {}) {
    const anims = this.asset.animations;
    const resolved = fallbackAnim(name, anims);
    const a = anims[resolved];
    if (!a) return;
    this.marks = null;
    this.eventAt = 0;
    const synced = syncEvent && syncTime > 0 && a.events && a.events[syncEvent] != null;
    if (a.wind != null && !startFrame) {
      const hit = Object.values(a.events || {})[0] ?? a.wind + 1;
      this.marks = this._strikeMarks(a, hit, synced ? syncTime : hit / a.fps, period);
      if (synced) this.eventAt = syncTime;
      rate = 1;
    } else if (synced) {
      const natural = (a.events[syncEvent] - startFrame) / a.fps;
      rate = Math.min(4, Math.max(0.3, natural / syncTime));
      this.eventAt = syncTime * rate + startFrame / a.fps;
    }
    this.anim = a;
    this.name = resolved;
    this.t = startFrame / a.fps;
    this.rate = rate;
    this.loop = loop ?? !!a.loop;
    this.then = then;
    this.fired = new Set();
    this.frame = startFrame;
    this.under = this.over = -1;
  }

  /** Frame start times: wind-up over [0, T - snap), strike over [T - snap, T), then natural speed. */
  _strikeMarks(a, hit, T, period) {
    const snap = Math.min(SNAP, T * 0.45);
    const lead = T - snap;
    const m = [];
    // the last quarter of the lead is spent holding the full wind-up
    for (let i = 0; i <= a.wind; i++) m.push(lead * 0.75 * (i / Math.max(1, a.wind)) ** 0.85);
    const n = hit - a.wind; // frames in the air, contact included
    for (let i = 1; i < n; i++) m.push(lead + (snap * (i - 1)) / Math.max(1, n - 1));
    m.push(T);
    // contact is held a touch longer; on fast attackers the recovery is hurried to fit the period
    const rest = a.frames - hit;
    let step = 1 / a.fps;
    if (period > T) step = Math.min(step, ((period - T) * 0.95) / rest);
    for (let i = 1; i <= rest; i++) m.push(T + step * (i + 0.25));
    this.snapFrom = a.wind + 1;
    this.snapTo = hit;
    return m; // one more entry than there are frames: the end of the clip
  }

  _frameAt(t) {
    const m = this.marks;
    let i = Math.min(this.frame, m.length - 1);
    if (m[i] > t) i = 0;
    while (i + 1 < m.length && m[i + 1] <= t) i++;
    return i;
  }

  update(dt) {
    const a = this.anim;
    if (!a) return;
    this.t += dt * this.rate;
    let f = this.marks ? this._frameAt(this.t) : this.t * a.fps;
    if (f >= a.frames) {
      if (this.loop) {
        this.t %= a.frames / a.fps;
        f = this.t * a.fps;
        this.fired.clear();
      } else if (a.holdLast) f = a.frames - 0.001;
      else if (this.then) {
        this.play(this.then);
        return;
      } else f = a.frames - 0.001;
    }
    this.frame = Math.floor(f);
    this.under = this.marks && this.frame >= this.snapFrom && this.frame <= this.snapTo ? this.frame - 1 : -1;
    if (this.loop && a.rects && a.fps <= 10) {
      this.over = (this.frame + 1) % a.frames;
      this.mix = f - this.frame;
    } else this.over = -1;
    if (a.events && this.onEvent) {
      for (const [ev, fr] of Object.entries(a.events)) {
        if (!this.fired.has(ev) && f >= fr) {
          this.fired.add(ev);
          this.onEvent(ev, this.name);
        }
      }
    }
  }

  /**
   * One frame of `view`: UV rectangle (u0, v0, du, dv; v bottom-up for flipY textures) into `uv`, and
   * the frame's box inside the logical frame (x, y, w, h in frame pixels, y down) into `box`.
   * Grid sheets fill the whole cell; trimmed atlases carry one rect per frame and view.
   */
  frameRect(uv, box, view = this.asset.views.front, frame = this.frame) {
    const s = this.asset;
    const a = this.anim;
    const rects = view.frames[this.name];
    const r = rects && rects[Math.min(frame, rects.length - 1)];
    if (r) {
      uv.set(r[0] / view.width, 1 - (r[1] + r[3]) / view.height, r[2] / view.width, r[3] / view.height);
      box.x = r[4];
      box.y = r[5];
      box.w = r[2];
      box.h = r[3];
      return;
    }
    const du = s.frameWidth / view.width;
    const dv = s.frameHeight / view.height;
    uv.set(frame * du, 1 - (a.row + 1) * dv, du, dv);
    box.x = 0;
    box.y = 0;
    box.w = s.frameWidth;
    box.h = s.frameHeight;
  }
}
