/**
 * Damage / heal numbers as pooled DOM elements positioned over the canvas every
 * frame (crisp text at any zoom, cheap to style).
 */
const STYLES = {
  phys: { color: '#ffb36b' },
  magic: { color: '#c9a2ff' },
  true: { color: '#ffffff' },
  heal: { color: '#6ff0a4' },
  shield: { color: '#e3ecff' },
  combo: { color: '#ffe08a' },
  info: { color: '#f4ecd8' },
};

const LANES = [0, -34, 34, -66, 66];

export class FloatingText {
  constructor(container, renderer) {
    this.r = renderer;
    this.layer = document.createElement('div');
    this.layer.className = 'float-layer';
    container.appendChild(this.layer);
    this.items = [];
    this.pool = [];
    this.enabled = true; // settings: damage numbers on/off
  }

  /**
   * `key` + `amount` merge rapid hits on the same target (multi-wave skills, chains):
   * the live number adds up and pops again instead of stacking a second label.
   */
  spawn(worldPos, text, { kind = 'phys', crit = false, scale = 1, life = 0.95, key = null, amount = 0, suffix = '' } = {}) {
    if (!this.enabled && kind !== 'info') return;
    if (key) {
      const live = this.items.find((it) => it.key === key && it.age < 0.5);
      if (live) {
        live.amount += amount;
        live.crit = live.crit || crit;
        live.el.textContent = `${live.prefix}${Math.round(live.amount)}${live.crit ? '!' : suffix}`;
        if (crit) live.el.classList.add('crit');
        live.pos.copy(worldPos);
        live.age = 0.05;
        live.scale = Math.min(live.scale * 1.08, live.baseScale * 1.4);
        return;
      }
    }
    if (this.items.length > 80) this._recycle(this.items.shift());
    const el = this.pool.pop() || document.createElement('div');
    el.className = `float-num kind-${kind}${crit ? ' crit' : ''}`;
    el.textContent = text;
    el.style.color = (STYLES[kind] || STYLES.phys).color;
    el.style.opacity = '1';
    this.layer.appendChild(el);
    // numbers born close together take side lanes, so a flurry reads as several hits, not a smear
    const near = this.items.filter((it) => it.age < 0.4 && Math.abs(it.pos.x - worldPos.x) < 0.8 && Math.abs(it.pos.z - worldPos.z) < 0.8);
    const lane = LANES.find((x) => !near.some((it) => Math.abs(it.jitter - x) < 24)) ?? (Math.random() - 0.5) * 90;
    const jitter = lane + (Math.random() - 0.5) * 6;
    const sc = scale * (crit ? 1.35 : 1);
    const prefix = typeof text === 'string' && text.startsWith('+') ? '+' : '';
    this.items.push({ el, pos: worldPos.clone(), age: 0, life, jitter, scale: sc, baseScale: sc, key, amount, crit, prefix });
  }

  _recycle(it) {
    it.el.remove();
    this.pool.push(it.el);
  }

  update(dt) {
    const keep = [];
    // smaller boards get smaller numbers
    const fit = Math.min(1, Math.max(0.66, (this.r.pxPerUnit || 60) / 56));
    for (const it of this.items) {
      it.age += dt;
      if (it.age >= it.life) {
        this._recycle(it);
        continue;
      }
      const k = it.age / it.life;
      const s = this.r.worldToScreen(it.pos);
      const pop = k < 0.12 ? 0.6 + (k / 0.12) * 0.7 : 1.3 - Math.min(0.3, (k - 0.12) * 1.2);
      const rise = 46 * (1 - (1 - k) ** 2);
      it.el.style.transform = `translate(${s.x + it.jitter * fit}px, ${s.y - rise * fit}px) translate(-50%, -50%) scale(${pop * it.scale * fit})`;
      it.el.style.opacity = k > 0.7 ? `${1 - (k - 0.7) / 0.3}` : '1';
      keep.push(it);
    }
    this.items = keep;
  }

  clear() {
    for (const it of this.items) this._recycle(it);
    this.items = [];
  }
}
