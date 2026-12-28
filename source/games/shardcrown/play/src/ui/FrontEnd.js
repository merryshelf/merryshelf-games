import { HEROES, HUSK, HOLLOW_KING, heroDef, FACTIONS, CLASSES, COST_COLORS, STAR_MULT, skillText } from '../data/heroes.js';
import { TRAITS } from '../data/traits.js';
import { OATHBONDS } from '../data/oathbonds.js';
import { LORE, FACTION_LORE, WORLD, TIPS } from '../data/lore.js';
import { RunSave, Records } from '../game/Settings.js';
import { ACTS } from '../data/acts.js';
import { TRIALS } from '../data/trials.js';
import { DRAFTS, SHARDS, SHARD_TIERS, shardText } from '../data/shards.js';
import { el, esc, gem } from './html.js';


/** The Shardcrown emblem: a crown of crystal shards, one breaking away. Inline SVG, crisp at any size. */
export const CROWN_SVG = `<svg class="crown-svg" viewBox="0 0 220 150" aria-hidden="true">
  <defs>
    <linearGradient id="scShard" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fffbe9"/><stop offset="0.45" stop-color="#f2d58c"/><stop offset="1" stop-color="#9c7a3a"/>
    </linearGradient>
    <linearGradient id="scShardL" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.85"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="scBand" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6dc93"/><stop offset="0.5" stop-color="#c79a45"/><stop offset="1" stop-color="#6e4f1d"/>
    </linearGradient>
    <radialGradient id="scGem" cx="0.35" cy="0.35" r="0.7">
      <stop offset="0" stop-color="#ffd8f0"/><stop offset="0.5" stop-color="#b04ad8"/><stop offset="1" stop-color="#3a0f58"/>
    </radialGradient>
    <filter id="scGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <g filter="url(#scGlow)">
    <path d="M110 8 L126 66 L110 102 L94 66 Z" fill="url(#scShard)" stroke="#5a3e12" stroke-width="2"/>
    <path d="M110 8 L110 102 L94 66 Z" fill="url(#scShardL)"/>
    <path d="M66 36 L84 80 L72 104 L54 82 Z" fill="url(#scShard)" stroke="#5a3e12" stroke-width="2"/>
    <path d="M154 36 L166 82 L148 104 L136 80 Z" fill="url(#scShard)" stroke="#5a3e12" stroke-width="2"/>
    <path d="M36 62 L50 90 L42 106 L28 92 Z" fill="url(#scShard)" stroke="#5a3e12" stroke-width="2"/>
    <g class="crown-loose"><path d="M188 40 L198 64 L190 76 L178 64 Z" fill="url(#scShard)" stroke="#5a3e12" stroke-width="2" transform="rotate(16 188 58)"/></g>
    <path d="M24 104 L196 104 L184 132 L36 132 Z" fill="url(#scBand)" stroke="#4a3210" stroke-width="2.5"/>
    <path d="M30 110 L190 110" stroke="#fff3c8" stroke-opacity="0.6" stroke-width="2"/>
    <circle cx="110" cy="118" r="8" fill="url(#scGem)" stroke="#3a2608" stroke-width="2"/>
    <circle cx="70" cy="118" r="5" fill="url(#scGem)" stroke="#3a2608" stroke-width="1.5"/>
    <circle cx="150" cy="118" r="5" fill="url(#scGem)" stroke="#3a2608" stroke-width="1.5"/>
  </g>
</svg>`;

const STAT_ROWS = [
  ['hp', 'Health', (s, k) => Math.round(s.hp * STAR_MULT[k])],
  ['ad', 'Attack', (s, k) => Math.round(s.ad * STAR_MULT[k])],
  ['as', 'Attack speed', (s) => s.as.toFixed(2)],
  ['range', 'Range', (s) => (s.range > 1 ? $t('{0} hexes', s.range) : $t('Melee'))],
  ['armor', 'Armor', (s) => s.armor],
  ['mr', 'Magic resist', (s) => s.mr],
  ['mana', 'Mana', (s) => (s.manaMax ? `${s.mana} / ${s.manaMax}` : '—')],
];

/** Plays a hero's baked sprite animations on a 2D canvas (the Codex "In battle" preview). */
class SpritePreview {
  constructor(canvas) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d');
    this.asset = null;
    this.anim = 'idle';
    this.t = 0;
    this.hold = 0;
  }

  set(asset, anim = 'idle') {
    this.asset = asset;
    this.anim = asset && asset.animations[anim] ? anim : 'idle';
    this.t = 0;
    this.hold = 0;
    if (asset) this.box = this._extents(asset);
  }

  /** The part of the frame cell that any pose of any animation touches. */
  _extents(A) {
    const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    for (const a of Object.values(A.animations)) {
      for (const r of a.rects || []) {
        if (!r) continue;
        b.x0 = Math.min(b.x0, r[4]);
        b.y0 = Math.min(b.y0, r[5]);
        b.x1 = Math.max(b.x1, r[4] + r[2]);
        b.y1 = Math.max(b.y1, r[5] + r[3]);
      }
    }
    return b.x1 > b.x0 ? b : { x0: 0, y0: 0, x1: A.frameWidth, y1: A.frameHeight };
  }

  frame() {
    const a = this.asset.animations[this.anim];
    const n = a.frames || (a.rects ? a.rects.length : 1);
    const f = Math.floor(this.t * (a.fps || 10));
    if (a.loop) return f % n;
    if (f >= n) {
      // play once, rest on the last frame, then again
      this.hold += 1;
      if (this.t * (a.fps || 10) > n + 6) this.t = 0;
      return n - 1;
    }
    return f;
  }

  draw(dt) {
    const A = this.asset;
    const c = this.c;
    const ctx = this.ctx;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.round(c.clientWidth * dpr);
    const H = Math.round(c.clientHeight * dpr);
    if (!W || !H) return;
    if (c.width !== W || c.height !== H) {
      c.width = W;
      c.height = H;
    }
    ctx.clearRect(0, 0, W, H);
    if (!A || !A.image) return;
    this.t += dt;
    const a = A.animations[this.anim];
    if (!a) return;
    const i = this.frame();
    const fw = A.frameWidth;
    const fh = A.frameHeight;
    // frame the hero, not the cell: as large as the widest and tallest pose of any move allows
    const b = this.box;
    const k = Math.min(H / (b.y1 - b.y0), W / (b.x1 - b.x0));
    const ox = W / 2 - ((b.x0 + b.x1) / 2) * k;
    const oy = H - b.y1 * k;
    ctx.imageSmoothingQuality = 'high';
    if (a.rects) {
      const r = a.rects[i];
      if (!r) return;
      const s = A.image.width / A.width; // phones load a smaller atlas of the same layout
      ctx.drawImage(A.image, r[0] * s, r[1] * s, r[2] * s, r[3] * s, ox + r[4] * k, oy + r[5] * k, r[2] * k, r[3] * k);
    } else {
      const s = A.image.width / A.width;
      ctx.drawImage(A.image, i * fw * s, a.row * fh * s, fw * s, fh * s, ox, oy, fw * k, fh * k);
    }
  }
}

/**
 * Front end: title screen (key art, menu, tips), Hero Codex and Settings.
 * Lives inside the UI root above the board; the title state shows and hides it.
 */
export class FrontEnd {
  constructor(game) {
    this.g = game;
    this.root = game.ui.root;
    this._buildTitle();
    this._buildCodex();
    this._buildSettings();
    this.preview = null;
    this._raf = null;
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!this.settingsEl.classList.contains('hidden')) this.closeSettings();
      else if (!this.codexEl.classList.contains('hidden')) this.closeCodex();
    });
  }

  get modalOpen() {
    return !this.codexEl.classList.contains('hidden') || !this.settingsEl.classList.contains('hidden');
  }

  // ================================================================== title
  _buildTitle() {
    const t = el('div', 'title-screen hidden');
    const embers = Array.from({ length: 26 }, () => {
      const s = (2 + Math.random() * 4).toFixed(1);
      return `<i style="left:${(Math.random() * 100).toFixed(1)}%;width:${s}px;height:${s}px;animation-duration:${(7 + Math.random() * 9).toFixed(1)}s;animation-delay:-${(Math.random() * 14).toFixed(1)}s;--dx:${((Math.random() - 0.5) * 120).toFixed(0)}px"></i>`;
    }).join('');
    t.innerHTML = `
      <div class="title-sky"><div class="title-rays"></div></div>
      <div class="title-embers">${embers}</div>
      <div class="title-art"><img src="assets/ui/keyart.webp" alt="" draggable="false"></div>
      <div class="title-logo">
        ${CROWN_SVG}
        <h1 class="title-word">SHARDCROWN</h1>
        <div class="title-sub"><span></span>Warhex<span></span></div>
        <div class="title-record hidden"></div>
      </div>
      <nav class="title-menu">
        <button class="tbtn primary continue hidden" data-act="continue" data-sfx="ui_open"><b>${$t('Continue')}</b><small></small></button>
        <button class="tbtn primary new" data-act="new" data-sfx="ui_open"><b>${$t('New Run')}</b><small>${$t('Four acts. Four bosses. One Crown.')}</small></button>
        <div class="trial-pick hidden"><button data-act="trial-" aria-label="${$t('Easier trial')}">‹</button><div><b></b><small></small></div><button data-act="trial+" aria-label="${$t('Harder trial')}">›</button></div>
        <div class="title-row">
          <button class="tbtn" data-act="demo"><b>${$t('Showcase')}</b></button>
          <button class="tbtn" data-act="codex"><b>${$t('Codex')}</b></button>
          <button class="tbtn" data-act="settings"><b>${$t('Settings')}</b></button>
          <button class="tbtn" data-act="help"><b>${$t('How to Play')}</b></button>
        </div>
      </nav>
      <div class="title-tip"><span class="tip-k">${$t('Tip')}</span><span class="tip-t"></span></div>
      <div class="title-foot">${$t('An original auto-battler · Heroes and battlefields modelled in Blender · v2.0')}</div>`;
    this.root.appendChild(t);
    this.titleEl = t;
    t.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      this.titleAction(b.dataset.act, b);
    });
    this._tipI = Math.floor(Math.random() * TIPS.length);
  }

  showTitle() {
    const save = RunSave.load();
    const cont = this.titleEl.querySelector('.continue');
    const nu = this.titleEl.querySelector('.new');
    cont.classList.toggle('hidden', !save);
    nu.classList.remove('confirm');
    nu.querySelector('b').textContent = $t('New Run');
    nu.querySelector('small').textContent = $t('Four acts. Four bosses. One Crown.');
    if (save) {
      const p = save.player;
      cont.querySelector('small').textContent = `${p.trial ? `${$t('Trial {0}', TRIALS[p.trial].numeral)} · ` : ''}${$t('Round {0} · {1} health · {2} gold', p.round, p.hp, p.gold)}`;
    }
    this._renderTrial();
    clearTimeout(this._hideT); // a quick return must not be hidden by the previous exit's fade
    this.titleEl.classList.remove('hidden', 'leaving');
    this._nextTip(true);
    clearInterval(this._tipTimer);
    this._tipTimer = setInterval(() => this._nextTip(), 7000);
  }

  /** The Crown Trial picker appears once the Hollow King has fallen; records show after the first run. */
  _renderTrial() {
    const r = Records.get();
    const pick = this.titleEl.querySelector('.trial-pick');
    pick.classList.toggle('hidden', !r.trial);
    const t = TRIALS[r.chosen];
    pick.classList.toggle('hot', r.chosen > 0);
    pick.querySelector('b').textContent = r.chosen ? `${$t('Crown Trial {0}', t.numeral)} · ${t.name}` : t.name;
    pick.querySelector('small').textContent = r.chosen > 1 ? `${t.text} ${$t('Earlier trials apply too.')}` : t.text;
    pick.querySelector('[data-act="trial-"]').disabled = r.chosen <= 0;
    pick.querySelector('[data-act="trial+"]').disabled = r.chosen >= r.trial;
    const rec = this.titleEl.querySelector('.title-record');
    rec.classList.toggle('hidden', !r.runs);
    rec.innerHTML = `<span>${$t(r.runs === 1 ? '<b>{0}</b> march' : '<b>{0}</b> marches', r.runs)}</span><span>${$t(r.wins === 1 ? '<b>{0}</b> crown' : '<b>{0}</b> crowns', r.wins)}</span><span>${$t('furthest round <b>{0}</b>', r.best)}</span>`;
  }

  hideTitle() {
    clearInterval(this._tipTimer);
    if (this.titleEl.classList.contains('hidden')) return;
    this.titleEl.classList.add('leaving');
    clearTimeout(this._hideT);
    this._hideT = setTimeout(() => this.titleEl.classList.add('hidden'), 650);
  }

  _nextTip(now = false) {
    const tip = this.titleEl.querySelector('.title-tip');
    const set = () => {
      this._tipI = (this._tipI + 1) % TIPS.length;
      // keyboard tips mean nothing on a touch screen
      const touch = window.matchMedia('(pointer: coarse)').matches;
      for (let i = 0; i < TIPS.length && touch && /Press |Space/.test(TIPS[this._tipI]); i++) this._tipI = (this._tipI + 1) % TIPS.length;
      tip.querySelector('.tip-t').textContent = $t(TIPS[this._tipI]);
      tip.classList.remove('out');
    };
    if (now) return set();
    tip.classList.add('out');
    setTimeout(set, 400);
  }

  titleAction(act, btn) {
    const g = this.g;
    if (act === 'continue') {
      const save = RunSave.load();
      if (save && g.restore(save)) return;
      g.ui.toast($t('That saved run could not be loaded'), 'bad');
    } else if (act === 'new') {
      if (RunSave.load() && !btn.classList.contains('confirm')) {
        btn.classList.add('confirm');
        btn.querySelector('b').textContent = $t('Abandon saved run?');
        btn.querySelector('small').textContent = $t('Click again to start over');
        return;
      }
      g.newRun();
    } else if (act === 'demo') g.startDemo();
    else if (act === 'trial-' || act === 'trial+') {
      const r = Records.get();
      Records.set({ chosen: Math.max(0, Math.min(r.trial, r.chosen + (act === 'trial+' ? 1 : -1))) });
      this._renderTrial();
    } else if (act === 'codex') this.openCodex();
    else if (act === 'settings') this.openSettings();
    else if (act === 'help') g.ui.toggleHelp(true);
  }

  // ================================================================== codex
  _roster() {
    return [...Object.values(HEROES).sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name)), HUSK, HOLLOW_KING];
  }

  _buildCodex() {
    const c = el('div', 'overlay codex hidden');
    c.innerHTML = `<div class="codex-panel panel">
      <header class="codex-head">
        <div><div class="codex-kicker">${esc(WORLD.title)}</div><h2>${$t('Codex')}</h2></div>
        <div class="codex-filters">
          <button class="chip on" data-f="all">${$t('All')}</button>
          ${Object.values(FACTIONS).map((f) => `<button class="chip" data-f="${f.id}" style="--fc:${f.color}"><span>${f.glyph}</span>${esc(f.short)}</button>`).join('')}
          <button class="chip shards" data-f="shards" style="--fc:#c9a2ff"><span>◆</span>${$t('Crown Shards')}</button>
        </div>
        <button class="btn small close" data-sfx="ui_close" aria-label="${$t('Close')}">✕</button>
      </header>
      <div class="codex-body">
        <div class="codex-list"></div>
        <div class="codex-detail"></div>
      </div>
    </div>`;
    this.root.appendChild(c);
    this.codexEl = c;
    this.listEl = c.querySelector('.codex-list');
    this.detailEl = c.querySelector('.codex-detail');
    this.codexFilter = 'all';
    this.codexStar = 1;
    c.addEventListener('click', (e) => {
      if (e.target === c || e.target.closest('.close')) return this.closeCodex();
      const f = e.target.closest('[data-f]');
      if (f) {
        this.codexFilter = f.dataset.f;
        c.querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === f));
        this._renderList();
        if (this.codexFilter === 'shards') this.showShard(this.codexShard);
        else if (this.detailEl.dataset.kind === 'shard') this.showHero(this.codexHero);
        return;
      }
      const sh = e.target.closest('[data-relic]');
      if (sh) return this.showShard(sh.dataset.relic);
      const h = e.target.closest('[data-hero]');
      if (h) return this.showHero(h.dataset.hero);
      const s = e.target.closest('[data-star]');
      if (s) {
        this.codexStar = Number(s.dataset.star);
        return this.showHero(this.codexHero, true);
      }
      const a = e.target.closest('[data-anim]');
      if (a && this.preview) {
        this.preview.set(this.g.assets.unit(this.codexHero), a.dataset.anim);
        this.detailEl.querySelectorAll('[data-anim]').forEach((x) => x.classList.toggle('on', x === a));
      }
    });
  }

  /** Per-star values of every skill number that grows with stars, e.g. "Damage 200 / 280 / 400". */
  _scaling(d, star) {
    const rows = Object.entries(d.skill.values)
      .filter(([, v]) => Array.isArray(v) && new Set(v).size > 1)
      .map(([k, v]) => {
        const pct = new RegExp(`\\{${k}%\\}`).test(d.skill.text);
        const fmt = (x) => (pct ? `${Math.round(x * 100)}%` : x);
        const label = k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
        return `<div><small>${esc($t(label))}</small>${v.map((x, i) => `<span class="${i + 1 === star ? 'on' : ''}">${fmt(x)}</span>`).join('<i>/</i>')}</div>`;
      });
    return rows.length ? `<div class="cd-scale">${rows.join('')}</div>` : '';
  }

  _renderList() {
    const g = this.g;
    this.listEl.classList.toggle('relics', this.codexFilter === 'shards');
    if (this.codexFilter === 'shards') {
      this.listEl.innerHTML = Object.entries(SHARD_TIERS)
        .map(([tier, t]) => {
          const mine = Object.values(SHARDS).filter((s) => s.tier === Number(tier));
          return `<div class="relic-tier" style="--tc:${t.color}">${esc(t.names)}</div>${mine
            .map((s) => `<button class="relic-card${s.id === this.codexShard ? ' on' : ''}" data-relic="${s.id}" style="--tc:${t.color};--hue:${s.hue}">${gem(s)}<span>${esc(s.name)}</span></button>`)
            .join('')}`;
        })
        .join('');
      return;
    }
    this.listEl.innerHTML = this._roster()
      .filter((d) => this.codexFilter === 'all' || d.faction === this.codexFilter)
      .map((d) => {
        const f = FACTIONS[d.faction];
        return `<button class="codex-card${d.id === this.codexHero ? ' on' : ''}" data-hero="${d.id}" style="--cc:${COST_COLORS[d.cost] || '#777'};--fc:${f.color}">
          <img src="${g.assets.portraitURL(d.id)}" alt="" draggable="false">
          <span class="cc-cost">${d.boss ? '♛' : d.cost || '—'}</span>
          <span class="cc-name">${esc(d.short)}</span>
        </button>`;
      })
      .join('');
  }

  openCodex(heroId = null) {
    if (heroId && this.codexFilter !== 'all') this.codexEl.querySelector('[data-f=all]').click();
    this.codexEl.classList.remove('hidden');
    this.codexHero = heroId || this.codexHero || 'brannoc';
    this._renderList();
    if (this.codexFilter === 'shards') this.showShard(this.codexShard);
    else this.showHero(this.codexHero);
    this.listEl.querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    this._startPreview();
  }

  closeCodex() {
    this.codexEl.classList.add('hidden');
    cancelAnimationFrame(this._raf);
    this._raf = null;
  }

  _startPreview() {
    cancelAnimationFrame(this._raf);
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (this.preview) this.preview.draw(dt);
      this._raf = requestAnimationFrame(loop);
    };
    this._raf = requestAnimationFrame(loop);
  }

  showHero(id, keepScroll = false) {
    const g = this.g;
    const d = heroDef(id);
    if (!d) return;
    this.codexHero = id;
    this.detailEl.dataset.kind = 'hero';
    this.listEl.querySelectorAll('.codex-card').forEach((x) => x.classList.toggle('on', x.dataset.hero === id));
    const star = this.codexStar;
    const f = FACTIONS[d.faction];
    const lore = LORE[id] || { quote: '', bio: '' };
    const cls = (d.classes || []).map((c) => CLASSES[c]).filter(Boolean);
    const unit = g.assets.unit(id);
    const hasArt = unit && !unit.placeholder;
    const skill = d.skill
      ? `<div class="cd-skill">
          <div class="cd-skill-head"><span class="cd-skill-ico" style="--fc:${f.color}">${CLASSES[d.classes[0]]?.glyph || d.glyph}</span>
            <div><small>${$t('Skill')}${d.stats.manaMax ? ` · ${$t('{0} mana', d.stats.manaMax)}` : ''}</small><b>${esc(d.skill.name)}</b></div></div>
          <p>${esc(skillText(d, star)).replace(/(\d+(?:\.\d+)?%?)/g, '<em>$1</em>')}</p>
          ${this._scaling(d, star)}
        </div>`
      : `<div class="cd-skill"><p class="dim">${$t('No skill: Husks simply claw at whatever is nearest.')}</p></div>`;
    const bonds = (d.oathbonds || [])
      .map((b) => OATHBONDS[b])
      .filter(Boolean)
      .map((b) => {
        const faces = b.members.map((m) => `<img src="${g.assets.portraitURL(m.hero)}" title="${esc(heroDef(m.hero).name)}" alt="">`).join('<i>+</i>');
        return `<div class="cd-bond" style="--c1:${b.colors[0]};--c2:${b.colors[1]}">
          <div class="cd-bond-faces">${faces}</div>
          <div><small>${$t('Oathbond')}</small><b>${esc(b.name)}</b><p>${esc(b.summary)}</p><p class="dim">${esc(b.condition)}</p></div></div>`;
      })
      .join('');
    const traits = [d.faction, ...(d.classes || [])]
      .map((t) => TRAITS[t])
      .filter(Boolean)
      .map((t) => `<div class="cd-trait"><b>${esc(t.name)}</b> <span class="dim">(${t.tiers.join(' / ')})</span><br>${t.text.map(esc).join('<br>')}</div>`)
      .join('');
    const anims = hasArt
      ? ['idle', 'walk', 'attack', 'skill', 'death', ...Object.keys(unit.animations).filter((n) => n.startsWith('combo_'))]
          .filter((n) => unit.animations[n])
          .map((n, i) => `<button class="chip${i === 0 ? ' on' : ''}" data-anim="${n}">${esc($t(n.replace('combo_', '').replace(/_/g, ' ')))}</button>`)
          .join('')
      : '';
    this.detailEl.innerHTML = `
      <div class="cd-art" style="--fc:${f.color};--fd:${f.dark}">
        <div class="cd-glyph">${f.glyph}</div>
        ${hasArt ? `<img class="cd-hero" src="assets/ui/codex/${id}.webp" alt="${esc(d.name)}" draggable="false" onerror="this.style.display='none'">` : `<img class="cd-hero cd-placeholder" src="${g.assets.portraitURL(id)}" alt="" draggable="false">`}
        <div class="cd-faction"><span>${f.glyph}</span>${esc(f.name)}</div>
      </div>
      <div class="cd-info">
        <div class="cd-title-row">
          <div><h3>${esc(d.name)}</h3><div class="cd-sub">${esc(d.title)} · ${esc(d.role)}</div></div>
          ${d.cost && !d.boss ? `<div class="cd-cost" style="--cc:${COST_COLORS[d.cost]}"><b>${d.cost}</b><small>${$t('gold')}</small></div>` : ''}
        </div>
        <div class="cd-badges">
          <span class="badge" style="--fc:${f.color}">${f.glyph} ${esc(f.short)}</span>
          ${cls.map((c) => `<span class="badge">${c.glyph} ${esc(c.name)}</span>`).join('')}
        </div>
        ${lore.quote ? `<blockquote>${$t('“{0}”', esc(lore.quote))}</blockquote>` : ''}
        <p class="cd-bio">${esc(lore.bio)}</p>
        ${hasArt ? `<div class="cd-preview"><canvas></canvas><div class="cd-anims">${anims}</div></div>` : ''}
        <div class="cd-stars">${d.summon || d.boss ? '' : [1, 2, 3].map((s) => `<button class="chip${s === star ? ' on' : ''}" data-star="${s}">${'★'.repeat(s)}</button>`).join('')}</div>
        <div class="cd-stats">${STAT_ROWS.map(([k, label, fn]) => `<div><small>${$t(label)}</small><b>${fn(d.stats, star - 1)}</b></div>`).join('')}</div>
        ${skill}
        ${bonds}
        ${traits ? `<div class="cd-traits">${traits}</div>` : ''}
        <p class="cd-faction-lore dim">${esc(FACTION_LORE[d.faction] || '')}</p>
      </div>`;
    if (!keepScroll) this.detailEl.scrollTop = 0;
    const cv = this.detailEl.querySelector('.cd-preview canvas');
    if (cv) {
      this.preview = new SpritePreview(cv);
      this.preview.set(unit, 'idle');
    } else this.preview = null;
  }

  showShard(id = null) {
    const s = SHARDS[id] || Object.values(SHARDS)[0];
    const t = SHARD_TIERS[s.tier];
    this.codexShard = s.id;
    this.preview = null;
    this.detailEl.dataset.kind = 'shard';
    this.listEl.querySelectorAll('.relic-card').forEach((x) => x.classList.toggle('on', x.dataset.relic === s.id));
    // text whose numbers grow with the act gets one line per act
    const texts = ACTS.map((a) => shardText(s, a.id));
    const grows = new Set(texts).size > 1;
    this.detailEl.innerHTML = `<div class="relic-detail" style="--tc:${t.color};--hue:${s.hue}">
      ${gem(s, 'big')}
      <div class="sc-tier">${esc(t.name)}</div>
      <h3>${esc(s.name)}</h3>
      <p class="relic-text">${esc(texts[0])}</p>
      ${grows ? `<div class="relic-acts"><small>${$t('Grows with every act')}</small>${ACTS.map((a, i) => `<div style="--ac:${a.color}"><b>${a.numeral}</b><span>${esc(texts[i])}</span></div>`).join('')}</div>` : ''}
      <p class="dim">${$t('Shards are offered after rounds {0} and {1}. Each lasts for the whole run.', Object.keys(DRAFTS).slice(0, -1).join($t.cjk && $t.lang !== 'ko' ? '、' : ', '), Object.keys(DRAFTS).pop())}</p>
    </div>`;
    this.detailEl.scrollTop = 0;
  }

  // ================================================================== settings
  _buildSettings() {
    const s = el('div', 'overlay settings hidden');
    this.root.appendChild(s);
    this.settingsEl = s;
    s.addEventListener('click', (e) => {
      if (e.target === s || e.target.closest('.close')) return this.closeSettings();
      const b = e.target.closest('[data-set]');
      if (b) {
        const [k, v] = b.dataset.set.split(':');
        const val = v === 'true' ? true : v === 'false' ? false : v;
        if (k === 'muted') this.g.audio.set('muted', val);
        else this.g.settings.set(k, val, this.g);
        this._renderSettings();
      }
      if (e.target.closest('.to-title')) {
        this.closeSettings();
        this.g.toTitle();
      }
    });
    s.addEventListener('input', (e) => {
      const r = e.target.closest('input[type=range]');
      if (!r) return;
      this.g.audio.set(r.dataset.vol, Number(r.value) / 100);
      r.nextElementSibling.textContent = r.value;
    });
    s.addEventListener('change', (e) => {
      const r = e.target.closest('input[type=range]');
      if (r && (r.dataset.vol === 'sfx' || r.dataset.vol === 'ui')) this.g.audio.play(r.dataset.vol === 'sfx' ? 'hit_blade' : 'ui_click', { force: true });
    });
  }

  _renderSettings() {
    const a = this.g.audio.settings || {};
    const st = this.g.settings.values;
    const vol = (k, label) => {
      const v = Math.round((a[k] ?? 0.8) * 100);
      return `<label class="set-row"><span>${$t(label)}</span><input type="range" min="0" max="100" step="1" value="${v}" data-vol="${k}"><output>${v}</output></label>`;
    };
    const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${String(st[k]) === v ? 'on' : ''}" data-set="${k}:${v}">${$t(l)}</button>`).join('')}</div>`;
    const tog = (k, on, label, hint, invert = false) =>
      `<div class="set-row"><span>${$t(label)}${hint ? `<small>${$t(hint)}</small>` : ''}</span>
        <button class="toggle${on ? ' on' : ''}" data-set="${k}:${invert ? on : !on}" aria-pressed="${on}"><i></i></button></div>`;
    const inGame = !this.g.fsm.is('title');
    this.settingsEl.innerHTML = `<div class="panel settings-panel">
      <button class="btn small close" data-sfx="ui_close" aria-label="${$t('Close')}">✕</button>
      <h2>${$t('Settings')}</h2>
      <section><h4>${$t('Audio')}</h4>
        ${vol('master', 'Master')}${vol('music', 'Music')}${vol('sfx', 'Combat')}${vol('ui', 'Interface')}${vol('amb', 'Ambience')}
        ${tog('muted', !a.muted, 'Sound', 'Turn all audio on or off', true)}
      </section>
      <section><h4>${$t('Graphics')}</h4>
        <div class="set-row"><span>${$t('Quality')}<small>${$t('Low: sharper on phones, fewer particles')}</small></span>${seg('quality', [['auto', 'Auto'], ['high', 'High'], ['low', 'Low']])}</div>
      </section>
      <section><h4>${$t('Gameplay & comfort').replace('&', '&amp;')}</h4>
        ${tog('shake', st.shake, 'Camera shake')}
        ${tog('numbers', st.numbers, 'Damage numbers')}
        ${tog('flashes', !st.flashes, 'Reduce flashes', 'Softer screen flashes for light sensitivity', true)}
      </section>
      <div class="set-foot">${inGame ? `<button class="btn to-title" data-sfx="ui_close">${$t('Save & return to title').replace('&', '&amp;')}</button>` : ''}<button class="btn primary close">${$t('Done')}</button></div>
    </div>`;
  }

  openSettings() {
    this._renderSettings();
    this.settingsEl.classList.remove('hidden');
  }

  closeSettings() {
    this.settingsEl.classList.add('hidden');
  }
}
