import * as THREE from 'three';
import { createUnitView } from './units/UnitViewFactory.js';
import { heroDef, STAR_MULT } from '../data/heroes.js';
import { dressBoss } from './BattleView.js';

/**
 * Static unit views for the prep phase: your board and bench, plus the scouted
 * enemy army. Reconciled from game state by sync(); picking is done in screen space.
 */
export class PrepView {
  constructor(ctx) {
    this.ctx = ctx;
    this.items = new Map(); // key -> { view, card, team, loc }
    this.dragKey = null;
  }

  _locWorld(loc) {
    const L = this.ctx.layout;
    return loc.type === 'bench' ? L.benchWorld(loc.index) : L.toWorld(loc.hex);
  }

  sync(player, enemy) {
    const want = new Map();
    for (const { card, hex } of player.boardEntries()) want.set(card.uid, { card, team: 'A', loc: { type: 'hex', hex } });
    player.bench.forEach((card, i) => card && want.set(card.uid, { card, team: 'A', loc: { type: 'bench', index: i } }));
    (enemy || []).forEach((e, i) => want.set(`enemy:${i}:${e.heroId}:${e.star}`, { card: { uid: `enemy:${i}`, heroId: e.heroId, star: e.star }, boss: e.boss || null, team: 'B', loc: { type: 'hex', hex: e.hex } }));

    for (const [k, it] of this.items) {
      const w = want.get(k);
      if (!w || w.card.star !== it.card.star || w.card.heroId !== it.card.heroId) {
        it.view.dispose();
        this.items.delete(k);
      }
    }
    for (const [k, w] of want) {
      let it = this.items.get(k);
      if (!it) {
        const view = createUnitView(this.ctx, { heroId: w.card.heroId, team: w.team, star: w.card.star });
        view.setFacing(w.team === 'A' ? 1 : -1);
        if (w.boss) dressBoss(view, w.boss);
        it = { view, card: w.card, team: w.team, loc: w.loc, key: k, boss: w.boss || null };
        this.items.set(k, it);
        if (w.team === 'A' && this._popIn !== false) {
          view.scaleMul = 0.6;
          view.play('skill');
        }
      }
      it.card = w.card;
      it.loc = w.loc;
      if (k !== this.dragKey) {
        const p = this._locWorld(w.loc);
        it.view.setGround(p.x, p.z);
        it.view.elevation = 0;
        it.view.setGhost(false);
      }
    }
    this._wantViews();
  }

  /** Everyone who could fight next, most likely first: their side and back views are fetched now. */
  _wantViews() {
    const rank = (it) => (it.loc.type === 'bench' ? 2 : it.team === 'B' ? 1 : 0);
    const items = Array.from(this.items.values()).sort((a, b) => rank(a) - rank(b));
    const ids = items.map((it) => it.card.heroId);
    if (ids.includes('morrow') || ids.includes('hollowking')) ids.push('husk');
    this.ctx.assets.want(ids);
  }

  clear() {
    for (const it of this.items.values()) it.view.dispose();
    this.items.clear();
  }

  update(dt) {
    for (const it of this.items.values()) {
      const def = heroDef(it.card.heroId);
      const hp = Math.round(def.stats.hp * STAR_MULT[it.card.star - 1] * (it.boss ? it.boss.hp : 1));
      it.view.update(dt, { hp, maxHp: hp, shield: 0, mana: def.stats.mana, manaMax: def.stats.manaMax });
    }
  }

  /** Topmost player item under a CSS pixel (screen-space box around the standee). */
  pick(x, y, { team = 'A', slop = 0 } = {}) {
    const r = this.ctx.renderer;
    let best = null;
    let bestDepth = -Infinity;
    for (const it of this.items.values()) {
      if (team && it.team !== team) continue;
      const v = it.view;
      const feet = r.worldToScreen(v.root.position);
      const hpx = (v.barHeight + 0.1) * r.pxPerUnit + slop;
      const wpx = 0.55 * r.pxPerUnit + slop;
      if (x >= feet.x - wpx && x <= feet.x + wpx && y >= feet.y - hpx && y <= feet.y + 0.18 * r.pxPerUnit + slop) {
        const d = v.depth();
        if (d > bestDepth) {
          bestDepth = d;
          best = it;
        }
      }
    }
    return best;
  }

  worldOfItem(it) {
    return new THREE.Vector3().copy(it.view.root.position);
  }
}
