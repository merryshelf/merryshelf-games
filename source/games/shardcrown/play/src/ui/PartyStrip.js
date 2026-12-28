import { heroDef, FACTIONS, COST_COLORS } from '../data/heroes.js';
import { el } from './html.js';

/**
 * Your heroes during a battle, one card each: portrait, health, shield, mana, damage dealt.
 * The card flares when its hero casts. Elements are reused; only styles change per tick.
 */
export class PartyStrip {
  constructor(root, assets, onTap) {
    this.root = root;
    this.assets = assets;
    this.cards = new Map();
    root.addEventListener('click', (e) => {
      const c = e.target.closest('[data-unit]');
      if (c) onTap(c.dataset.unit);
    });
  }

  start(sim) {
    this.root.innerHTML = '';
    this.cards.clear();
    const mine = sim.units.filter((u) => u.team === 'A' && !u.isSummon);
    this.root.style.setProperty('--n', mine.length);
    this.root.style.setProperty('--cols', mine.length > 5 ? Math.ceil(mine.length / 2) : Math.max(4, mine.length)); // phones: two full rows
    this.root.dataset.n = mine.length;
    for (const u of mine) {
      const d = heroDef(u.heroId);
      const c = el('div', 'pcard', `<div class="pc-face"><img src="${this.assets.portraitURL(u.heroId)}" alt=""><span class="pc-star">${'★'.repeat(u.star)}</span></div>
        <div class="pc-bar hp"><i class="lag"></i><i class="fill"></i><i class="shield"></i></div><div class="pc-bar mana"><i class="fill"></i></div>
        <div class="pc-dmg"><i></i><b>0</b></div>`);
      c.dataset.unit = u.id;
      c.title = d.name;
      c.style.setProperty('--cc', COST_COLORS[d.cost] || '#888');
      c.style.setProperty('--fc', FACTIONS[d.faction].color);
      this.root.appendChild(c);
      const q = (s) => c.querySelector(s);
      this.cards.set(u.id, { el: c, unit: u, hp: q('.hp .fill'), lag: q('.hp .lag'), shield: q('.hp .shield'), mana: q('.mana .fill'), dmg: q('.pc-dmg b'), bar: q('.pc-dmg i') });
    }
    this.update();
  }

  update() {
    let max = 1;
    for (const { unit } of this.cards.values()) max = Math.max(max, unit.dmgDealt);
    for (const c of this.cards.values()) {
      const u = c.unit;
      const hp = Math.max(0, u.hp / u.maxHp);
      c.hp.style.transform = c.lag.style.transform = `scaleX(${hp.toFixed(3)})`;
      c.shield.style.transform = `scaleX(${Math.min(1, u.shieldTotal / u.maxHp).toFixed(3)})`;
      c.mana.style.transform = `scaleX(${(u.manaMax ? Math.min(1, u.mana / u.manaMax) : 0).toFixed(3)})`;
      c.bar.style.transform = `scaleX(${(u.dmgDealt / max).toFixed(3)})`;
      const t = u.dmgDealt >= 10000 ? `${(u.dmgDealt / 1000).toFixed(1)}k` : String(Math.round(u.dmgDealt));
      if (c.dmg.textContent !== t) c.dmg.textContent = t;
      c.el.classList.toggle('dead', !u.alive);
      c.el.classList.toggle('low', u.alive && hp < 0.3);
    }
  }

  cast(unit) {
    const c = this.cards.get(unit.id);
    if (!c) return;
    c.el.classList.remove('cast');
    void c.el.offsetWidth;
    c.el.classList.add('cast');
  }
}
