import { RULES } from '../data/rules.js';
import { heroDef } from '../data/heroes.js';
import { key, fromKey } from '../hex/Hex.js';
import { trialMods } from '../data/trials.js';
import { SHARDS } from '../data/shards.js';

let NEXT_UID = 1;
export const newCard = (heroId, star = 1) => ({ uid: `c${NEXT_UID++}`, heroId, star });

/**
 * Player state and every action the UI can take. Emits 'player:changed' on the app
 * bus after each change. Pure game rules: no rendering here.
 */
export class Player {
  constructor(bus, layout, shop) {
    this.bus = bus;
    this.layout = layout;
    this.shop = shop;
    this.reset();
  }

  reset(trial = 0) {
    this.trial = trial; // Crown Trial of this run (data/trials.js)
    this.hp = RULES.startHp + trialMods(trial).startHp;
    this.gold = RULES.startGold;
    this.level = RULES.startLevel;
    this.xp = 0;
    this.round = 1;
    this.streak = 0; // + wins / - losses
    this.bench = new Array(RULES.benchSize).fill(null);
    this.board = new Map(); // hexKey -> card
    this.history = [];
    this.lastBoard = null;
    this.shards = []; // Crown Shard ids, in the order they were taken
    this.draft = null; // open Crown Shard offer { round, ids, rerolled }
    this.retry = 0; // attempts at the last boss
  }

  hasShard(id) {
    return this.shards.includes(id);
  }

  /** Take a Crown Shard; one-off gifts are paid out at once. */
  addShard(id) {
    const s = SHARDS[id];
    if (!s || this.hasShard(id)) return false;
    this.shards.push(id);
    if (s.v.gold) this.gold += s.v.gold;
    if (s.v.xpNow) this.addXp(s.v.xpNow);
    this.bus.emit('player:shard', { shard: s });
    this.changed('shard');
    return true;
  }

  changed(reason = '') {
    this.bus.emit('player:changed', { player: this, reason });
  }

  get boardCount() {
    return this.board.size;
  }

  get boardCap() {
    return this.level + (this.hasShard('many') ? SHARDS.many.v.cap : 0);
  }

  get xpNeeded() {
    return RULES.xpToNext[this.level] || 0;
  }

  boardEntries() {
    return Array.from(this.board.entries()).map(([k, card]) => ({ card, hex: fromKey(k) }));
  }

  allCards() {
    return [...this.board.values(), ...this.bench.filter(Boolean)];
  }

  findCard(uid) {
    for (const [k, c] of this.board) if (c.uid === uid) return { card: c, loc: { type: 'hex', hex: fromKey(k) } };
    const i = this.bench.findIndex((c) => c && c.uid === uid);
    if (i >= 0) return { card: this.bench[i], loc: { type: 'bench', index: i } };
    return null;
  }

  cardAt(loc) {
    if (loc.type === 'bench') return this.bench[loc.index] || null;
    return this.board.get(key(loc.hex)) || null;
  }

  _remove(uid) {
    for (const [k, c] of this.board) if (c.uid === uid) return this.board.delete(k);
    const i = this.bench.findIndex((c) => c && c.uid === uid);
    if (i >= 0) this.bench[i] = null;
    return i >= 0;
  }

  _put(card, loc) {
    if (loc.type === 'bench') this.bench[loc.index] = card;
    else this.board.set(key(loc.hex), card);
  }

  freeBenchSlot() {
    return this.bench.findIndex((c) => !c);
  }

  // ------------------------------------------------------------------ economy

  sellValue(card) {
    const cost = heroDef(card.heroId).cost;
    return cost * 3 ** (card.star - 1) - (card.star > 1 && cost > 1 ? 1 : 0);
  }

  canBuy(heroId) {
    const def = heroDef(heroId);
    if (!def || this.gold < def.cost) return false;
    if (this.freeBenchSlot() >= 0) return true;
    // a full bench still allows a buy that completes a 3-copy merge
    return this.allCards().filter((c) => c.heroId === heroId && c.star === 1).length >= 2;
  }

  buy(slotIndex) {
    const heroId = this.shop.offers[slotIndex];
    if (!heroId || !this.canBuy(heroId)) return false;
    const def = heroDef(heroId);
    this.gold -= def.cost;
    this.shop.take(slotIndex);
    const card = newCard(heroId, 1);
    const slot = this.freeBenchSlot();
    if (slot >= 0) this.bench[slot] = card;
    else this._mergeWithIncoming(card);
    const merged = this.checkMerges(card);
    this.bus.emit('player:bought', { card, merged });
    this.changed('buy');
    return true;
  }

  _mergeWithIncoming(card) {
    // bench full: the incoming copy plus two owned 1-star copies merge immediately
    const copies = this.allCards().filter((c) => c.heroId === card.heroId && c.star === 1);
    const keep = copies.find((c) => this.findCard(c.uid).loc.type === 'hex') || copies[0];
    const other = copies.find((c) => c !== keep);
    if (other) this._remove(other.uid);
    keep.star = 2;
    this.bus.emit('player:merged', { card: keep, star: 2 });
  }

  /** Merge 3 copies of the same hero and star into one of star+1; cascades. */
  checkMerges(hint = null) {
    let merged = null;
    let again = true;
    while (again) {
      again = false;
      const groups = new Map();
      for (const c of this.allCards()) {
        if (c.star >= 3) continue;
        const k = `${c.heroId}:${c.star}`;
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(c);
      }
      for (const list of groups.values()) {
        if (list.length < 3) continue;
        const three = list.slice(0, 3);
        const keep = three.find((c) => this.findCard(c.uid).loc.type === 'hex') || three[0];
        for (const c of three) if (c !== keep) this._remove(c.uid);
        keep.star += 1;
        merged = keep;
        this.bus.emit('player:merged', { card: keep, star: keep.star });
        again = true;
        break;
      }
    }
    return merged;
  }

  sell(uid) {
    const found = this.findCard(uid);
    if (!found) return false;
    const value = this.sellValue(found.card);
    this._remove(uid);
    this.gold += value;
    this.shop.returnCard(found.card);
    this.bus.emit('player:sold', { card: found.card, value });
    this.changed('sell');
    return true;
  }

  reroll() {
    if (this.gold < RULES.rerollCost) return false;
    this.gold -= RULES.rerollCost;
    this.shop.roll(this.level);
    this.changed('reroll');
    return true;
  }

  buyXp() {
    if (this.gold < RULES.xpCost || this.level >= RULES.maxLevel) return false;
    this.gold -= RULES.xpCost;
    this.addXp(RULES.xpPerBuy);
    this.changed('xp');
    return true;
  }

  addXp(n) {
    this.xp += n;
    while (this.level < RULES.maxLevel && this.xp >= this.xpNeeded) {
      this.xp -= this.xpNeeded;
      this.level++;
      this.bus.emit('player:levelUp', { level: this.level });
    }
    if (this.level >= RULES.maxLevel) this.xp = 0;
  }

  // ------------------------------------------------------------------ placement

  /**
   * Move a card to a location (board hex on your half, or bench slot). Swaps with
   * an occupant. Returns false if the move is illegal (team cap, wrong half).
   */
  move(uid, to) {
    const found = this.findCard(uid);
    if (!found) return false;
    const from = found.loc;
    if (to.type === 'hex') {
      if (!this.layout.inBounds(to.hex) || this.layout.sideOf(to.hex) !== 'A') return false;
      const occupant = this.cardAt(to);
      if (from.type === 'bench' && !occupant && this.boardCount >= this.boardCap) return false;
    } else if (to.type === 'bench') {
      if (to.index < 0 || to.index >= this.bench.length) return false;
    } else return false;
    const occupant = this.cardAt(to);
    if (occupant && occupant.uid === uid) return true;
    this._remove(uid);
    if (occupant) {
      this._remove(occupant.uid);
      this._put(occupant, from);
    }
    this._put(found.card, to);
    this.changed('move');
    return true;
  }

  /** Fill empty board slots from the bench up to the cap (used when Fight is pressed with room left). */
  autoFill() {
    const order = [3, 2, 4, 1, 5, 0, 6];
    let moved = false;
    while (this.boardCount < this.boardCap) {
      const i = this.bench.findIndex(Boolean);
      if (i < 0) break;
      const card = this.bench[i];
      const melee = heroDef(card.heroId).stats.range <= 1;
      const rows = melee ? [3, 2, 1, 0] : [0, 1, 2, 3];
      let placed = false;
      for (const row of rows) {
        for (const col of order) {
          const hex = this.layout.fromOffset(col, row);
          if (!this.board.has(key(hex))) {
            this.bench[i] = null;
            this.board.set(key(hex), card);
            placed = true;
            break;
          }
        }
        if (placed) break;
      }
      if (!placed) break;
      moved = true;
    }
    if (moved) this.changed('autofill');
    return moved;
  }

  armyForBattle() {
    return this.boardEntries().map(({ card, hex }) => ({ heroId: card.heroId, star: card.star, hex, cardId: card.uid }));
  }

  // ------------------------------------------------------------------ rounds

  startRoundIncome() {
    const interest = Math.min(RULES.maxInterest + (this.hasShard('hoard') ? SHARDS.hoard.v.interest : 0), Math.floor(this.gold / 10));
    const streak = Math.min(3, Math.floor(Math.abs(this.streak) / 2));
    const income = RULES.baseIncome + interest + streak + (this.hasShard('coin') ? SHARDS.coin.v.income : 0);
    this.gold += income;
    this.addXp(RULES.xpPerRound + (this.hasShard('veteran') ? SHARDS.veteran.v.xp : 0));
    return { income, interest, streak };
  }

  applyResult(won, damage) {
    if (won) {
      this.gold += RULES.winBonus;
      this.streak = this.streak > 0 ? this.streak + 1 : 1;
    } else {
      this.hp = Math.max(0, this.hp - damage);
      this.streak = this.streak < 0 ? this.streak - 1 : -1;
    }
  }
}
