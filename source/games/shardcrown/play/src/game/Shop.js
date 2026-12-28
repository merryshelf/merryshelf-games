import { RULES } from '../data/rules.js';
import { phaseHeroes, heroDef } from '../data/heroes.js';

/** Shared hero pool and the 5-slot shop. Copies bought leave the pool; sold copies return. */
export class Shop {
  constructor(rng, phase = RULES.phase) {
    this.rng = rng;
    this.heroes = phaseHeroes(phase);
    this.pool = new Map();
    for (const d of this.heroes) this.pool.set(d.id, RULES.poolSize[d.cost]);
    this.offers = new Array(RULES.shopSize).fill(null);
    this.locked = false;
  }

  roll(level) {
    for (const id of this.offers) if (id) this.pool.set(id, this.pool.get(id) + 1);
    const odds = RULES.shopOdds[level] || RULES.shopOdds[RULES.maxLevel];
    for (let i = 0; i < this.offers.length; i++) {
      // only costs that exist in this phase's roster and still have copies
      const weights = odds.map((w, c) => (this.heroes.some((h) => h.cost === c + 1 && this.pool.get(h.id) > 0) ? w : 0));
      if (weights.every((w) => w === 0)) {
        this.offers[i] = null;
        continue;
      }
      const cost = this.rng.weighted(weights) + 1;
      const candidates = this.heroes.filter((h) => h.cost === cost);
      const w = candidates.map((h) => this.pool.get(h.id));
      const pick = candidates[this.rng.weighted(w)];
      this.offers[i] = pick.id;
      this.pool.set(pick.id, this.pool.get(pick.id) - 1);
    }
  }

  take(i) {
    this.offers[i] = null; // the copy already left the pool when offered
  }

  returnCard(card) {
    const copies = 3 ** (card.star - 1);
    if (this.pool.has(card.heroId)) this.pool.set(card.heroId, this.pool.get(card.heroId) + copies);
  }

  cost(heroId) {
    return heroDef(heroId).cost;
  }
}
