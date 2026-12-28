/* Shardcrown at Christmas. Loaded by main.js before the game starts, only while the Christmas switch is on.
   Always: snow on the title screen and light snow on every battlefield. Looks only: numbers, odds and fights are untouched.
   Secret: poke the crown on the title screen three times for a snowball fight. */
import { TIPS } from './data/lore.js';
import { VfxSystem } from './render/VfxSystem.js';
import { TerrainView } from './render/TerrainView.js';
const F = window.Festive; let snowballs = false;
TIPS.push('The crown on the title screen gets cold in December. Give it a few pokes.', 'Even the Hollow King owns a pair of mittens. Nobody has dared to mention it.');

const css = document.createElement('style');
css.textContent = `
.title-embers i{background:#fff;box-shadow:0 0 7px 1px rgba(210,228,255,.75);animation-direction:reverse}
.title-logo .crown-svg{pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent}
.title-logo .crown-svg.poke{animation:xpoke .32s}
@keyframes xpoke{30%{transform:rotate(-5deg) scale(.95)}70%{transform:rotate(4deg)}}
:root body #xmas-say{top:32vh!important}
[data-layout='compact'] #xmas-say{top:16px!important}
.x-hat{position:absolute;left:50%;top:0;width:min(84px,10vh);transform:translate(-58%,-47%) rotate(-7deg);pointer-events:none;animation:xhat .5s cubic-bezier(.3,1.6,.5,1)}
.x-hat svg{display:block;width:100%}
@keyframes xhat{from{transform:translate(-58%,-150%) rotate(-40deg);opacity:0}}
[data-layout='portrait'] .x-hat{width:56px}[data-layout='compact'] .x-hat{width:44px}
@media (prefers-reduced-motion:reduce){.x-hat,.title-logo .crown-svg.poke{animation:none}}`;
document.head.append(css);

/* light snow on the battlefields that have none of their own */
const setField = TerrainView.prototype.setField;
TerrainView.prototype.setField = async function (id) {
  const was = this.field; await setField.call(this, id);
  try { if (this.field === id && was !== id && this.plateMeta && !(this.plateMeta.motes || []).some(([k]) => k === 'snow')) this._motes('snow', this.r.lowPower ? 0.4 : 0.8); } catch (e) { console.warn(e); }
};

/* the snowball fight: every arrow and bolt is drawn as a snowball. Heroes who are thrown stay heroes */
const projectile = VfxSystem.prototype.projectile;
VfxSystem.prototype.projectile = function (id, kind, from, to, flight, o = {}) {
  if (!snowballs || kind === 'lysa') return projectile.call(this, id, kind, from, to, flight, o);
  const land = o.onArrive;
  return projectile.call(this, id, 'snowball', from, to, flight, { ...o, bend: 0, onArrive: (p) => { try { this.burst(p, { count: 9, color: 0xffffff, speed: 2.2, up: 1.4, size: 0.24, life: 0.55, gravity: 6, pool: 'smoke' }); } catch (e) { /* only snow */ } if (land) land(p); } });
};

function ring(up) {
  const a = window.shardcrown && window.shardcrown.audio, c = a && (a.ctx || a.context); if (!c || c.state !== 'running') return;
  const t = c.currentTime + 0.02; (up ? [76, 76, 76, 79, 72, 74, 76] : [76, 72]).forEach((n, i) => { const b = up ? [0, 1, 2, 4, 5, 6.5, 7][i] : i, s = t + b * 0.15; for (const [k, v] of [[1, 0.13], [2.76, 0.03]]) { const w = c.createOscillator(), g = c.createGain(); w.frequency.value = 440 * 2 ** ((n + 12 - 69) / 12) * k; g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.7); w.connect(g).connect(a.bus.ui); w.start(s); w.stop(s + 0.75); } });
}
let pokes = 0, last = 0;
document.addEventListener('click', F.safe((e) => {
  const crown = e.target.closest && e.target.closest('.title-logo .crown-svg'); if (!crown) return;
  const now = performance.now(); pokes = now - last < 2500 ? pokes + 1 : 1; last = now; crown.classList.remove('poke'); void crown.getBoundingClientRect(); crown.classList.add('poke');
  if (pokes < 3) return; pokes = 0; snowballs = !snowballs; const logo = crown.closest('.title-logo'), hat = logo.querySelector('.x-hat');
  if (snowballs) { const h = document.createElement('span'); h.className = 'x-hat'; h.innerHTML = F.HAT; logo.append(h); F.found('shardcrown', $t('Snowball fight! Start a battle and watch.')); } else { if (hat) hat.remove(); F.say($t('Snowball fight over')); }
  ring(snowballs);
}));
