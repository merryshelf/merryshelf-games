/**
 * Crown Shards: the relics you draft during a run (data only). Combat effects live in
 * sim/shards.js, economy effects in game/Player.js; both read the numbers from `v`.
 *
 * tier 1 = Splinter, 2 = Fragment, 3 = Crown. `hue` tints the gem art, `icon` is a
 * path drawn on a 24 x 24 grid.
 */
export const SHARD_TIERS = {
  1: { name: 'Splinter', color: '#8fd3ff' },
  2: { name: 'Fragment', color: '#d7a2ff' },
  3: { name: 'Crown', color: '#ffd257' },
};

export const SHARDS = {
  // ------------------------------------------------------------------ Splinters
  whetstone: { tier: 1, name: 'Ember Whetstone', hue: 18, v: { ad: 0.12 }, text: 'Your heroes deal +12% attack damage.',
    icon: 'M4 20 L15 9 M13 5 L19 11 L21 4 Z M4 14 L10 20' },
  wardstone: { tier: 1, name: 'Wardstone Chip', hue: 205, v: { res: 18 }, text: 'Your heroes gain +18 Armor and Magic Resist.',
    icon: 'M12 3 L20 6 V12 C20 17 16 20 12 21.5 C8 20 4 17 4 12 V6 Z M12 7 V17 M8 11 H16' },
  heartwood: { tier: 1, name: 'Heartwood Sap', hue: 110, v: { hp: 0.14 }, text: 'Your heroes gain +14% max HP.',
    icon: 'M12 20 C5 15 3 11 4.5 8 C6 5 10 5 12 9 C14 5 18 5 19.5 8 C21 11 19 15 12 20 Z' },
  quicksilver: { tier: 1, name: 'Quicksilver Vein', hue: 190, v: { as: 0.14 }, text: 'Your heroes gain +14% attack speed.',
    icon: 'M13 2 L5 13 H11 L10 22 L19 10 H13 Z' },
  kindled: { tier: 1, name: 'Kindled Mind', hue: 230, v: { mana: 25 }, text: 'Your heroes start every battle with +25 mana.',
    icon: 'M12 3 C15 8 19 11 19 15 A7 7 0 0 1 5 15 C5 11 9 8 12 3 Z M12 12 C13.5 14 15 15 15 16.5 A3 3 0 0 1 9 16.5 C9 15 10.5 14 12 12 Z' },
  runeglass: { tier: 1, name: 'Runeglass Lens', hue: 268, v: { sp: 25 }, text: 'Your heroes gain +25 Spell Power.',
    icon: 'M12 3 L14.4 9.6 L21 12 L14.4 14.4 L12 21 L9.6 14.4 L3 12 L9.6 9.6 Z' },
  coin: { tier: 1, name: "Merchant's Coin", hue: 45, v: { income: 2 }, text: '+2 gold at the start of every round.',
    icon: 'M12 3 A9 9 0 1 0 12.01 3 Z M12 7 V17 M9 9.5 C9 7.5 15 7.5 15 9.5 C15 12 9 12 9 14.5 C9 16.5 15 16.5 15 14.5' },
  veteran: { tier: 1, name: "Veteran's Tale", hue: 88, v: { xpNow: 6, xp: 1 }, text: 'Gain 6 XP now and +1 XP every round.',
    icon: 'M5 4 H16 A3 3 0 0 1 19 7 V20 H8 A3 3 0 0 1 5 17 Z M9 9 H15 M9 13 H15' },

  // ------------------------------------------------------------------ Fragments
  crimson: { tier: 2, name: 'Crimson Oath', hue: 350, v: { vamp: 0.12 }, text: 'Your heroes heal for 12% of the damage they deal.',
    icon: 'M12 2 C15 8 19 11 19 15 A7 7 0 0 1 5 15 C5 11 9 8 12 2 Z' },
  frostglass: { tier: 2, name: 'Frostglass Heart', hue: 196, v: { slow: 0.35, dur: 6 }, text: 'Enemies are chilled for the first 6 s: −35% attack speed.',
    icon: 'M12 2 V22 M3.5 7 L20.5 17 M20.5 7 L3.5 17 M12 6 L9.5 3.8 M12 6 L14.5 3.8 M12 18 L9.5 20.2 M12 18 L14.5 20.2' },
  echo: { tier: 2, name: 'Echoing Oath', hue: 280, v: { cdr: 0.4, dmg: 0.25 }, text: 'Oathbonds recharge 40% faster and deal +25% damage.',
    icon: 'M9 8 A5 5 0 1 0 9 16 M15 8 A5 5 0 1 1 15 16 M8 12 H16' },
  storm: { tier: 2, name: 'Stormcaller', hue: 215, v: { every: 5, dmg: [70, 110, 160, 220], jumps: 3 }, text: 'Every 5th attack of a hero chains lightning through 3 enemies for {dmg} magic damage.',
    icon: 'M6 11 A4 4 0 0 1 8 4 A5 5 0 0 1 17 6 A3.5 3.5 0 0 1 17.5 12 M13 9 L9 15 H13 L11 21 L16 13 H12.5 Z' },
  phoenix: { tier: 2, name: 'Phoenix Ember', hue: 28, v: { hp: 0.5 }, text: 'The first hero of yours to fall each battle rises again with 50% HP.',
    icon: 'M12 21 C8 17 5 14 3 7 C7 8 9 10 10 12 C10 8 11 5 12 3 C13 5 14 8 14 12 C15 10 17 8 21 7 C19 14 16 17 12 21 Z' },
  hoard: { tier: 2, name: "Dragon's Hoard", hue: 48, v: { gold: 14, interest: 2 }, text: 'Gain 14 gold now. Maximum interest +2.',
    icon: 'M3 19 H21 L18 13 H6 Z M8 13 L12 7 L16 13 M12 7 V3 M5 9 L7 11 M19 9 L17 11' },
  bramble: { tier: 2, name: 'Bramble Mail', hue: 95, v: { thorns: [28, 45, 65, 90] }, text: 'Melee attackers take {thorns} magic damage each time they hit your heroes.',
    icon: 'M12 3 C6 6 6 18 12 21 C18 18 18 6 12 3 Z M12 3 V21 M7.5 9 L4 7 M7 14 L3.5 16 M16.5 9 L20 7 M17 14 L20.5 16' },
  banner: { tier: 2, name: 'Shieldwall Banner', hue: 210, v: { shield: 0.35, dur: 8 }, text: 'Heroes in your front row start with a shield of 35% max HP for 8 s.',
    icon: 'M6 2 V22 M6 4 H19 L16 8.5 L19 13 H6' },

  // ------------------------------------------------------------------ Crowns
  many: { tier: 3, name: 'Crown of the Many', hue: 45, v: { cap: 1 }, text: '+1 team size.',
    icon: 'M3 18 H21 L20 8 L15.5 12 L12 5 L8.5 12 L4 8 Z M3 21 H21' },
  champion: { tier: 3, name: "Champion's Crown", hue: 5, v: { hp: 0.6, ad: 0.5, sp: 50 }, text: 'Your most valuable hero fights with +60% HP, +50% attack damage and +50 Spell Power.',
    icon: 'M7 4 H17 V9 A5 5 0 0 1 7 9 Z M7 5 H4 C4 9 5 10 7.5 10.5 M17 5 H20 C20 9 19 10 16.5 10.5 M12 14 V18 M8 21 H16 M9.5 18 H14.5' },
  hunger: { tier: 3, name: 'Crown of Hunger', hue: 320, v: { ad: 0.1, sp: 12, heal: 0.06 }, text: 'Each time an enemy falls, your heroes gain +10% attack damage and +12 Spell Power, and heal 6% max HP.',
    icon: 'M4 7 C4 3 20 3 20 7 V12 C20 14 18 15 17 15 V19 H7 V15 C6 15 4 14 4 12 Z M9 9.5 V11.5 M15 9.5 V11.5 M10 19 V16 M14 19 V16' },
  falling: { tier: 3, name: 'Crown of Falling Stars', hue: 250, v: { every: 5, stars: 3, dmg: [160, 240, 340, 470] }, text: 'Every 5 s three stars strike random enemies for {dmg} magic damage in a 1-hex radius.',
    icon: 'M15 9 L16.6 13.2 L21 13.5 L17.6 16.3 L18.7 20.6 L15 18.2 L11.3 20.6 L12.4 16.3 L9 13.5 L13.4 13.2 Z M3 3 L10 10 M8 2 L12 6 M2 8 L6 12' },
  winter: { tier: 3, name: 'Crown of Winter', hue: 200, v: { dur: 3.5, dr: 0.25 }, text: "At the start of battle the enemy's strongest unit is frozen for 3.5 s and your heroes take 25% less damage for 8 s.",
    icon: 'M3 18 H21 L20 9 L16 13 L12 6 L8 13 L4 9 Z M12 9.5 V15 M9.6 11 L14.4 13.5 M14.4 11 L9.6 13.5' },
};
for (const [id, s] of Object.entries(SHARDS)) s.id = id;
$t.data(Object.values(SHARDS), ['name', 'text']);
for (const t of Object.values(SHARD_TIERS)) {
  t.names = $t(`${t.name}s`);
  t.name = $t(t.name);
}

export const shardText = (s, act = 1) => s.text.replace(/\{(\w+)\}/g, (_, k) => (Array.isArray(s.v[k]) ? s.v[k][Math.min(3, act - 1)] : s.v[k]));

/** Rounds after which a draft opens, with the odds of each tier. Act bosses offer Crowns. */
export const DRAFTS = {
  1: [1, 0, 0], 3: [0.75, 0.25, 0], 5: [0, 0.55, 0.45], 8: [0.35, 0.65, 0], 10: [0, 0.4, 0.6], 13: [0.1, 0.9, 0], 15: [0, 0.2, 0.8], 18: [0, 0.6, 0.4],
};

/** Three different shards for the draft after `round`; never one you already own. */
export function draftShards(round, owned, rng, n = 3) {
  const odds = DRAFTS[round];
  if (!odds) return null;
  const out = [];
  const have = new Set(owned);
  while (out.length < n) {
    let pool = [];
    for (let tries = 0; tries < 6 && !pool.length; tries++) {
      const tier = rng.weighted(odds) + 1;
      pool = Object.values(SHARDS).filter((s) => s.tier === tier && !have.has(s.id));
    }
    if (!pool.length) pool = Object.values(SHARDS).filter((s) => !have.has(s.id));
    if (!pool.length) break;
    const s = rng.pick(pool);
    have.add(s.id);
    out.push(s.id);
  }
  return out;
}
