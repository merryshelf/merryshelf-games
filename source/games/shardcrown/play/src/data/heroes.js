/**
 * Hero roster — plain data only (no logic). Skill behaviour lives in sim/skills.js,
 * keyed by `skill.id`. `phase` groups content: heroes and Oathbonds above
 * RULES.phase stay out of the shop and enemy armies (the final boss uses 9).
 *
 * Stats are 1-star values. Stars multiply hp and ad by STAR_MULT.
 * Skill `values` are arrays indexed by star - 1.
 */
export const STAR_MULT = [1, 1.8, 3.24];

export const FACTIONS = {
  dawnmarch: { id: 'dawnmarch', name: 'Dawnmarch Expedition', short: 'Dawnmarch', color: '#e0b04a', dark: '#2b4f8f', glyph: '☀' },
  umbral: { id: 'umbral', name: 'Umbral Pact', short: 'Umbral', color: '#9a63e6', dark: '#2a1640', glyph: '☾' },
  elderglade: { id: 'elderglade', name: 'Elderglade', short: 'Elderglade', color: '#4fbf6a', dark: '#163a24', glyph: '❦' },
  runeholt: { id: 'runeholt', name: 'Runeholt Holds', short: 'Runeholt', color: '#e07a3c', dark: '#3d2212', glyph: '⚒' },
};

export const CLASSES = {
  vanguard: { id: 'vanguard', name: 'Vanguard', glyph: '⛨' },
  ranger: { id: 'ranger', name: 'Ranger', glyph: '➶' },
  arcanist: { id: 'arcanist', name: 'Arcanist', glyph: '✦' },
  berserker: { id: 'berserker', name: 'Berserker', glyph: '⚔' },
  mystic: { id: 'mystic', name: 'Mystic', glyph: '❂' },
  shade: { id: 'shade', name: 'Shade', glyph: '◐' },
};

export const COST_COLORS = { 1: '#a7b0ba', 2: '#45c46f', 3: '#3f96ea', 4: '#b863f2', 5: '#f4c542' };

const h = (o) => ({ attackWindup: o.stats.range > 1 ? 0.38 : 0.32, projectile: o.stats.range > 1 ? 'arrow' : null, ...o });

export const HEROES = {
  tamsin: h({
    id: 'tamsin', name: 'Tamsin Hale', title: 'Dawnmarch Pikeguard', cost: 1, faction: 'dawnmarch', classes: ['vanguard'], role: 'Frontline tank', phase: 2,
    weapon: 'pike', glyph: 'T',
    stats: { hp: 650, ad: 45, as: 0.6, range: 1, armor: 40, mr: 30, mana: 30, manaMax: 80 },
    skill: { id: 'holdTheLine', name: 'Hold the Line', values: { shield: [250, 375, 600] },
      text: 'Gains a {shield} shield for 4 s and taunts enemies within 2 hexes for 2.5 s.' },
  }),
  brannoc: h({
    id: 'brannoc', name: 'Brannoc Stoutaxe', title: 'Hill Dwarf Axeman', cost: 1, faction: 'runeholt', classes: ['vanguard'], role: 'Frontline tank', phase: 1,
    weapon: 'axe', glyph: 'B', scale: 0.92,
    stats: { hp: 660, ad: 57, as: 0.65, range: 1, armor: 38, mr: 28, mana: 25, manaMax: 70 },
    skill: { id: 'hearthquake', name: 'Hearthquake Cleave', values: { damage: [150, 225, 360], armor: [30, 30, 30] },
      text: 'Slams the ground for {damage} physical damage to adjacent enemies and gains +30 Armor for 4 s.' },
    oathbonds: ['skyfall'],
  }),
  lysa: h({
    id: 'lysa', name: 'Lysa Thornwhisper', title: 'Woodland Elf Archer', cost: 1, faction: 'elderglade', classes: ['ranger'], role: 'Marksman', phase: 1,
    weapon: 'bow', glyph: 'L',
    stats: { hp: 450, ad: 50, as: 0.75, range: 4, armor: 15, mr: 15, mana: 0, manaMax: 60 },
    skill: { id: 'thornvolley', name: 'Thornvolley', values: { damage: [140, 210, 330] },
      text: 'Fires an arrow at each of the 3 nearest enemies for {damage} physical damage.' },
    oathbonds: ['skyfall'],
  }),
  morrow: h({
    id: 'morrow', name: 'Morrow', title: 'Grave Acolyte', cost: 1, faction: 'umbral', classes: ['mystic'], role: 'Summoner', phase: 2,
    weapon: 'scythe', glyph: 'M', projectile: 'bolt',
    stats: { hp: 480, ad: 35, as: 0.6, range: 3, armor: 15, mr: 25, mana: 30, manaMax: 70 },
    skill: { id: 'raiseHusk', name: 'Raise Husk', values: { huskHp: [400, 600, 950], heal: [120, 180, 280] },
      text: 'Raises a Husk with {huskHp} HP beside the nearest enemy and heals the most wounded ally for {heal}.' },
    oathbonds: ['requiem'],
  }),
  kael: h({
    id: 'kael', name: 'Kael Duskryn', title: 'Wandering Ranger', cost: 2, faction: 'dawnmarch', classes: ['ranger'], role: 'Marksman', phase: 1,
    weapon: 'longbow', glyph: 'K',
    stats: { hp: 580, ad: 64, as: 0.78, range: 4, armor: 22, mr: 22, mana: 25, manaMax: 80 },
    skill: { id: 'huntersMark', name: "Hunter's Mark", values: { damage: [220, 330, 520], amp: [0.2, 0.25, 0.3] },
      text: 'A piercing shot at the most valuable enemy for {damage} physical damage; marks it for 6 s so it takes +{amp%} damage.' },
    oathbonds: ['starfall'],
  }),
  grokka: h({
    id: 'grokka', name: 'Grokka Bloodsworn', title: 'Orc Berserker', cost: 2, faction: 'umbral', classes: ['berserker'], role: 'Bruiser', phase: 1,
    weapon: 'greataxe', glyph: 'G', scale: 1.05,
    stats: { hp: 820, ad: 74, as: 0.72, range: 1, armor: 38, mr: 28, mana: 20, manaMax: 60 },
    skill: { id: 'bloodrage', name: 'Bloodrage', values: { as: [0.6, 0.8, 1.2] },
      text: 'For 5 s gains +{as%} attack speed and his attacks cleave every enemy adjacent to the target for 50% damage.' },
  }),
  oldbark: h({
    id: 'oldbark', name: 'Oldbark', title: 'Treant Guardian', cost: 2, faction: 'elderglade', classes: ['vanguard'], role: 'Frontline tank', phase: 1,
    weapon: 'branch', glyph: 'O', scale: 1.12,
    stats: { hp: 850, ad: 45, as: 0.55, range: 1, armor: 45, mr: 35, mana: 40, manaMax: 100 },
    skill: { id: 'graspingRoots', name: 'Grasping Roots', values: { root: [1.5, 2, 2.5], heal: [250, 375, 600] },
      text: 'Roots enemies within 2 hexes for {root} s and heals himself {heal} over 3 s.' },
    oathbonds: ['sanctuary'],
  }),
  dagna: h({
    id: 'dagna', name: 'Dagna Emberbraid', title: 'Runesmith', cost: 2, faction: 'runeholt', classes: ['mystic'], role: 'Support', phase: 1,
    weapon: 'hammer', glyph: 'D', scale: 0.92, projectile: 'ember',
    stats: { hp: 550, ad: 40, as: 0.65, range: 3, armor: 25, mr: 30, mana: 30, manaMax: 80 },
    skill: { id: 'wardRune', name: 'Ward-Rune', values: { shield: [220, 330, 520], burst: [100, 150, 240] },
      text: 'Shields the 2 lowest-HP allies for {shield} for 4 s; each ward bursts for {burst} magic damage to adjacent enemies when it ends.' },
    oathbonds: ['anvil'],
  }),
  isolde: h({
    id: 'isolde', name: 'Ser Isolde Dawnbrand', title: 'Radiant Paladin', cost: 3, faction: 'dawnmarch', classes: ['vanguard', 'mystic'], role: 'Frontline healer', phase: 2,
    weapon: 'sword', glyph: 'I',
    stats: { hp: 800, ad: 58, as: 0.65, range: 1, armor: 42, mr: 38, mana: 30, manaMax: 90 },
    skill: { id: 'consecration', name: 'Consecration', values: { heal: [40, 62, 105], damage: [44, 66, 115] },
      text: 'Hallows a radius-2 area for 4 s: allies heal {heal}/s, enemies take {damage} magic damage/s.' },
    oathbonds: ['sanctuary'],
  }),
  vexmora: h({
    id: 'vexmora', name: 'Vexmora', title: 'Shadow Warlock', cost: 3, faction: 'umbral', classes: ['arcanist'], role: 'Caster', phase: 1,
    weapon: 'orb', glyph: 'V', projectile: 'shadowbolt',
    stats: { hp: 650, ad: 45, as: 0.7, range: 4, armor: 20, mr: 30, mana: 20, manaMax: 80 },
    skill: { id: 'soulSiphon', name: 'Soul Siphon', values: { damage: [520, 780, 1300] },
      text: '2 s channel on her target for {damage} magic damage, healing for 50% of it. A target killed by the siphon rises as an allied Husk.' },
    oathbonds: ['requiem'],
  }),
  ilyra: h({
    id: 'ilyra', name: 'Ilyra Moonshade', title: 'Glade Stalker', cost: 3, faction: 'elderglade', classes: ['ranger', 'shade'], role: 'Assassin', phase: 2,
    weapon: 'daggers', glyph: 'Y',
    stats: { hp: 650, ad: 70, as: 0.8, range: 2, armor: 25, mr: 25, mana: 0, manaMax: 50 },
    skill: { id: 'moonlitPounce', name: 'Moonlit Pounce', values: { mult: [2.75, 3, 3.75] },
      text: 'Blinks beside the lowest-HP enemy within 4 hexes and strikes for {mult%} attack damage; a kill lets her pounce again at once.' },
  }),
  maelis: h({
    id: 'maelis', name: 'Maelis the Grey', title: 'Grey Archmage', cost: 4, faction: 'dawnmarch', classes: ['arcanist'], role: 'Caster', phase: 1,
    weapon: 'staff', glyph: 'Æ', projectile: 'arcane', scale: 1.02,
    stats: { hp: 700, ad: 50, as: 0.7, range: 4, armor: 25, mr: 35, mana: 30, manaMax: 90 },
    skill: { id: 'arcaneBarrage', name: 'Arcane Barrage', values: { damage: [115, 172, 460] },
      text: '6 arcane missiles split among enemies within 2 hexes of the current target, {damage} magic damage each.' },
    oathbonds: ['starfall'],
  }),
  morvane: h({
    id: 'morvane', name: 'Ser Morvane', title: 'The Shadow Knight', cost: 4, faction: 'umbral', classes: ['berserker', 'shade'], role: 'Bruiser', phase: 2,
    weapon: 'greatsword', glyph: 'Ʋ', scale: 1.08,
    stats: { hp: 950, ad: 80, as: 0.7, range: 1, armor: 45, mr: 35, mana: 30, manaMax: 80 },
    skill: { id: 'oathbreakerCharge', name: "Oathbreaker's Charge", values: { damage: [350, 525, 1300] },
      text: 'Charges through the farthest enemy within 4 hexes for {damage} physical damage to every enemy on the line; gains a shield of 40% of damage dealt.' },
    oathbonds: ['requiem'],
  }),
  cinderheart: h({
    id: 'cinderheart', name: 'Cinderheart', title: 'Flame Golem', cost: 4, faction: 'runeholt', classes: ['vanguard'], role: 'Frontline tank', phase: 2,
    weapon: 'fists', glyph: 'C', scale: 1.2,
    stats: { hp: 1200, ad: 65, as: 0.55, range: 1, armor: 55, mr: 45, mana: 60, manaMax: 120 },
    skill: { id: 'magmaCore', name: 'Magma Core', values: { damage: [250, 400, 1000], burn: [30, 45, 120] },
      text: 'Erupts for {damage} magic damage within 2 hexes, burns for {burn}/s for 4 s and takes 25% less damage for 4 s.' },
    oathbonds: ['anvil'],
  }),
  mossfang: h({
    id: 'mossfang', name: 'Mossfang', title: 'the Elder Wyrm', cost: 5, faction: 'elderglade', classes: ['arcanist'], role: 'Legendary caster', phase: 2,
    weapon: 'wyrm', glyph: 'W', scale: 1.35, projectile: 'spore',
    stats: { hp: 1200, ad: 70, as: 0.65, range: 3, armor: 40, mr: 40, mana: 50, manaMax: 120 },
    skill: { id: 'sporeGale', name: 'Spore Gale', values: { damage: [550, 850, 4000], heal: [200, 300, 1500] },
      text: 'A 3-hex cone for {damage} magic damage that roots for 1.5 s and heals allies in the cone {heal}. Passive: once below 30% HP, invulnerable 2 s and heals 30%.' },
  }),
  thrain: h({
    id: 'thrain', name: 'Thrain Deepforge', title: 'the Anvil King', cost: 5, faction: 'runeholt', classes: ['vanguard', 'berserker'], role: 'Legendary bruiser', phase: 2,
    weapon: 'anvil', glyph: 'Þ', scale: 1.1,
    stats: { hp: 1200, ad: 88, as: 0.68, range: 1, armor: 50, mr: 45, mana: 30, manaMax: 100 },
    skill: { id: 'verdict', name: 'Verdict of the Deep', values: { damage: [420, 650, 4000], stun: [1.75, 2, 4] },
      text: 'Leaps to the hex that hits the most enemies and slams for {damage} physical damage in a 1-hex radius, stunning for {stun} s.' },
    oathbonds: ['anvil'],
  }),
};

/** Summon used by Umbral effects. Not purchasable. */
export const HUSK = h({
  id: 'husk', name: 'Husk', title: 'Risen Dead', cost: 0, faction: 'umbral', classes: [], role: 'Summon', phase: 1, summon: true,
  weapon: 'claws', glyph: '☠', scale: 0.85,
  stats: { hp: 400, ad: 35, as: 0.7, range: 1, armor: 10, mr: 10, mana: 0, manaMax: 0 },
  skill: null,
});

/** Final boss. Not purchasable. */
export const HOLLOW_KING = h({
  id: 'hollowking', name: 'The Hollow King', title: 'Last Bearer of the Shardcrown', cost: 6, faction: 'umbral', classes: [], role: 'Final boss', phase: 9, boss: true,
  weapon: 'kingsword', glyph: '♛', scale: 1.15,
  stats: { hp: 16000, ad: 240, as: 0.66, range: 1, armor: 65, mr: 65, mana: 0, manaMax: 90 },
  skill: { id: 'sunder', name: 'Sunder the Living', values: { damage: [420, 420, 420] },
    text: 'Cleaves every enemy within 2 hexes for {damage} physical damage and freezes them for 1 s.' },
});

export const ALL_UNITS = { ...HEROES, husk: HUSK, hollowking: HOLLOW_KING };

/* In the player's language. `short` is the name on cards and in lists. */
for (const d of Object.values(ALL_UNITS)) {
  d.short = $t(d.boss ? 'King' : d.name.replace(/^Ser /, '').split(' ')[0]);
  $t.data(d, ['name', 'title', 'role']);
  if (d.skill) $t.data(d.skill, ['name', 'text']);
}
$t.data(Object.values(FACTIONS), ['name', 'short']);
$t.data(Object.values(CLASSES), ['name']);

export function heroDef(id) {
  return ALL_UNITS[id];
}

export function phaseHeroes(phase = 1) {
  return Object.values(HEROES).filter((d) => d.phase <= phase);
}

/** Render a skill's text with values for a given star ("150 / 225 / 360" when star is omitted). */
export function skillText(def, star = 0) {
  if (!def.skill) return '';
  return def.skill.text.replace(/\{(\w+)(%?)\}/g, (_, k, pct) => {
    const arr = def.skill.values[k];
    if (!arr) return k;
    const fmt = (v) => (pct ? `${Math.round(v * 100)}%` : `${v}`);
    if (star) return fmt(arr[star - 1]);
    return arr.map(fmt).join(' / ');
  });
}
