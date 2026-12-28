/**
 * Oathbond definitions — data only. Detection predicates live in oathbond/rules.js,
 * execution scripts in oathbond/scripts/, presentation in render/VfxCues.js.
 */
export const OATHBONDS = {
  skyfall: {
    id: 'skyfall', name: 'Skyfall Barrage', phase: 1,
    members: [{ hero: 'brannoc', role: 'initiator' }, { hero: 'lysa', role: 'payload' }],
    initiator: 'brannoc', maxDistance: 2, cooldown: 10,
    // scaling uses Lysa's star level (index = star - 1)
    values: { waveDamage: [80, 120, 190], waveAdRatio: 0.4, waves: 3, pinned: 2, shieldPctOfBrannocHp: 0.3, skybornAs: 0.4, brannocArmor: 30 },
    colors: ['#e07a3c', '#4fbf6a'],
    summary: 'Brannoc hurls Lysa over the densest enemy cluster; three arrow waves rain down.',
    condition: 'Brannoc casts with Lysa within 2 hexes',
  },
  starfall: {
    id: 'starfall', name: 'Starfall Sigil', phase: 1,
    members: [{ hero: 'kael', role: 'arms' }, { hero: 'maelis', role: 'fires' }],
    initiator: 'maelis', maxDistance: null, cooldown: 0, sigilDuration: 8, armMana: 45,
    // scaling uses Maelis's star level
    values: { stars: 6, starDamage: [120, 180, 500], chainPct: 0.5, chainRadius: 2, chainCount: 2, collapsePct: 0.15, collapseCap: [600, 900, 2000] },
    colors: ['#e0b04a', '#8f7bff'],
    summary: "Kael's mark becomes a Sigil; Maelis calls six stars onto it, chaining to neighbours, then the Sigil implodes.",
    condition: "Maelis casts while Kael's Sigil is alive",
  },
  requiem: {
    id: 'requiem', name: 'Hollow Requiem', phase: 2,
    members: [{ hero: 'vexmora', role: 'initiator' }, { hero: 'morrow', role: 'fuel' }, { hero: 'morvane', role: 'amplifier', optional: true }],
    initiator: 'vexmora', minHusks: 2, cooldown: 8, colors: ['#9a63e6', '#7dffb0'],
    // scaling uses Vexmora's star level; every Husk adds to the wave
    values: { damage: [170, 255, 620], perHusk: [70, 105, 260], maxHusks: 5, heal: 0.25, weaken: 0.25, weakenDur: 4, amplified: 1.35 },
    summary: 'Your Husks are torn apart and their souls burst across the whole board. With Ser Morvane alive the wave hits 35% harder.',
    condition: 'Morrow opens with a Husk; Vexmora casts with 2 or more alive',
  },
  sanctuary: {
    id: 'sanctuary', name: 'Sunroot Sanctuary', phase: 2,
    members: [{ hero: 'isolde', role: 'initiator' }, { hero: 'oldbark', role: 'anchor' }],
    initiator: 'isolde', maxDistance: 2, cooldown: 10, colors: ['#e0b04a', '#4fbf6a'],
    values: { heal: [70, 105, 220], damage: [65, 95, 210], duration: 6, radius: 2, dr: 0.3, root: 1.5 },
    summary: 'A tree of light grows around Oldbark: allies inside heal and take 30% less damage for 6 s, enemies are rooted and burn.',
    condition: 'Isolde casts with Oldbark within 2 hexes',
  },
  anvil: {
    id: 'anvil', name: 'Anvil of the Deep', phase: 2,
    members: [{ hero: 'thrain', role: 'initiator' }, { hero: 'cinderheart', role: 'vessel' }, { hero: 'dagna', role: 'amplifier', optional: true }],
    initiator: 'thrain', maxDistance: 3, cooldown: 15, colors: ['#e07a3c', '#ffb347'],
    values: { strikes: 3, strikeDamage: [160, 240, 900], shield: 0.6, ad: 1.2, as: 0.35, dr: 0.25, duration: 8, splash: 0.6, ward: [250, 375, 900] },
    summary: 'Three hammer blows reforge Cinderheart into a Molten Titan for 8 s: huge, shielded, and every punch splashes fire. Dagna adds a ward.',
    condition: 'Thrain casts with Cinderheart within 3 hexes',
  },
};

for (const b of Object.values(OATHBONDS)) {
  $t.data(b, ['name', 'summary', 'condition']);
  $t.data(b.members, ['role']);
}

export function requiredMembers(bond) {
  return bond.members.filter((m) => !m.optional).map((m) => m.hero);
}
