/**
 * Codex text: a quote and a short history per hero, plus the four factions.
 * Plain data, shown by the Codex (ui/FrontEnd.js).
 */
export const WORLD = {
  title: 'The Broken Crown',
  text: 'When the Shardcrown shattered over the Warhex, its splinters fell into every land that had sworn to it. Now four powers march on the plain where it broke, each certain that whoever holds the most shards will be crowned. They are wrong about almost everything else, but they agree on one thing: the Warhex decides.',
};

export const FACTION_LORE = {
  dawnmarch: 'An expedition of knights, scouts and scholars that marched east to find the Crown and never turned back. Disciplined, sun-sworn and running out of patience.',
  umbral: 'A pact of warlocks, berserkers and worse, bound by a single rule: everything has a price, and someone else pays it.',
  elderglade: 'The living forest itself, sending its elves and treants to the Warhex. It is slow to anger, and slower still to forgive.',
  runeholt: 'The dwarf holds under the mountains, where every shield is carved with runes and every grudge is written down.',
};

export const LORE = {
  brannoc: {
    quote: 'The mountain does not move. Neither do I.',
    bio: 'Brannoc held the Ninefold Gate for three days when the Hollow Winter came, and the hall-singers still argue about how many trolls fell there. His axe was forged around a splinter of the old Crown; when he brings it down, the whole hex shudders.',
  },
  lysa: {
    quote: 'Every arrow is a seed. Some of them grow.',
    bio: 'Lysa was raised in the canopy of the Elderglade, where the trees teach patience and the thorns teach everything else. Her arrows are grown, not fletched. She has never forgiven Brannoc for the first time he threw her, and has never once refused him since.',
  },
  kael: {
    quote: "I don't miss. I just haven't chosen yet.",
    bio: 'A Dawnmarch scout who walked out of the eastern wastes alone, three seasons after his company was declared lost. Kael marks his quarry with a sunlit arrow that never fades, and Maelis reads those marks like a map of where the stars should fall.',
  },
  grokka: {
    quote: 'Pain is a drum. Grokka dances.',
    bio: 'Grokka swore his blood to the Umbral Pact for one reason: they promised him the biggest fights. When the rage takes him his wounds stop mattering and his greataxe stops choosing between targets. Survivors rarely describe the same orc twice.',
  },
  oldbark: {
    quote: '...Hm. Slowly, little ones. Roots first.',
    bio: 'Oldbark was a sapling when the Shardcrown was whole and a grey giant when it broke. He speaks rarely and moves even less, but when he decides to act, the earth decides with him: roots burst out of the board to hold his enemies while new bark closes his wounds.',
  },
  dagna: {
    quote: 'Strike it while it glows. That goes for steel and for people.',
    bio: 'The finest runesmith of the Holds carries her forge on her back and her temper on her sleeve. Her ward-runes set around her allies like cooling iron and burst into flame when they finally break, so whoever cracks one usually regrets it.',
  },
  vexmora: {
    quote: "Your strength? Don't worry. I'll take good care of it.",
    bio: 'Expelled from the Grey Tower for asking the wrong questions, Vexmora answered them all herself, in the dark. She drains her victims through a violet tether and keeps what she takes. Those she finishes do not always stay down: some rise again as Husks, and fight for her.',
  },
  maelis: {
    quote: 'The stars are patient. I am not.',
    bio: 'Maelis has been the Dawnmarch archmage for longer than any of its captains have been alive. He studies the sky the way a general studies a map, and with Kael\'s mark to aim by he can pull a whole constellation down onto a single foe.',
  },
  husk: {
    quote: '...',
    bio: 'What remains when Umbral magic is finished with a fallen warrior. Husks feel no pain, hold no grudges and do not stop.',
  },
  tamsin: {
    quote: 'Hold. The line. HOLD.',
    bio: 'Tamsin was a ferrywoman until the raiders burned her ferry. The Dawnmarch gave her a pike, a tower shield and one lesson, which was all she wanted. She has never taken a step backwards on a battlefield, and recruits fight better simply because she would notice if they ran.',
  },
  morrow: {
    quote: 'Rest is a privilege. Not yours.',
    bio: 'Nobody remembers who Morrow was before the mask. The acolyte walks the field after every battle with a green lantern, asking each of the fallen the same quiet question. Most of them say yes. The lantern has room for the rest.',
  },
  isolde: {
    quote: 'Stand in my light, and nothing reaches you.',
    bio: 'Isolde carried a dying Sunroot sapling out of the Blight in her own helmet, and the forest has answered her prayers ever since. Ground she blesses stays blessed: grass comes up through the flagstones where she stood, even in winter.',
  },
  ilyra: {
    quote: 'You will not hear me. You will not see me.',
    bio: 'The Elderglade sends arrows for its enemies and Ilyra for the ones who gave the orders. She moves between patches of moonlight as if they were rooms in the same house, always toward whoever is weakest, and she does not stop at one.',
  },
  morvane: {
    quote: 'I was a knight once. Now I am the dark that knights fear.',
    bio: 'Ser Morvane swore to guard the Shardcrown with his life, and did. What stood up afterwards kept the armour, the horseman\'s temper and none of the vows. He knew the Hollow King when the king had a face, and he is the only one on the Warhex who is not curious about what is under the crown.',
  },
  cinderheart: {
    quote: '*the sound of a furnace door opening*',
    bio: 'The Holds built Cinderheart to carry ore through tunnels too hot for dwarves. It carried ore for two hundred years, then a splinter of the Crown fell into its firebox and it began to have opinions. Dagna talks to it. She insists that it listens.',
  },
  mossfang: {
    quote: 'I have slept for an age. Wake me gently.',
    bio: 'What the Elderglade calls its northern hill is Mossfang\'s back. The Elder Wyrm lay down before the first tree sprouted and saw no reason to get up until the Crown broke loudly enough to be rude. Its breath is pollen, spores and very old weather.',
  },
  thrain: {
    quote: 'Kneel to the anvil, or be shaped on it.',
    bio: 'Thrain Deepforge wears the crown of the Holds because he made it, and swings the royal anvil because no hammer has survived him. He means to reforge the Shardcrown himself, properly this time. He has already found several faults in the original work.',
  },
  hollowking: {
    quote: 'Kneel, or be added to the snow.',
    bio: 'He was the last to wear the Shardcrown whole, and he was wearing it when it broke. His heart stopped, his kingdom froze and his court lies under the ice of the throne lake, but the splinters driven into his helm will not let him finish dying. Every Shard you carry was once his. He can feel each of them coming home.',
  },
};

$t.data(WORLD, ['title', 'text']);
$t.data(FACTION_LORE, Object.keys(FACTION_LORE));
$t.data(Object.values(LORE), ['quote', 'bio']);

/** Loading-screen and title tips, in English: they are translated when shown. */
export const TIPS = [
  'Three copies of a hero merge into a stronger two-star hero.',
  'Brannoc hurls Lysa only when she stands within 2 hexes of him.',
  "Kael's mark becomes a Sigil when Maelis is on the board. Keep them both alive.",
  'Saving gold earns interest: +1 per 10 gold, up to +5 a round.',
  'Elderglade heroes heal while they stand still. Plant them on the frontline.',
  'With four Runeholt heroes on the board, their rune shields burst into flame when they end.',
  'Every enemy killed by Soul Siphon rises again as a Husk on your side.',
  'Frontliners belong in the row nearest the enemy; archers and mages behind them.',
  'Press Space to fight, D to reroll and F to buy experience.',
  'Hexes that light up in a boss battle show where the next blow will land.',
  'A boss closes every fifth round. The skull above the board shows how far away it is.',
  'Crown Shards last for the whole run. Pick the one that fits the army you already have.',
  'Thrain can hammer Cinderheart into a Molten Titan. Keep them within 3 hexes, and add Dagna for a ward.',
  'Isolde and Oldbark grow a tree of light together. Fight inside its circle.',
  'Vexmora and Morrow turn Husks into a wave of souls. Bring Morvane and it hits 35% harder.',
  'The Hollow King does not leave his throne: lose to him and you may try again while your health lasts.',
];
