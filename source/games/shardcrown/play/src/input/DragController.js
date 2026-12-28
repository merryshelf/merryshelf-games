import { heroDef } from '../data/heroes.js';

/**
 * Pointer (mouse, touch, pen) and keyboard input for the board.
 *
 *  - Drag a hero between bench and board; drop it on the shop to sell.
 *  - Tap (or click) a hero to select it and open its info panel, then tap a hex or
 *    bench slot to move it there. This is the main control on phones, where a finger
 *    hides what it drags.
 *  - Tap any hero in combat for live stats. Mouse users also get hover tooltips.
 *
 * Picking is screen-space against the figures, with extra slop for fingers.
 */
export class DragController {
  constructor(game) {
    this.g = game;
    this.canvas = game.renderer.canvas;
    this.drag = null;
    this.press = null;
    this.selected = null;
    this.mouse = { x: -1, y: -1 };
    this.hoverItem = null;

    const c = this.canvas;
    c.addEventListener('pointerdown', (e) => this.onDown(e));
    window.addEventListener('pointermove', (e) => this.onMove(e));
    window.addEventListener('pointerup', (e) => this.onUp(e));
    window.addEventListener('pointercancel', () => {
      this.press = null;
      this.cancelDrag();
    });
    c.addEventListener('pointerleave', (e) => {
      if (!this.drag && e.pointerType === 'mouse') this.g.ui.hideTooltip();
    });
    window.addEventListener('keydown', (e) => this.onKey(e));
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    game.ui.onInspectClosed = () => this.deselect(false);
    game.bus.on('state:enter', () => this.deselect());
    // a sale, merge or move can remove or replace the selected hero
    game.bus.on('player:changed', () =>
      queueMicrotask(() => {
        const s = this.selected;
        if (s && (!game.player.findCard(s.item.card.uid) || game.prepView.items.get(s.key) !== s.item)) this.deselect();
      }),
    );
  }

  _local(e) {
    const r = this.canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  get inPrep() {
    return this.g.fsm.is('prep');
  }

  _slop(type) {
    return type === 'mouse' ? 0 : 12;
  }

  // ------------------------------------------------------------------ press / tap / drag

  onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const p = this._local(e);
    const item = this.inPrep ? this.g.prepView.pick(p.x, p.y, { team: 'A', slop: this._slop(e.pointerType) }) : null;
    this.press = { id: e.pointerId, type: e.pointerType, start: p, item };
    if (item) {
      e.preventDefault();
      this.canvas.setPointerCapture?.(e.pointerId);
    }
  }

  _beginDrag(press, e) {
    const g = this.g;
    const it = press.item;
    const found = g.player.findCard(it.card.uid);
    if (!found) return;
    this.deselect();
    this.drag = { item: it, card: found.card, from: found.loc, target: null, valid: false, start: press.start, moved: true, type: press.type };
    g.bus.emit('drag:start', { card: found.card });
    g.prepView.dragKey = it.key;
    g.overlay.showDropTargets({ boardSide: 'A', bench: true });
    g.ui.hideTooltip();
    g.ui.closeInspect();
    g.ui.showSellZone(found.card);
    document.body.classList.add('dragging');
    this._dragTo(this._local(e), e);
  }

  /** Board or bench target under a screen point (feet position), or null. */
  _targetAt(ground) {
    const g = this.g;
    const L = g.layout;
    const slot = L.benchSlotAt(ground.x, ground.z, g.player.bench.length, 0.95);
    if (slot >= 0) return { type: 'bench', index: slot };
    const hex = L.fromWorld(ground.x, ground.z);
    return L.inBounds(hex) ? { type: 'hex', hex } : null;
  }

  _dragTo(p, e) {
    const d = this.drag;
    const g = this.g;
    // a finger hides what it holds: lift the hero above the touch point
    const lift = d.type === 'mouse' ? 0.35 : -0.6;
    const ground = g.renderer.screenToGround(p.x, p.y + lift * g.renderer.pxPerUnit);
    if (!ground) return;
    d.item.view.setGround(ground.x, ground.z);
    d.item.view.elevation = 0.45;
    d.item.view.setGhost(false);

    const overSell = g.ui.isOverSellZone(e.clientX, e.clientY);
    d.sell = overSell;
    d.target = overSell ? null : this._targetAt(ground);
    d.valid = this._valid(d.target, d.from);
    g.overlay.setHover(d.target, d.valid);
  }

  _valid(target, from) {
    if (!target) return false;
    const g = this.g;
    const p = g.player;
    if (target.type === 'bench') return true;
    if (g.layout.sideOf(target.hex) !== 'A') return false;
    const occupant = p.cardAt(target);
    if (from.type === 'bench' && !occupant && p.boardCount >= p.boardCap) return false;
    return true;
  }

  _invalidToast(target) {
    const g = this.g;
    if (target.type === 'hex' && g.layout.sideOf(target.hex) !== 'A') g.ui.toast($t('Place heroes on your half of the Warhex'), 'bad');
    else g.ui.toast($t('Board is full: level up to field more than {0}', g.player.boardCap), 'bad');
  }

  onMove(e) {
    const p = this._local(e);
    this.mouse = p;
    if (this.drag) {
      this._dragTo(p, e);
      return;
    }
    const pr = this.press;
    if (pr && pr.item && pr.id === e.pointerId) {
      const dist = Math.hypot(p.x - pr.start.x, p.y - pr.start.y);
      if (dist > (pr.type === 'mouse' ? 4 : 9) && this.inPrep) {
        this._beginDrag(pr, e);
        this.press = null;
        return;
      }
    }
    if (e.pointerType === 'mouse' && e.target === this.canvas && !pr) this._hover(p, e.clientX, e.clientY);
  }

  onUp(e) {
    const g = this.g;
    if (this.drag) {
      const d = this.drag;
      const p = g.player;
      if (d.sell) {
        const value = p.sellValue(d.card);
        if (p.sell(d.card.uid)) g.ui.toast($t('Sold {0} for {1} gold', heroDef(d.card.heroId).name, value), 'gold');
      } else if (d.target) {
        if (!d.valid) this._invalidToast(d.target);
        else p.move(d.card.uid, d.target);
      }
      this._endDrag();
      return;
    }
    const pr = this.press;
    this.press = null;
    if (!pr || pr.id !== e.pointerId) return;
    const p = this._local(e);
    if (Math.hypot(p.x - pr.start.x, p.y - pr.start.y) > (pr.type === 'mouse' ? 6 : 14)) return;
    this._tap(p, pr);
  }

  /** A tap or click on the board that did not become a drag. */
  _tap(p, pr) {
    const g = this.g;
    const ui = g.ui;
    if (g.fsm.is('result')) {
      ui.resultDismissed = true;
      return;
    }
    if (g.fsm.is('combat') && g.sim) {
      const v = this._pickBattle(p.x, p.y, this._slop(pr.type));
      if (v && v.unit) ui.inspect(ui.heroTooltip(v.unit.heroId, v.unit.star, v.unit), { id: `unit:${v.unit.id}` });
      else ui.closeInspect();
      return;
    }
    if (!this.inPrep) return;
    if (pr.item) {
      if (this.selected && this.selected.key === pr.item.key) this.deselect();
      else this.select(pr.item);
      return;
    }
    const enemy = g.prepView.pick(p.x, p.y, { team: 'B', slop: this._slop(pr.type) });
    if (enemy) {
      this.deselect();
      ui.inspect(ui.heroTooltip(enemy.card.heroId, enemy.card.star, null, enemy.boss, true), { id: `enemy:${enemy.key}` });
      return;
    }
    if (this.selected) {
      const ground = g.renderer.screenToGround(p.x, p.y);
      const target = ground ? this._targetAt(ground) : null;
      const found = g.player.findCard(this.selected.item.card.uid);
      if (target && found) {
        if (this._valid(target, found.loc)) {
          const sel = this.selected;
          this.deselect();
          g.player.move(sel.item.card.uid, target);
        } else this._invalidToast(target);
        return;
      }
    }
    this.deselect();
  }

  select(item) {
    const g = this.g;
    const ui = g.ui;
    this.deselect(false);
    this.selected = { key: item.key, item };
    item.view.setSelected(true);
    g.overlay.showDropTargets({ boardSide: 'A', bench: true });
    const card = item.card;
    const value = g.player.sellValue(card);
    ui.hideTooltip();
    ui.inspect(ui.heroTooltip(card.heroId, card.star), {
      id: `own:${item.key}`,
      actions: [
        {
          id: 'sell',
          cls: 'sell',
          label: $t('Sell for {0}◉', value),
          run: () => {
            if (g.player.sell(card.uid)) ui.toast($t('Sold {0} for {1} gold', heroDef(card.heroId).name, value), 'gold');
            this.deselect();
          },
        },
      ],
    });
  }

  /** Clear the selection; closeInfo = also close the info panel. */
  deselect(closeInfo = true) {
    const s = this.selected;
    if (!s) return;
    this.selected = null;
    s.item.view.setSelected(false);
    if (!this.drag) this.g.overlay.showDropTargets(null);
    this.g.overlay.setHover(null);
    if (closeInfo) this.g.ui.closeInspect();
  }

  _endDrag() {
    const g = this.g;
    this.drag = null;
    g.prepView.dragKey = null;
    g.overlay.showDropTargets(null);
    g.overlay.setHover(null);
    g.ui.showSellZone(null);
    document.body.classList.remove('dragging');
    if (g.fsm.is('prep')) g.prepView.sync(g.player, g.enemy ? g.enemy.units : []);
  }

  cancelDrag() {
    if (this.drag) this._endDrag();
  }

  // ------------------------------------------------------------------ hover (mouse only)

  _hover(p, cx, cy) {
    const g = this.g;
    if (g.fsm.is('prep')) {
      const it = g.prepView.pick(p.x, p.y, { team: null });
      this.hoverItem = it;
      this.canvas.style.cursor = it && it.team === 'A' ? 'grab' : 'default';
      if (it && !(this.selected && this.selected.key === it.key)) g.ui.showTooltip(g.ui.heroTooltip(it.card.heroId, it.card.star, null, it.boss, it.team === 'B'), cx, cy);
      else g.ui.hideTooltip();
      if (this.selected) {
        const ground = g.renderer.screenToGround(p.x, p.y);
        const t = ground && !it ? this._targetAt(ground) : null;
        const found = g.player.findCard(this.selected.item.card.uid);
        g.overlay.setHover(t, found ? this._valid(t, found.loc) : false);
      }
      return;
    }
    this.hoverItem = null;
    this.canvas.style.cursor = 'default';
    if (g.fsm.is('combat') && g.sim) {
      const v = this._pickBattle(p.x, p.y);
      if (v && v.unit) g.ui.showTooltip(g.ui.heroTooltip(v.unit.heroId, v.unit.star, v.unit), cx, cy);
      else g.ui.hideTooltip();
    }
  }

  _pickBattle(x, y, slop = 0) {
    const r = this.g.renderer;
    let best = null;
    let bd = -Infinity;
    for (const v of this.g.battleView.views.values()) {
      if (!v.unit || !v.unit.alive) continue;
      const feet = r.worldToScreen(v.root.position);
      const hpx = (v.barHeight + 0.1) * r.pxPerUnit + slop;
      const wpx = 0.5 * r.pxPerUnit + slop;
      if (x >= feet.x - wpx && x <= feet.x + wpx && y >= feet.y - hpx && y <= feet.y + 0.15 * r.pxPerUnit + slop) {
        const d = v.depth();
        if (d > bd) {
          bd = d;
          best = v;
        }
      }
    }
    return best;
  }

  // ------------------------------------------------------------------ keys

  onKey(e) {
    if (e.repeat && e.code !== 'KeyD') return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const g = this.g;
    if (g.fsm.is('title') || (g.frontEnd && g.frontEnd.modalOpen)) return;
    const ui = g.ui;
    switch (e.code) {
      case 'Space':
        e.preventDefault();
        if (g.fsm.is('prep')) ui.fight();
        else if (g.fsm.is('result')) ui.resultDismissed = true;
        break;
      case 'KeyD':
        ui.reroll();
        break;
      case 'KeyF':
        ui.buyXp();
        break;
      case 'KeyG': {
        const on = g.overlay.toggleGrid();
        ui.toast($t(on ? 'Calibration grid on: compare hex centres with your Blender plate' : 'Calibration grid off'));
        break;
      }
      case 'KeyS':
        ui.toggleSpeed();
        break;
      case 'KeyH':
        ui.toggleHelp();
        break;
      case 'Escape':
        ui.toggleHelp(false);
        this.cancelDrag();
        this.deselect();
        break;
      case 'KeyE': {
        if (!g.fsm.is('prep') || this.drag) break;
        const it = this.hoverItem && this.hoverItem.team === 'A' ? this.hoverItem : this.selected && this.selected.item;
        if (it) {
          const value = g.player.sellValue(it.card);
          if (g.player.sell(it.card.uid)) ui.toast($t('Sold {0} for {1} gold', heroDef(it.card.heroId).name, value), 'gold');
          this.hoverItem = null;
          this.deselect();
          ui.hideTooltip();
        }
        break;
      }
      default:
        if (e.code.startsWith('Digit')) {
          const n = Number(e.code.slice(5));
          if (n >= 1 && n <= 5) ui.buy(n - 1);
        }
    }
  }
}
