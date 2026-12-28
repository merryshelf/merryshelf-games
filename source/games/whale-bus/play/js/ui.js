// Everything on the page that isn't the sky: buttons, bubbles, pins and tickets.
import { clamp } from './kit.js';
const $ = id => document.getElementById(id);

export const UI = {
  el: Object.fromEntries(['view', 'marks', 'stick', 'say', 'hud', 'leave', 'sound', 'book', 'count', 'spout', 'arc', 'sign', 'tip', 'lines', 'live', 'title', 'play', 'bar', 'sorry', 'end', 'stay', 'send', 'singbtn', 'tickets', 'list', 'again', 'close'].map(k => [k, $(k)])),
  pics: {}, marks: new Map(), saying: null, w: innerWidth, h: innerHeight,

  init(on) {
    this.on = on; const e = this.el;
    document.querySelectorAll('h1 span').forEach(s => { const t = s.textContent; s.textContent = ''; ($t.lang === 'hi' ? [t] : window.Intl && Intl.Segmenter ? Array.from(new Intl.Segmenter(document.documentElement.lang).segment(t), x => x.segment) : [...t]).forEach((l, i) => { const q = document.createElement('i'); q.textContent = q.dataset.l = l; q.style.setProperty('--i', i + (s.className === 'b' ? $t('Whale').length : 0)); s.append(q); }); });
    e.play.onclick = () => on.play(); e.sound.onclick = () => on.sound(); e.book.onclick = () => this.open(); e.close.onclick = () => this.shut(); e.stay.onclick = () => on.stay(); e.send.onclick = () => on.send(); e.singbtn.onclick = () => on.sing();
    e.tickets.addEventListener('pointerdown', q => { if (q.target === e.tickets) this.shut(); });
    e.again.onclick = () => { if (e.again.classList.contains('sure')) { this.shut(); on.again(); } else { e.again.classList.add('sure'); e.again.textContent = $t('Yes, start from the beginning'); } };
    e.spout.addEventListener('pointerdown', q => { q.preventDefault(); e.spout.classList.add('down'); on.spout(); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) e.spout.addEventListener(n, () => e.spout.classList.remove('down')); e.spout.addEventListener('click', q => { if (q.detail === 0) on.spout(); });
  },
  mode(m) { document.body.dataset.mode = m; const live = m === 'fly' || m === 'dock'; this.el.hud.inert = !(live || m === 'end'); this.el.end.inert = m !== 'end'; if (m !== 'load' && m !== 'title') this.el.title.inert = true; else this.el.title.inert = false; },
  progress(k) { this.el.bar.firstElementChild.style.width = 6 + k * 94 + '%'; },
  ready(text) { this.el.play.textContent = text; this.el.play.disabled = false; this.el.bar.hidden = true; },
  tell(t) { this.el.live.textContent = t; },
  sound(on) { this.el.sound.setAttribute('aria-pressed', on); this.el.sound.setAttribute('aria-label', on ? $t('Sound on') : $t('Sound off')); },
  count(n) { this.el.count.textContent = $t('{0} of 10', n); },
  meter(k) { this.el.arc.style.strokeDasharray = k * 100 + ' 100'; this.el.arc.style.opacity = k > 0 ? 1 : 0; this.el.spout.classList.toggle('full', k >= 1); },
  ask(on) { this.el.spout.classList.toggle('ask', on); },
  tip(html, wide) { const t = this.el.tip; if (html) { t.innerHTML = html; t.classList.toggle('wide', !!wide); } t.classList.toggle('on', !!html); },
  sign(name) { const s = this.el.sign; if (name) { s.lastElementChild.textContent = name; s.classList.add('on'); clearTimeout(this.st); this.st = setTimeout(() => s.classList.remove('on'), 2900); this.tell(name); } else s.classList.remove('on'); },
  line(t) { const l = this.el.lines; if (t) l.textContent = t; l.classList.toggle('on', !!t); if (t) this.tell(t); },
  stick(on, x, y, dx = 0, dy = 0) { const s = this.el.stick; s.classList.toggle('on', on); if (on) { s.style.transform = `translate(${x}px,${y}px)`; s.firstElementChild.style.transform = `translate(${dx * 46}px,${dy * 46}px)`; } },

  // a bank of cloud rolls up over the screen; f() happens while nobody can see
  curtain(f) { const w = document.getElementById('wipe'), still = matchMedia('(prefers-reduced-motion:reduce)').matches; w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); setTimeout(f, still ? 0 : 620); setTimeout(() => w.classList.remove('go'), 1500); },

  // a bubble that floats over whoever is talking; at() gives their place on the screen
  say(who, text, o = {}) { this.el.sign.classList.remove('on'); const s = this.el.say, p = s.children[1]; this.saying = { at: o.at, t: o.t ?? 1.3 + $t.len(text) * .055 }; p.textContent = text; s.children[2].textContent = o.small || ''; s.classList.toggle('pic', !!o.pic); if (o.pic) s.firstElementChild.src = o.pic; s.classList.remove('pop'); void s.offsetWidth; s.classList.add('on', 'pop'); this.size = null; this.tell(who + ': ' + text); },
  hush() { this.saying = null; this.el.say.classList.remove('on'); },
  bubble(dt) {
    const q = this.saying; if (!q) return; q.t -= dt; if (q.t <= 0) return this.hush(); const s = this.el.say, z = this.size || (this.size = [s.offsetWidth, s.offsetHeight]), a = q.at(); let [x, y, seen] = a; if (!seen) { x = this.w / 2; y = this.h * .3; } const l = clamp(x - z[0] / 2, 16, this.w - z[0] - 16), t = clamp(y - z[1] - 16, 70, this.h - z[1] - 150); s.style.transform = `translate(${l.toFixed(1)}px,${t.toFixed(1)}px)`; s.style.setProperty('--tail', clamp(x - l, 30, z[0] - 30) + 'px'); s.style.setProperty('transform-origin', clamp(x - l, 30, z[0] - 30) + 'px 100%');
  },

  // pins: [{ key, pic, who, x, y, on, angle, next, label }]
  pins(L) {
    for (const [k, b] of this.marks) if (!L.some(q => q.key === k)) { b.remove(); this.marks.delete(k); }
    for (const q of L) {
      let b = this.marks.get(q.key); if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'mark'; b.innerHTML = '<img alt=""><img class="who" alt="">'; b.children[0].src = q.pic; if (q.who) b.children[1].src = q.who; else b.children[1].remove(); b.setAttribute('aria-label', q.label); b.onclick = () => this.on.goto(q.key); this.el.marks.append(b); this.marks.set(q.key, b); }
      b.classList.toggle('next', !!q.next); b.classList.toggle('on', !!q.on); b.style.setProperty('--a', q.angle.toFixed(1) + 'deg'); b.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) scale(${q.s.toFixed(3)})`;
    }
  },

  tickets(rows) {
    this.el.list.replaceChildren(...rows.map(r => { const li = document.createElement('li'), b = document.createElement('button'), i = new Image(), s = document.createElement('span'), n = document.createElement('b'), e = document.createElement('em'); b.type = 'button'; b.className = 'tk'; i.src = r.pic; i.alt = ''; n.textContent = r.name; e.textContent = r.text; s.append(n, e); b.append(i, s); if (r.home) { const u = document.createElement('u'); u.textContent = $t('home'); b.append(u); b.setAttribute('aria-pressed', r.worn); b.onclick = () => this.on.wear(r.id); } else b.disabled = true; li.append(b); return li; }));
  },
  open() { this.back = document.activeElement; this.on.tickets(); this.el.again.classList.remove('sure'); this.el.again.textContent = $t('Start again'); this.el.tickets.hidden = false; this.el.close.focus({ preventScroll: true }); this.on.pause(true); },
  shut() { if (this.el.tickets.hidden) return; this.el.tickets.hidden = true; if (this.back) this.back.focus({ preventScroll: true }); this.on.pause(false); },
};
addEventListener('keydown', e => { // keep Tab inside the ticket book while it is open
  if (UI.el.tickets.hidden) return; if (e.key === 'Escape') { UI.shut(); return; } if (e.key !== 'Tab') return; const f = [...UI.el.tickets.querySelectorAll('button:not(:disabled)')], a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
});
