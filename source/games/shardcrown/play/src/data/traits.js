/** Trait definitions (data only). Effects are implemented in sim/traits.js keyed by id. */
export const TRAITS = {
  dawnmarch: { id: 'dawnmarch', kind: 'faction', name: 'Dawnmarch Expedition', theme: 'Shieldwall Doctrine', tiers: [2, 4],
    text: ['Allies adjacent to a Dawnmarch hero gain +20 Armor and MR', '+45 Armor and MR; Dawnmarch heroes gain +15% attack speed'] },
  umbral: { id: 'umbral', kind: 'faction', name: 'Umbral Pact', theme: 'Blood Price', tiers: [2, 4],
    text: ['Umbral heroes heal for 15% of damage dealt', '30% healing; every enemy death raises an allied Husk (max 3)'] },
  elderglade: { id: 'elderglade', kind: 'faction', name: 'Elderglade', theme: 'Rootbound', tiers: [2, 4],
    text: ['Elderglade heroes that have not moved for 2 s regenerate 2% max HP per second', '4% per second, plus +20% attack speed while rooted in place'] },
  runeholt: { id: 'runeholt', kind: 'faction', name: 'Runeholt Holds', theme: 'Runic Bulwark', tiers: [2, 4],
    text: ['First time below 50% HP: a rune shield of 25% max HP for 4 s', '45% shield; it bursts for 150 magic damage to adjacent enemies when it ends'] },
  vanguard: { id: 'vanguard', kind: 'class', name: 'Vanguard', tiers: [2, 4, 6],
    text: ['Vanguards gain +25 Armor and MR', '+55 Armor and MR', '+100 Armor and MR'] },
  ranger: { id: 'ranger', kind: 'class', name: 'Ranger', tiers: [2, 3],
    text: ['Each attack grants +6% attack speed (stacks 8 times)', '+12% per attack'] },
  arcanist: { id: 'arcanist', kind: 'class', name: 'Arcanist', tiers: [2, 3],
    text: ['All allies +15 Spell Power, Arcanists +30', 'All allies +30 Spell Power, Arcanists +60'] },
  berserker: { id: 'berserker', kind: 'class', name: 'Berserker', tiers: [2, 3],
    text: ['Below 50% HP: +40% attack speed and 10% healing from damage', '+80% attack speed and 20% healing'] },
  mystic: { id: 'mystic', kind: 'class', name: 'Mystic', tiers: [2, 3],
    text: ['All allies +15 MR and +2 mana per second', '+30 MR and +4 mana per second'] },
  shade: { id: 'shade', kind: 'class', name: 'Shade', tiers: [2],
    text: ['At combat start Shades leap to the enemy back row and gain +30% critical chance for 4 s'] },
};

for (const t of Object.values(TRAITS)) {
  $t.data(t, ['name', 'theme']);
  t.text = t.text.map((x) => $t(x));
}

/**
 * Count unique heroes per trait for a list of unit-like objects ({ heroId } with def lookups).
 * Summons never count. Returns { traitId: { count, tier (0 = inactive), def } }.
 */
export function countTraits(units, heroDef) {
  const seen = new Set();
  const counts = {};
  for (const u of units) {
    const def = heroDef(u.heroId);
    if (!def || def.summon || seen.has(def.id)) continue;
    seen.add(def.id);
    for (const t of [def.faction, ...def.classes]) counts[t] = (counts[t] || 0) + 1;
  }
  const out = {};
  for (const [id, count] of Object.entries(counts)) {
    const def = TRAITS[id];
    if (!def) continue;
    let tier = 0;
    def.tiers.forEach((th, i) => {
      if (count >= th) tier = i + 1;
    });
    out[id] = { id, count, tier, def };
  }
  return out;
}
