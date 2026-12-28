import { TRIALS, trialMods } from '../data/trials.js';
import { RULES } from '../data/rules.js';
import { heroDef, phaseHeroes, FACTIONS, CLASSES, COST_COLORS, STAR_MULT, skillText } from '../data/heroes.js';
import { TRAITS, countTraits } from '../data/traits.js';
import { OATHBONDS, requiredMembers } from '../data/oathbonds.js';
import { ACT_LENGTH, actOf, stageOf } from '../data/acts.js';
import { SHARDS, SHARD_TIERS, shardText } from '../data/shards.js';
import { el, esc, stars, gem, SKULL_SVG } from './html.js';
import { RunScreens } from './RunScreens.js';
import { PartyStrip } from './PartyStrip.js';


/**
 * The permanent HTML UI: HUD, trait + Oathbond panel, shard rail, shop bar, tooltip,
 * toasts, result and game-over screens (act cards, bosses and drafts: RunScreens.js). It reads game state and calls Player/FSM actions; the 3D
 * board interaction lives in input/DragController.js.
 */
export class UI {
  constructor(game) {
    this.g = game;
    this.root = el('div', 'ui-root');
    game.container.appendChild(this.root);
    this.phase = 'prep';
    this.resultDismissed = false;
    this._buildHud();
    this._buildTraits();
    this._buildShop();
    this._buildOverlays();
    this.tooltip = el('div', 'tooltip hidden');
    this.inspectEl = el('div', 'inspect hidden');
    this.toasts = el('div', 'toasts');
    this.root.append(this.tooltip, this.inspectEl, this.toasts);
    this.run = new RunScreens(this);
    this.inspectEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      if (b.dataset.act === 'close') this.closeInspect();
      else if (this._inspectActs && this._inspectActs[b.dataset.act]) this._inspectActs[b.dataset.act]();
    });
    // a tap outside the info panel closes it (the board handles its own taps)
    document.addEventListener('pointerdown', (e) => {
      if (!this.inspectEl.classList.contains('hidden') && !this.inspectEl.contains(e.target) && !e.target.closest('[data-trait],[data-bond],[data-gem],[data-unit],.shop-card') && e.target !== game.renderer.canvas) this.closeInspect();
    });
    this.applyLayout();
    window.addEventListener('resize', () => this.applyLayout());

    const bus = game.bus;
    bus.on('player:changed', () => this.refresh());
    bus.on('player:shard', ({ shard }) => {
      this._newShard = shard.id;
      this.toast($t('{0} joins your banner', shard.name), 'merge');
    });
    bus.on('tethers:changed', () => this.renderTraits());
    bus.on('player:merged', ({ card, star }) => this.toast($t('{0} ascends to {1}', heroDef(card.heroId).name, stars(star)), 'merge'));
    bus.on('player:levelUp', ({ level }) => this.toast($t('Level {0}: {0} heroes on the board', level), 'level'));
  }

  /**
   * Layout mode: 'wide' (desktop, tablet landscape), 'portrait' (phones and tablets
   * held upright) or 'compact' (phone landscape, small windows). CSS keys off
   * data-layout on <html>; the camera is fitted to the space the panels leave free.
   */
  layoutMode() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w < h * 1.05) return 'portrait';
    if (h < 560 || w < 900) return 'compact';
    return 'wide';
  }

  applyLayout() {
    const mode = this.layoutMode();
    this.layout = mode;
    document.documentElement.dataset.layout = mode;
    this.root.dataset.layout = mode;
  }

  /** Screen space the 3D board must leave free for HTML panels (measured from the DOM). */
  insets() {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const rect = (e) => e.getBoundingClientRect();
    const hud = rect(this.hudEl);
    const shop = rect(this.shopBar);
    const side = rect(this.traitsEl);
    const boss = this.hudEl.classList.contains('boss-round');
    let ins;
    if (this.layout === 'portrait') {
      const top = Math.max(hud.bottom, side.bottom) + (boss ? 36 : 2);
      ins = { top, bottom: H - shop.top + 2, left: 4, right: 4 };
    } else if (this.layout === 'compact') {
      ins = { top: hud.bottom + (boss ? 34 : 0), bottom: 4, left: side.right + 2, right: W - shop.left + 2 };
    } else ins = { top: boss ? 126 : 92, right: 74, bottom: H - shop.top + 2, left: side.right - 14 };
    document.documentElement.style.setProperty('--board-top', `${Math.round(ins.top)}px`);
    document.documentElement.style.setProperty('--board-bottom', `${Math.round(ins.bottom)}px`);
    document.documentElement.style.setProperty('--board-left', `${Math.round(ins.left)}px`);
    document.documentElement.style.setProperty('--board-right', `${Math.round(ins.right)}px`);
    return ins;
  }

  get touch() {
    return window.matchMedia('(pointer: coarse)').matches;
  }

  // ------------------------------------------------------------------ HUD

  _buildHud() {
    const hud = el(
      'div',
      'hud',
      `<div class="brand">SHARDCROWN<span>Warhex</span></div>
       <div class="hud-center">
         <div class="act-line"></div>
         <div class="pips"></div>
         <div class="enemy-label"></div>
         <div class="duel"><b class="alive-a"></b><span class="timer"></span><b class="alive-b"></b></div>
       </div>
       <div class="hud-stats">
         <div class="stat hp" title="${$t('Your health. Lose a round and you take damage.')}"><span class="ico">♥</span><b></b></div>
         <div class="stat gold" title="${$t('Gold. Interest: +1 per 10 banked (max 5).')}"><span class="ico">◉</span><b></b></div>
         <div class="stat streak" title="${$t('Win or loss streak')}"></div>
       </div>
       <div class="hud-buttons">
         <button class="btn small speed" title="${$t('Combat speed (S)')}" aria-label="${$t('Combat speed: {0}×', 1)}">1×</button>
         <button class="btn small help-btn" title="${$t('How to play (H)')}" aria-label="${$t('How to play')}">?</button>
         <button class="btn small menu-btn" title="${$t('Settings and menu (Esc)')}" aria-label="${$t('Settings and menu')}" data-sfx="ui_open">⚙</button>
       </div>`,
    );
    this.root.appendChild(hud);
    this.hudEl = hud;
    this.hud = {
      act: hud.querySelector('.act-line'),
      pips: hud.querySelector('.pips'),
      enemy: hud.querySelector('.enemy-label'),
      hp: hud.querySelector('.hp b'),
      gold: hud.querySelector('.gold b'),
      streak: hud.querySelector('.streak'),
      speed: hud.querySelector('.speed'),
    };
    this.hud.speed.addEventListener('click', () => this.toggleSpeed());
    hud.querySelector('.help-btn').addEventListener('click', () => this.toggleHelp());
    hud.querySelector('.menu-btn').addEventListener('click', () => this.g.frontEnd && this.g.frontEnd.openSettings());
  }

  toggleSpeed() {
    const c = this.g.clock;
    c.speed = c.speed === 1 ? 2 : 1;
    this.hud.speed.textContent = `${c.speed}×`;
    this.hud.speed.setAttribute('aria-label', $t('Combat speed: {0}×', c.speed));
    this.hud.speed.classList.toggle('on', c.speed > 1);
  }

  // ------------------------------------------------------------------ traits

  _buildTraits() {
    this.traitsEl = el('div', 'side-panel');
    this.traitsEl.innerHTML = `<div class="panel-title">${$t('Traits')}</div><div class="traits"></div>
      <div class="panel-title bonds-title">${$t('Oathbonds')}</div><div class="bonds"></div>
      <div class="shard-rail"></div>`;
    this.root.appendChild(this.traitsEl);
    this.shardRail = this.traitsEl.querySelector('.shard-rail');
    this.traitList = this.traitsEl.querySelector('.traits');
    this.bondList = this.traitsEl.querySelector('.bonds');
    this.traitsEl.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const t = e.target.closest('[data-trait]');
      const b = e.target.closest('[data-bond]');
      const s = e.target.closest('[data-gem]');
      if (s) this.showTooltip(this.shardTooltip(s.dataset.gem), e.clientX, e.clientY);
      else if (t) this.showTooltip(this.traitTooltip(t.dataset.trait), e.clientX, e.clientY);
      else if (b) this.showTooltip(this.bondTooltip(b.dataset.bond), e.clientX, e.clientY);
      else this.hideTooltip();
    });
    this.traitsEl.addEventListener('mouseleave', () => this.hideTooltip());
    this.traitsEl.addEventListener('click', (e) => {
      const t = e.target.closest('[data-trait]');
      const b = e.target.closest('[data-bond]');
      const s = e.target.closest('[data-gem]');
      if (!t && !b && !s) return;
      const id = s ? `gem:${s.dataset.gem}` : t ? `trait:${t.dataset.trait}` : `bond:${b.dataset.bond}`;
      if (this._inspectId === id) return this.closeInspect();
      this.hideTooltip();
      this.inspect(s ? this.shardTooltip(s.dataset.gem) : t ? this.traitTooltip(t.dataset.trait) : this.bondTooltip(b.dataset.bond), { id });
    });
  }

  _boardUnits() {
    if (this.phase === 'combat' && this.g.sim) return this.g.sim.units.filter((u) => u.team === 'A');
    return this.g.player.boardEntries().map(({ card, hex }) => ({ heroId: card.heroId, star: card.star, hex }));
  }

  renderTraits() {
    const units = this._boardUnits();
    const counts = countTraits(units, heroDef);
    const list = Object.values(counts).sort((a, b) => b.tier - a.tier || b.count - a.count || a.def.name.localeCompare(b.def.name));
    const look = (t) => (t.def.kind === 'faction' ? FACTIONS[t.id] : { glyph: CLASSES[t.id].glyph, color: '#d9c9a3' });
    const full = list.filter((t) => t.tier);
    const rest = list.filter((t) => !t.tier);
    this.traitList.innerHTML = list.length
      ? full
          .map((t) => {
            const { glyph, color } = look(t);
            const next = t.def.tiers.find((th) => th > t.count);
            const steps = t.def.tiers.map((th, i) => `<span class="${t.tier > i ? 'on' : ''}">${th}</span>`).join('<i>›</i>');
            return `<div class="trait active tier-${t.tier}" data-trait="${t.id}" style="--tc:${color}">
              <div class="trait-glyph">${glyph}</div>
              <div class="trait-body"><div class="trait-name">${esc(t.def.kind === 'faction' ? FACTIONS[t.id].short : t.def.name)}</div>
              <div class="trait-steps">${steps}</div></div>
              <div class="trait-count">${t.count}${next ? `<small>/${next}</small>` : ''}</div></div>`;
          })
          .join('') +
        (rest.length
          ? `<div class="trait-rest">${rest
              .map((t) => {
                const { glyph, color } = look(t);
                return `<div class="trait-mini" data-trait="${t.id}" style="--tc:${color}" title="${esc(t.def.name)}"><span>${glyph}</span>${t.count}<small>/${t.def.tiers[0]}</small></div>`;
              })
              .join('')}</div>`
          : '')
      : `<div class="empty">${$t('Place heroes on your half of the Warhex to awaken their traits.')}</div>`;

    // Oathbonds you hold at least one half of, with live status from the tethers
    const ids = new Set(units.map((u) => u.heroId));
    const tethers = this.g.tethers || [];
    const owned = new Set([...ids, ...this.g.player.allCards().map((c) => c.heroId)]);
    const have = (b) => requiredMembers(b).filter((h) => ids.has(h)).length;
    const bonds = Object.values(OATHBONDS)
      .filter((b) => b.phase <= RULES.phase && requiredMembers(b).some((h) => owned.has(h)))
      .sort((a, b) => have(b) / requiredMembers(b).length - have(a) / requiredMembers(a).length);
    this.traitsEl.classList.toggle('no-bonds', !bonds.length);
    this.bondList.innerHTML = bonds
      .map((b) => {
        const req = requiredMembers(b);
        const linked = have(b) === req.length;
        const t = tethers.find((x) => x.bond.id === b.id);
        const missing = req.find((h) => !ids.has(h));
        let status = missing ? $t(owned.has(missing) ? '{0} waits on the bench' : 'Needs {0}', heroDef(missing).short) : '';
        let cls = '';
        if (linked) {
          cls = t && !t.armed ? 'warn' : 'linked';
          status = t && !t.armed ? t.reason : b.maxDistance ? $t('Linked · within {0} hexes', b.maxDistance) : $t('Linked · any range');
        }
        const faces = req.map((h) => `<img class="${ids.has(h) ? 'have' : ''}" src="${this.g.assets.portraitURL(h)}" alt="">`).join('');
        return `<div class="bond ${cls}" data-bond="${b.id}" style="--c1:${b.colors[0]};--c2:${b.colors[1]}">
          <div class="bond-faces">${faces}</div>
          <div class="bond-info"><div class="bond-title">${esc(b.name)}</div><div class="bond-status">${esc(status)}</div></div></div>`;
      })
      .join('');
    this.renderShards();
  }

  renderShards() {
    const ids = this.g.player.shards;
    this.shardRail.classList.toggle('hidden', !ids.length);
    this.shardRail.innerHTML = ids.map((id) => `<div class="rail-gem${id === this._newShard ? ' fresh' : ''}" data-gem="${id}">${gem(SHARDS[id])}</div>`).join('');
  }

  shardTooltip(id) {
    const s = SHARDS[id];
    const t = SHARD_TIERS[s.tier];
    return `<div class="tt-hero">${gem(s)}<div><div class="tt-head">${esc(s.name)}</div><div class="tt-sub" style="color:${t.color}">${$t('Crown Shard')} · ${t.name}</div></div></div>
      <div class="tt-text">${esc(shardText(s, actOf(this.g.player.round).id))}</div>`;
  }

  traitTooltip(id) {
    const def = TRAITS[id];
    const units = this._boardUnits();
    const c = countTraits(units, heroDef)[id];
    const color = def.kind === 'faction' ? FACTIONS[id].color : '#e9d9b0';
    const members = phaseHeroes(RULES.phase).filter((h) => h.faction === id || h.classes.includes(id));
    const rows = def.tiers.map((th, i) => `<div class="tt-tier ${c && c.tier > i ? 'on' : ''}"><b>(${th})</b> ${esc(def.text[i])}</div>`).join('');
    const faces = members.map((h) => `<img src="${this.g.assets.portraitURL(h.id)}" title="${esc(h.name)}">`).join('');
    return `<div class="tt-head" style="color:${color}">${esc(def.name)}${def.theme ? ` <span class="tt-sub">· ${esc(def.theme)}</span>` : ''}</div>${rows}<div class="tt-faces">${faces}</div>`;
  }

  bondTooltip(id) {
    const b = OATHBONDS[id];
    const faces = requiredMembers(b).map((h) => `<img src="${this.g.assets.portraitURL(h)}"> ${esc(heroDef(h).name)}`).join('<br>');
    const roles = b.members.map((m) => `${esc(heroDef(m.hero).short)}: ${m.role}`).join(' · ');
    return `<div class="tt-head" style="color:${b.colors[0]}">${$t('Oathbond')} · ${esc(b.name)}</div>
      <div class="tt-text">${esc(b.summary)}</div>
      <div class="tt-cond"><b>${$t('Trigger:')}</b> ${esc(b.condition)}${b.cooldown ? ` · ${$t('{0} s cooldown', b.cooldown)}` : ''}</div>
      <div class="tt-cond">${roles}</div><div class="tt-faces col">${faces}</div>`;
  }

  // ------------------------------------------------------------------ shop

  _buildShop() {
    const bar = el('div', 'shop-bar');
    bar.innerHTML = `
      <div class="shop-side left">
        <div class="level-box"><div class="lvl">${$t('Lv')} <b></b></div><div class="xpbar"><div></div></div><div class="xptext"></div></div>
        <button class="btn xp-btn" title="${$t('Buy 4 XP (F)')}">${$t('Buy XP')} <span>4◉</span></button>
        <button class="btn reroll-btn" title="${$t('New offers (D)')}">${$t('Reroll')} <span>2◉</span></button>
      </div>
      <div class="shop-cards"></div>
      <div class="shop-side right">
        <div class="board-count"></div>
        <button class="btn fight-btn primary" title="${$t('Start combat (Space)')}">${$t('Fight!')}<small class="fight-count"></small></button>
      </div>
      <div class="sell-zone"><div>${$t('Sell for <b></b> gold')}</div></div>
      <div class="party"></div>`;
    this.root.appendChild(bar);
    this.shopBar = bar;
    this.shopCards = bar.querySelector('.shop-cards');
    this.levelEl = bar.querySelector('.lvl b');
    this.xpFill = bar.querySelector('.xpbar div');
    this.xpText = bar.querySelector('.xptext');
    this.boardCountEl = bar.querySelector('.board-count');
    this.sellZone = bar.querySelector('.sell-zone');
    this.sellValueEl = bar.querySelector('.sell-zone b');
    this.party = new PartyStrip(bar.querySelector('.party'), this.g.assets, (id) => {
      const u = this.g.sim && this.g.sim.units.find((x) => String(x.id) === id);
      if (!u) return;
      if (this._inspectId === `unit:${u.id}`) return this.closeInspect();
      this.inspect(this.heroTooltip(u.heroId, u.star, u), { id: `unit:${u.id}` });
    });
    this.aliveA = this.hudEl.querySelector('.alive-a');
    this.aliveB = this.hudEl.querySelector('.alive-b');
    this.timerEl = this.hudEl.querySelector('.timer');
    this.fightBtn = bar.querySelector('.fight-btn');
    this.fightCount = bar.querySelector('.fight-count');
    this.xpBtn = bar.querySelector('.xp-btn');
    this.rerollBtn = bar.querySelector('.reroll-btn');

    this.cardEls = [];
    for (let i = 0; i < RULES.shopSize; i++) {
      const c = el('div', 'shop-card');
      c.dataset.slot = i;
      c.addEventListener('click', () => {
        if (this._longPressed) {
          this._longPressed = false;
          return;
        }
        this.buy(i);
      });
      c.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const id = this.g.shop.offers[i];
        if (id) this.showTooltip(this.heroTooltip(id, 1), e.clientX, e.clientY);
      });
      c.addEventListener('mouseleave', () => this.hideTooltip());
      // press and hold (touch) shows the hero's details instead of buying
      c.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse') return;
        clearTimeout(this._lpTimer);
        this._longPressed = false;
        this._lpTimer = setTimeout(() => {
          const id = this.g.shop.offers[i];
          if (!id) return;
          this._longPressed = true;
          this.inspect(this.heroTooltip(id, 1), { id: `shop:${i}` });
          navigator.vibrate?.(12);
        }, 420);
      });
      for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) c.addEventListener(ev, () => clearTimeout(this._lpTimer));
      c.addEventListener('contextmenu', (e) => e.preventDefault());
      this.shopCards.appendChild(c);
      this.cardEls.push(c);
    }
    this.xpBtn.addEventListener('click', () => this.buyXp());
    this.rerollBtn.addEventListener('click', () => this.reroll());
    this.fightBtn.addEventListener('click', () => this.fight());
  }

  buy(i) {
    if (this.phase !== 'prep') return;
    const p = this.g.player;
    const id = this.g.shop.offers[i];
    if (!id) return;
    if (!p.buy(i)) this.toast($t(p.gold < heroDef(id).cost ? 'Not enough gold' : 'Your bench is full'), 'bad');
    this.hideTooltip();
  }

  buyXp() {
    if (this.phase !== 'prep') return;
    const p = this.g.player;
    if (p.level >= RULES.maxLevel) return this.toast($t('Already at max level'), 'bad');
    if (!p.buyXp()) this.toast($t('Not enough gold'), 'bad');
  }

  reroll() {
    if (this.phase !== 'prep') return;
    if (!this.g.player.reroll()) this.toast($t('Not enough gold'), 'bad');
  }

  fight() {
    if (!this.g.fsm.is('prep')) return;
    const p = this.g.player;
    if (p.boardCount === 0 && !p.bench.some(Boolean)) return this.toast($t('Recruit a hero from the shop first'), 'bad');
    this.g.fsm.go('combat');
  }

  renderShop() {
    const g = this.g;
    const p = g.player;
    const owned = new Map();
    const fielded = new Set(p.allCards().map((c) => c.heroId));
    for (const c of p.allCards()) if (c.star === 1) owned.set(c.heroId, (owned.get(c.heroId) || 0) + 1);
    g.shop.offers.forEach((id, i) => {
      const c = this.cardEls[i];
      if (!id) {
        c.className = 'shop-card empty';
        c.innerHTML = '';
        return;
      }
      const d = heroDef(id);
      const f = FACTIONS[d.faction];
      const n = owned.get(id) || 0;
      const bonds = (d.oathbonds || []).filter((b) => OATHBONDS[b] && OATHBONDS[b].phase <= RULES.phase);
      c.className = `shop-card cost-${d.cost}${p.gold < d.cost ? ' poor' : ''}${n >= 2 ? ' merge' : ''}`;
      c.style.setProperty('--cc', COST_COLORS[d.cost]);
      c.style.setProperty('--fc', f.color);
      const b = bonds[0] && OATHBONDS[bonds[0]];
      // a bond whose other half you already own is the best reason to buy
      const mate = b && requiredMembers(b).some((h) => h !== id && fielded.has(h));
      c.innerHTML = `<img src="${g.assets.portraitURL(id)}" alt="" draggable="false"><div class="card-shade"></div>
        <div class="card-cost"><b>${d.cost}</b></div>
        ${b ? `<div class="card-bond${mate ? ' mate' : ''}" style="--c1:${b.colors[0]};--c2:${b.colors[1]}" title="${$t('Oathbond')}: ${esc(b.name)}"><i>⛓</i><span>${esc(b.name)}</span></div>` : ''}
        ${n ? `<div class="card-owned" title="${$t('Copies owned')}">${'◆'.repeat(Math.min(n, 2))}${'◇'.repeat(Math.max(0, 2 - n))}</div>` : ''}
        <div class="card-body"><div class="card-name">${esc(d.short)}</div>
        <div class="card-traits"><span style="--tc:${f.color}"><i>${f.glyph}</i>${esc(f.short)}</span>${d.classes.map((k, i) => `<span title="${CLASSES[k].name}"><i>${CLASSES[k].glyph}</i>${i ? '' : CLASSES[k].name}</span>`).join('')}</div></div>`;
    });
  }

  /** `live` = a unit in battle, `boss` = act boss entry, `foe` = a scouted enemy (Crown Trials make those stronger). */
  heroTooltip(heroId, star = 1, live = null, boss = live && live.boss, foe = live && live.team === 'B') {
    const t = trialMods(foe ? this.g.player.trial : 0);
    const d = heroDef(heroId);
    const f = FACTIONS[d.faction];
    const s = d.stats;
    const m = STAR_MULT[star - 1];
    const hp = live ? `${Math.round(live.hp)} / ${Math.round(live.maxHp)}` : Math.round(s.hp * m * (boss ? boss.hp : 1) * t.hp);
    const ad = Math.round(s.ad * m * (boss ? boss.ad : 1) * t.ad);
    const bonds = (boss ? [] : d.oathbonds || []).map((b) => OATHBONDS[b]).filter((b) => b && b.phase <= RULES.phase);
    const classes = d.classes.map((k) => `${CLASSES[k].glyph} ${CLASSES[k].name}`).join(' · ');
    return `<div class="tt-hero">
      <img class="tt-portrait" src="${this.g.assets.portraitURL(heroId)}" style="border-color:${COST_COLORS[d.cost] || '#777'}">
      <div><div class="tt-head">${esc(boss ? boss.name : d.name)} <span class="tt-stars">${stars(star)}</span></div>
      <div class="tt-sub">${esc(boss ? boss.title : d.title)}</div>
      <div class="tt-sub" style="color:${f.color}">${f.glyph} ${esc(f.short)}${boss ? ` · ${$t('Boss')}` : classes && ` · ${classes}`}</div></div></div>
      <div class="tt-stats">
        <span>♥ ${hp}</span><span>⚔ ${ad}</span><span>⏱ ${s.as.toFixed(2)}</span><span>↔ ${s.range}</span>
        <span>⛨ ${s.armor}</span><span>✧ ${s.mr}</span>${s.manaMax ? `<span>◆ ${s.mana}/${s.manaMax}</span>` : ''}
      </div>
      ${boss ? `<div class="tt-boss">${esc(boss.moves)}</div>` : ''}
      ${d.skill ? `<div class="tt-skill"><b>${esc(d.skill.name)}</b><div>${esc(skillText(d, 0))}</div></div>` : ''}
      ${bonds.map((b) => `<div class="tt-bond" style="--c1:${b.colors[0]}"><b>⛓ ${esc(b.name)}</b> ${esc(b.condition)}</div>`).join('')}
      ${live ? '' : `<div class="tt-hint">${this.phase === 'prep' && !foe ? $t(this.touch ? 'Tap a hero, then tap a hex to move it, or drag it' : 'Drag to place · E or drop on the shop to sell') : ''}</div>`}`;
  }

  // ------------------------------------------------------------------ tooltip / toasts

  showTooltip(html, x, y) {
    const t = this.tooltip;
    if (this._ttHtml !== html) {
      t.innerHTML = html;
      this._ttHtml = html;
    }
    t.classList.remove('hidden');
    const w = t.offsetWidth;
    const h = t.offsetHeight;
    let left = x + 16;
    let top = y + 16;
    if (left + w > window.innerWidth - 8) left = x - w - 16;
    if (top + h > window.innerHeight - 8) top = Math.max(8, y - h - 16);
    t.style.transform = `translate(${left}px, ${top}px)`;
  }

  hideTooltip() {
    this.tooltip.classList.add('hidden');
    this._ttHtml = null;
  }

  /**
   * Pinned info panel (tap on touch screens, click with a mouse): hero, trait or
   * Oathbond details plus optional actions such as Sell. actions: [{ id, label, cls, run }]
   */
  inspect(html, { id = null, actions = [] } = {}) {
    this._inspectId = id;
    this._inspectActs = Object.fromEntries(actions.map((a) => [a.id, a.run]));
    const btns = actions.map((a) => `<button class="btn ${a.cls || ''}" data-act="${a.id}">${a.label}</button>`).join('');
    this.inspectEl.innerHTML = `<button class="btn small close" data-act="close" aria-label="${$t('Close')}">✕</button><div class="inspect-body">${html}</div>${btns ? `<div class="inspect-actions">${btns}</div>` : ''}`;
    this.inspectEl.classList.remove('hidden');
  }

  closeInspect() {
    if (this.inspectEl.classList.contains('hidden')) return;
    this.inspectEl.classList.add('hidden');
    this._inspectId = null;
    this._inspectActs = null;
    if (this.onInspectClosed) this.onInspectClosed();
  }

  get inspectId() {
    return this._inspectId;
  }

  toast(text, kind = 'info') {
    this.g.bus.emit('ui:toast', { kind });
    const t = el('div', `toast ${kind}`, esc(text));
    this.toasts.appendChild(t);
    while (this.toasts.children.length > 4) this.toasts.firstChild.remove();
    setTimeout(() => t.classList.add('out'), 1900);
    setTimeout(() => t.remove(), 2400);
  }

  // ------------------------------------------------------------------ sell zone (drag)

  showSellZone(card) {
    if (!card) {
      this.sellZone.classList.remove('show', 'hot');
      return;
    }
    this.sellValueEl.textContent = this.g.player.sellValue(card);
    this.sellZone.classList.add('show');
  }

  isOverSellZone(x, y) {
    const r = this.shopBar.getBoundingClientRect();
    const over = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    this.sellZone.classList.toggle('hot', over);
    return over;
  }

  // ------------------------------------------------------------------ phases

  setPhase(phase) {
    this.phase = phase;
    this.root.dataset.phase = phase;
    this.hideTooltip();
    this.closeInspect();
    if (phase !== 'combat' && phase !== 'result') this.run.bossBar(null);
    if (phase === 'title') this.run.hideAll();
    this.refresh();
  }

  refresh() {
    const g = this.g;
    const p = g.player;
    const act = actOf(p.round);
    const stage = stageOf(p.round);
    this.hudEl.style.setProperty('--ac', act.color);
    this.hud.act.innerHTML = `<b>${$t('Act {0}', act.numeral)}</b><span>${esc(act.name)}</span>${p.trial ? `<em title="${$t('Crown Trial {0}', TRIALS[p.trial].numeral)}">♛${TRIALS[p.trial].numeral}</em>` : ''}`;
    const won = new Map(p.history.map((h) => [h.round, h.won]));
    this.hud.pips.innerHTML = Array.from({ length: ACT_LENGTH }, (_, i) => {
      const round = (act.id - 1) * ACT_LENGTH + i + 1;
      const cls = i + 1 === stage ? 'now' : won.has(round) ? (won.get(round) ? 'won' : 'lost') : '';
      return `<i class="${cls}${i === ACT_LENGTH - 1 ? ' boss' : ''}" title="${$t('Round {0}', round)}">${i === ACT_LENGTH - 1 ? SKULL_SVG : ''}</i>`;
    }).join('');
    this.hud.enemy.innerHTML = this.phase === 'draft' ? $t('The spoils of war') : g.enemy ? `${$t('Round {0}', p.round)} · <b>${esc(g.enemy.name)}</b>` : '';
    const bossRound = stage === ACT_LENGTH;
    if (bossRound !== this.hudEl.classList.contains('boss-round')) {
      this.hudEl.classList.toggle('boss-round', bossRound);
      if (this.onInsets) this.onInsets(); // the boss bar needs room above the board
    }
    this.hud.hp.textContent = p.hp;
    this.hud.hp.parentElement.classList.toggle('low', p.hp <= 30);
    this.hud.gold.textContent = p.gold;
    this.hud.streak.textContent = p.streak > 1 ? `🔥 ${$t('{0} wins', p.streak)}` : p.streak < -1 ? $t('{0} losses', -p.streak) : '';
    this.levelEl.textContent = p.level;
    const need = p.xpNeeded;
    this.xpFill.style.width = need ? `${(100 * p.xp) / need}%` : '100%';
    this.xpText.textContent = need ? $t('{0} / {1} XP', p.xp, need) : $t('Max level');
    this.boardCountEl.innerHTML = `<b class="${p.boardCount > p.boardCap ? 'over' : ''}">${p.boardCount}</b> ${$t('/ {0} on board', p.boardCap)}`;
    this.fightCount.textContent = `${p.boardCount}/${p.boardCap}`;
    this.xpBtn.disabled = p.gold < RULES.xpCost || p.level >= RULES.maxLevel;
    this.rerollBtn.disabled = p.gold < RULES.rerollCost;
    this.renderShop();
    this.renderTraits();
  }

  combatStarted(sim) {
    this._meterT = 0;
    this.renderTraits();
    this.party.start(sim);
    this.run.bossBar(sim);
    sim.bus.on('skill:cast', (e) => this.party.cast(e.unit));
    sim.bus.on('boss:phase', (e) => this.run.bossPhase(e.text));
    this.combatTick(sim, true);
  }

  combatTick(sim, force = false) {
    const a = sim.units.filter((u) => u.alive && u.team === 'A').length;
    const b = sim.units.filter((u) => u.alive && u.team === 'B').length;
    this.aliveA.textContent = a;
    this.aliveB.textContent = b;
    const left = Math.max(0, RULES.combatTimeout - sim.time);
    this.timerEl.textContent = Math.ceil(left);
    this.timerEl.classList.toggle('overtime', sim.time > RULES.overtimeAt);
    const now = performance.now();
    if (!force && now - (this._meterT || 0) < 120) return;
    this._meterT = now;
    if (this._inspectId && this._inspectId.startsWith('unit:')) {
      const u = sim.units.find((x) => `unit:${x.id}` === this._inspectId);
      if (u) {
        const body = this.inspectEl.querySelector('.inspect-body');
        if (body) body.innerHTML = this.heroTooltip(u.heroId, u.star, u) + (u.alive ? '' : `<div class="tt-hint">${$t('Fallen')}</div>`);
      }
    }
    this.party.update();
    this.run.updateBoss();
  }

  // ------------------------------------------------------------------ overlays

  _buildOverlays() {
    this.resultEl = el('div', 'overlay result hidden');
    this.gameOverEl = el('div', 'overlay gameover hidden');
    this.helpEl = el('div', 'overlay help hidden');
    this.root.append(this.resultEl, this.gameOverEl, this.helpEl);
    this.resultEl.addEventListener('click', () => (this.resultDismissed = true));
    this.helpEl.addEventListener('click', (e) => {
      if (e.target === this.helpEl || e.target.closest('.close')) this.toggleHelp(false);
      if (e.target.closest('.demo-btn')) {
        if (this.g.fsm.is('combat')) return this.toast($t('Finish the current fight first'), 'bad');
        this.toggleHelp(false);
        this.g.startDemo();
      }
    });
    this.helpEl.innerHTML = `<div class="panel help-panel">
      <button class="btn small close">✕</button>
      <h2>${$t('How to play')}</h2>
      <p>${$t('Recruit heroes from the shop, drag them onto your half of the Warhex (the four rows nearest you), then press <b>Fight!</b>. Combat is automatic. March through <b>four acts of five rounds</b>; each ends with a boss, and the Hollow King must be beaten to win.')}</p>
      <ul>
        <li>${$t('<b>Three copies</b> of a hero merge into a stronger ★★ version; three ★★ make ★★★.')}</li>
        <li>${$t('<b>Traits</b>: fielding 2+ heroes of a faction or class unlocks bonuses (left panel).')}</li>
        <li>${$t('<b>Crown Shards</b>: after some rounds and every boss you claim one of three relics. Each one changes the rest of the run.')}</li>
        <li>${$t('<b>Bosses</b> mark the hexes they are about to strike. They grow more dangerous as their health falls.')}</li>
        <li>${$t('<b>Oathbonds</b>: certain heroes fight together as a combo. A bright tether means the bond is armed; a red dashed one means they stand too far apart.')}${Object.values(OATHBONDS).filter((b) => b.phase <= RULES.phase).map((b) => `<br>· <b>${esc(b.name)}</b> (${requiredMembers(b).map((h) => heroDef(h).short).join(' + ')}): ${esc(b.condition)}${$t.cjk && $t.lang !== 'ko' ? '。' : $t.lang === 'hi' ? '।' : $t.lang === 'th' ? '' : '.'}`).join('')}</li>
        <li>${$t('<b>Economy</b>: +5 gold per round, +1 per 10 gold saved (max +5), +1 for a win, more for a streak.')}</li>
      </ul>
      <div class="touch-help">${$t('<b>On a touch screen:</b> tap a hero to select it, then tap a hex or bench slot to move it (or drag). Tap a shop card to buy; press and hold it for details. Tap any hero, trait, shard or Oathbond for info.')}</div>
      <div class="keys"><span><kbd>${$t('Space')}</kbd> ${$t('Fight')}</span><span><kbd>D</kbd> ${$t('Reroll')}</span><span><kbd>F</kbd> ${$t('Buy XP')}</span><span><kbd>E</kbd> ${$t('Sell hovered')}</span>
      <span><kbd>S</kbd> ${$t('Speed')}</span><span><kbd>1</kbd>–<kbd>5</kbd> ${$t('Buy')}</span><span><kbd>G</kbd> ${$t('Hex grid')}</span><span><kbd>H</kbd> ${$t('Help')}</span></div>
      <p><button class="btn demo-btn">${$t('Watch the Oathbond showcase')}</button> <span class="dim">${$t('Three ready-made armies, one after the other. Your saved run is kept.')}</span></p>
    </div>`;
  }

  toggleHelp(force) {
    const show = force ?? this.helpEl.classList.contains('hidden');
    this.helpEl.classList.toggle('hidden', !show);
  }

  showResult({ won, draw, damage, mvp, mine = [], round, time, bonds, enemy, boss, draft, again }) {
    this.resultDismissed = false;
    const title = $t(won ? (boss ? 'Boss Slain' : 'Victory') : draw ? 'Stalemate' : 'Defeat');
    const bondNames = bonds.length ? [...new Set(bonds)].map((b) => OATHBONDS[b].name).join(', ') : null;
    const top = mine.slice().sort((a, b) => b.dmgDealt - a.dmgDealt).slice(0, 5);
    const max = Math.max(1, ...top.map((u) => u.dmgDealt));
    const bars = top
      .map((u, i) => `<div class="rm-row" style="--i:${i}"><img src="${this.g.assets.portraitURL(u.heroId)}" alt=""><div><span>${esc(heroDef(u.heroId).short)}${u === mvp ? ` <em>${$t('champion')}</em>` : ''}</span>
        <div class="rm-bar"><i style="width:${((100 * u.dmgDealt) / max).toFixed(1)}%;background:${FACTIONS[heroDef(u.heroId).faction].color}"></i></div></div><b>${Math.round(u.dmgDealt)}</b></div>`)
      .join('');
    const next = again ? $t('He is still on his throne. Gather yourself and try again.') : draft ? $t('A Crown Shard lies in the ruins') : '';
    this.resultEl.className = `overlay result ${won ? 'win' : 'loss'}`;
    this.resultEl.innerHTML = `<div class="result-card">
      <div class="result-kicker">${$t('Round {0}', round)} · ${esc(enemy)}</div>
      <div class="result-title">${title}</div>
      <div class="result-line">${won ? $t('+{0} gold', RULES.winBonus) : $t('You lose <b>{0}</b> health', damage)} · ${time.toFixed(1)} s${bondNames ? ` · <span class="result-bonds">⛓ ${esc(bondNames)}</span>` : ''}</div>
      ${top.length ? `<div class="result-meter">${bars}</div>` : ''}
      ${next ? `<div class="result-next">${next}</div>` : ''}
      <div class="result-hint">${$t(this.touch ? 'Tap to continue' : 'Click to continue')}</div></div>`;
  }

  hideResult() {
    this.resultEl.classList.add('hidden');
  }

  showGameOver({ victory, player, news = {} }) {
    const wins = player.history.filter((h) => h.won).length;
    const bonds = player.history.reduce((n, h) => n + h.bonds.length, 0);
    const act = actOf(player.round);
    this.gameOverEl.className = `overlay gameover ${victory ? 'win' : 'loss'}`;
    this.gameOverEl.innerHTML = `<div class="panel go-panel">${victory ? '<img class="sum-crown" src="assets/ui/shards/many.webp" alt="">' : ''}
      <div class="result-kicker">${victory ? $t('The Hollow King has fallen') : $t('Fallen in Act {0} · {1}, round {2}', act.numeral, esc(act.name), player.round)}</div>
      <h1>${$t(victory ? 'The Crown is Whole' : 'Your Banner Falls')}</h1>
      <div class="go-stats"><div><b>${wins}</b>${$t('rounds won')}</div><div><b>${player.hp}</b>${$t('health left')}</div><div><b>${bonds}</b>${$t('Oathbonds sworn')}</div><div><b>${player.shards.length}</b>${$t('shards claimed')}</div></div>
      ${news.unlocked ? `<div class="go-news"><i>♛</i><span><b>${$t('Crown Trial {0} unlocked: {1}', TRIALS[news.unlocked].numeral, esc(TRIALS[news.unlocked].name))}</b>${esc(TRIALS[news.unlocked].text)} ${$t('Pick it on the title screen.')}</span></div>` : news.best ? `<div class="go-news"><i>★</i><span><b>${$t('Your furthest march yet')}</b></span></div>` : ''}
      ${this.run.summary(player)}
      <div class="go-btns"><button class="btn primary again">${$t('March again')}</button><button class="btn home">${$t('Title screen')}</button></div></div>`;
    this.gameOverEl.querySelector('.again').addEventListener('click', () => this.g.restart());
    this.gameOverEl.querySelector('.home').addEventListener('click', () => this.g.toTitle());
  }

  hideGameOver() {
    this.gameOverEl.classList.add('hidden');
  }

  update() {}
}
