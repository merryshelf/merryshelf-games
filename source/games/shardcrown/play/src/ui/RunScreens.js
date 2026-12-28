import { SHARDS, SHARD_TIERS, shardText } from '../data/shards.js';
import { ACTS, actOf } from '../data/acts.js';
import { heroDef } from '../data/heroes.js';
import { RULES } from '../data/rules.js';
import { el, esc, gem } from './html.js';

/**
 * Everything that frames a run: act title cards, the boss introduction and boss bar, and
 * the Crown Shard draft. UI.js owns the permanent panels; these come and go.
 */
export class RunScreens {
  constructor(ui) {
    this.ui = ui;
    this.g = ui.g;
    this.curtainEl = el('div', 'curtain');
    this.bannerEl = el('div', 'act-banner');
    this.introEl = el('div', 'boss-intro');
    this.barEl = el('div', 'boss-bar hidden');
    this.draftEl = el('div', 'overlay draft hidden');
    ui.root.append(this.barEl, this.curtainEl, this.bannerEl, this.introEl, this.draftEl);
    this.draftEl.addEventListener('click', (e) => {
      const c = e.target.closest('[data-shard]');
      if (c) return this.pick(c.dataset.shard);
      if (e.target.closest('.draft-reroll')) this.reroll();
    });
    window.addEventListener('keydown', (e) => {
      if (this.draftEl.classList.contains('hidden') || !/^Digit[1-3]$/.test(e.code)) return;
      const c = this.draftEl.querySelectorAll('[data-shard]')[Number(e.code.slice(5)) - 1];
      if (c) this.pick(c.dataset.shard);
    });
  }

  _restart(node, cls = 'show') {
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
  }

  // ------------------------------------------------------------------ acts

  curtain(on) {
    this.curtainEl.classList.toggle('on', on);
  }

  actBanner(act) {
    this.bannerEl.style.setProperty('--ac', act.color);
    this.bannerEl.innerHTML = `<div class="act-inner"><div class="act-kicker"><i></i>${$t('Act {0}', act.numeral)}<i></i></div>
      <div class="act-title">${esc(act.name)}</div><div class="act-text">${esc(act.text)}</div></div>`;
    this._restart(this.bannerEl);
  }

  // ------------------------------------------------------------------ bosses

  bossIntro(boss) {
    this.introEl.style.setProperty('--bc', boss.color);
    this.introEl.innerHTML = `<div class="bi-band">
      <img class="bi-face" src="${this.g.assets.portraitURL(boss.heroId)}" alt="">
      <div class="bi-text"><div class="bi-title">${esc(boss.title)}</div><div class="bi-name">${esc(boss.name)}</div><div class="bi-line">${$t('“{0}”', esc(boss.line))}</div></div></div>`;
    this._restart(this.introEl);
  }

  /** Show the bar for the boss in this battle, or hide it. */
  bossBar(sim) {
    const u = sim && sim.units.find((x) => x.boss);
    this.boss = u || null;
    this.barEl.classList.toggle('hidden', !u);
    if (!u) return;
    const b = u.boss;
    this.barEl.style.setProperty('--bc', b.color);
    this.barEl.innerHTML = `<div class="bb-name"><b>${esc(b.name)}</b><span>${esc(b.title)}</span></div>
      <div class="bb-track"><div class="bb-lag"></div><div class="bb-hp"></div><div class="bb-shield"></div>${b.breaks.map((n) => `<i style="left:${n * 100}%"></i>`).join('')}<em></em></div>
      <div class="bb-phase"></div>`;
    this.bb = { hp: this.barEl.querySelector('.bb-hp'), lag: this.barEl.querySelector('.bb-lag'), shield: this.barEl.querySelector('.bb-shield'), num: this.barEl.querySelector('em'), phase: this.barEl.querySelector('.bb-phase') };
    this.updateBoss();
  }

  updateBoss() {
    const u = this.boss;
    if (!u) return;
    const hp = Math.max(0, u.hp / u.maxHp);
    this.bb.hp.style.width = this.bb.lag.style.width = `${(hp * 100).toFixed(1)}%`;
    this.bb.shield.style.width = `${Math.min(100, (100 * u.shieldTotal) / u.maxHp).toFixed(1)}%`;
    this.bb.num.textContent = `${Math.ceil(Math.max(0, u.hp))} / ${Math.round(u.maxHp)}`;
    this.barEl.classList.toggle('dead', !u.alive);
  }

  bossPhase(text) {
    if (!this.bb) return;
    this.bb.phase.textContent = $t(text);
    this._restart(this.barEl, 'phase');
  }

  // ------------------------------------------------------------------ Crown Shard draft

  openDraft(draft) {
    this.draft = draft;
    this.locked = false;
    const boss = draft.round % 5 === 0;
    const p = this.g.player;
    const act = actOf(draft.round).id;
    const cards = draft.ids
      .map((id, i) => {
        const s = SHARDS[id];
        const t = SHARD_TIERS[s.tier];
        return `<button class="shard-card tier-${s.tier}" data-shard="${id}" data-sfx="none" style="--tc:${t.color};--hue:${s.hue};--i:${i}">
          <span class="sc-tier">${t.name}</span>${gem(s, 'big')}
          <span class="sc-name">${esc(s.name)}</span><span class="sc-text">${esc(shardText(s, act))}</span><kbd>${i + 1}</kbd></button>`;
      })
      .join('');
    const again = draft.rerolled ? '' : `<button class="btn draft-reroll" ${p.gold < RULES.draftReroll ? 'disabled' : ''}>${$t('Look for others')} <span>${RULES.draftReroll}◉</span></button>`;
    this.draftEl.innerHTML = `<div class="draft-inner">
      <div class="draft-kicker">${$t(boss ? 'The Crown gives way' : 'Something glints in the dust')}</div>
      <h2>${$t('Claim a Crown Shard')}</h2>
      <div class="draft-cards">${cards}</div>
      <div class="draft-foot">${again}<span class="dim">${$t('Its power lasts for the whole run.')}</span></div></div>`;
    this.draftEl.classList.remove('hidden', 'leaving');
  }

  pick(id) {
    if (this.locked) return;
    this.locked = true;
    this.g.bus.emit('draft:pick', { shard: SHARDS[id] });
    this.draftEl.querySelectorAll('[data-shard]').forEach((c) => c.classList.add(c.dataset.shard === id ? 'chosen' : 'passed'));
    // the chosen card holds for a moment, so the choice lands before the board returns
    setTimeout(() => this.g.fsm.is('draft') && this.g.fsm.current.pick(this.g, id), 520);
  }

  reroll() {
    if (this.locked) return;
    if (!this.g.fsm.current.reroll(this.g)) return this.ui.toast($t('Not enough gold'), 'bad');
    this.g.bus.emit('draft:open', { draft: this.draft });
    this.openDraft(this.g.player.draft);
  }

  closeDraft() {
    if (this.draftEl.classList.contains('hidden')) return;
    this.draftEl.classList.add('hidden');
    this.draft = null;
  }

  /** End-of-run summary row: the army and the shards that carried it. */
  summary(p) {
    const cards = p.boardEntries().map(({ card }) => card).sort((a, b) => b.star - a.star || heroDef(b.heroId).cost - heroDef(a.heroId).cost);
    const army = cards.map((c) => `<div class="sum-hero"><img src="${this.g.assets.portraitURL(c.heroId)}" alt=""><span>${'★'.repeat(c.star)}</span></div>`).join('');
    const shards = p.shards.map((id) => gem(SHARDS[id])).join('');
    return `<div class="sum-row">${army}</div>${shards ? `<div class="sum-row gems">${shards}</div>` : ''}`;
  }

  hideAll() {
    this.bossBar(null);
    this.introEl.classList.remove('show');
    this.bannerEl.classList.remove('show');
    this.closeDraft();
  }
}

export { ACTS };
