**Bags are the only viable source of materials after the start** (you can still mine or chop what's around you, but it's slow and weak by comparison). Right-click a bag to open it: a short reel, then the items go to your inventory, and anything that doesn't fit drops at your feet.

- **Bags stack to 64, and sneak + right-click opens the whole stack at once,** with one chat line that says what you got (point at it for all of it). What you can't carry comes in a **Loot Crate**, a barrel you place and open: the first is in your hand, more lie at your feet and can't burn or despawn. The odds are the same as one by one.
- **A bag is safe while it opens:** if you disconnect or the server stops, it finishes at once and the loot is in your inventory when you're back; if you die, it goes on after you respawn.
- You can't store items in a loot bag.

## Kinds and where they come from

| Bag | How you get it |
|---|---|
| **Goon Bag** | 0.83% chance (1 in 120) from any siege mob kill except bosses (into the killer's inventory; kills by turrets or traps drop it on the ground), and from the pot: after a survived Chud Night one per 39 to 78 team kill points by the wave you're heading for (39 before wave 1; see [Dawn](chud-nights.md#dawn); leftover points carry to the next night), after a campaign win one per 30. **Goon Bags from before this version are called Small Goon Bags** and hold what they always did |
| **Wave Bag** | From completing a Chud Night or campaign wave. **A Chud Night gives each participant 2 for a level's L-01, 4 for L-02 and 5 for L-03**, so 11 a level and 55 for the five levels before a campaign wave (a [short game](commands.md) gives 55 too, over fewer nights). A campaign wave's pot holds 1 + wave ÷ 3, rounded up, per participant (2 each for waves 1–3, 3 for 4–6, 4 for 7–9, 5 for wave 10): one each, the rest by kill points. A campaign wave started early pays half of the skipped nights' Wave Bags too |
| **Elite Bag** | From killing Elites (20% each; on the ground if a turret or trap got it), in a Chud Night or a campaign wave. Never from night or wave completion rewards |
| **Boss Bag** | From winning a campaign wave (one for every player online) |

**Who gets the pot:** only players who stayed within 100 blocks of the crystal for at least half the fight (time when nobody is online doesn't count). After a Chud Night everyone gets the same number of Wave Bags (2, 4 or 5). After a campaign wave everyone gets one Wave Bag first. A campaign wave's extra Wave Bags and every pot's Goon Bags are split by your **kill points + 2** (last hit only: 1 a mob, 3 an Elite, 10 a boss). You get bags × (your points + 2) ÷ everyone's (points + 2), rounded down; leftover bags go to whoever was closest to the next one (exact ties at random). For Goon Bags the game remembers what you were short of or had too much, and counts it in the next pot. Turret and trap kills count toward the team's total but not toward anyone's own points. **If you're on the death screen when the pot pays out,** your bags wait until you respawn; if you leave the server instead, they drop where you died.

Failing a night or wave voids its pot (Wave Bags and the pot's Goon Bags; after a lost campaign wave there are no Boss Bags and no Team Emeralds for the wave either), but bags that dropped from kills during the fight are yours, and so are the Team Emeralds the [kills paid](#what-kills-pay).

## Tiers

Every bag has a **tier**, the number of the **campaign wave you're heading for**: Tier 1 on levels 1–5, Tier 2 on 6–10 … Tier 10 on 46–50, so after the first campaign wave Chud Nights give Tier 2. A campaign wave's reward bags (Boss Bags, Wave Bags and the pot's Goon Bags) are that wave's tier (wave 1 = Tier 1), even when an operator starts another wave with `/wave`; bags that drop from kills during it use your level's tier. `/bag odds <kind> level <1-50>` says which tier a level drops.

**Every part of a bag has a fixed table per tier,** exactly as the [loot sheet](#whats-inside) lists it. Each item has a first tier (obsidian from Tier 5, the Railgun from 8), and the odds within a part shift toward stronger items as the tier goes up. Better bag kinds roll more often, give bigger stacks and have better chances at the rare parts.

**How a part rolls:** a part with a chance under 100% and several rolls checks its chance on each roll. A Wave Bag's enchanting part (24% at Tier 4, 3 rolls) gives nothing in 44% of bags, one roll's worth in 42% and two or three in 15%.

## What's inside

**Download every drop:** the loot sheet lists every item each bag kind can give at every tier, with its chance per roll and per bag opened: [CSV](/downloads/crystalsiege-loot-0.14.0.csv) (opens in any spreadsheet app). **The bags roll straight from it**, so its numbers are the game's. Older sheets for comparison: [0.13.1 plan CSV](/downloads/crystalsiege-loot-0.13.1-plan.csv), [0.12.2 CSV](/downloads/crystalsiege-loot-0.12.2.csv), [0.11.0 spreadsheet (.xlsx)](/downloads/crystalsiege-loot-0.11.0.xlsx) and [CSV](/downloads/crystalsiege-loot-0.11.0.csv).

| | Goon | Wave | Elite | Boss |
|---|---|---|---|---|
| Food rolls | 1, ×3 the amount | 2 | 2 | 3 |
| Supply rolls | 2 | 2 | 3, ×1.3 the amount | 5, ×1.6 the amount |
| **Block rolls** | 75%: 2 | 1 | **none** | 2 |
| **Ammo rolls** | 4 | 2 | 2, from Tier 5 3, ×1.3 the amount | 3, from Tier 5 5, ×1.1 the amount |
| **Experience** when you open it (Tiers 1, 2, 3, then evenly up to 10) | 72, 81, 90 … 153 | 60, 68, 75 … 128 | 120, 135, 150 … 255 | 240, 270, 300 … 480 at Tier 9 |
| Gear (vanilla weapons and armour; see [Gear](#gear-in-bags)) | 30%: 1 standard piece | 50%: 1 standard piece | 1 standard piece, 50% a premium piece | 1 premium piece and 1 Legendary or Mythic |
| Weapon kit (from Tier 5) | 2.4% | 3.3% | 8% | 16% |
| **[Turret Parts](#turret-parts)** | 30%: 2 | 25%: 4 | 50%: 6 | 90%: 16 |
| **[Repair Trowel](defenses.md#repair-trowel)** | none | 3% | 6% | none |
| **Enchanting** (lapis or bookshelves), chance a roll at Tiers 3 / 4 / 5 / 6 to 10 | 30 / 24 / 16 / 11 to 17%, 2 rolls | the same, 3 rolls | 50 / 40 / 26 / 18 to 28%, 4 rolls | 100 / 80 / 52 / 36 to 44%, 5 rolls |
| **Enchanting Table** (from Tier 3), once a team | 15% | 10% | 20% | 50% |
| Accessory (Artifacts, Relics; from Tier 3) | 6% | 8% | 25% | 50% |
| **Trader Egg** (of the bag's tier; comes with a bed) | 3% | 2.5% | 10% | 25% |
| **Fill Balls** (dirt, from Tier 2) | none | **4 in every bag** | none | **8 in every bag** |
| **[Blueprint](#building-items)** | 40%: 1 | 55%: 1 | 10%: 1 | **always 1** |
| Waystone (from Tier 3) | 3% | 5% | 5% | 10% |

A percentage with several rolls is checked on each roll (see [Tiers](#tiers)). Amounts below are a Goon or Wave Bag's; the table says how much more an Elite or Boss Bag gives a roll (iron ingots at Tier 5: 11–21 Goon and Wave, 15–29 Elite, 18–35 Boss).

**The Tier 10 Boss Bag** (from beating wave 10) holds only a written book: **"Thanks for playing"**. No gear, food, ammo or experience.

**Food:** each food roll gives **bread** at Tiers 1–3 (2–3 a roll, 6–9 in a Goon Bag), **cooked steak** at 4–6 (1–2 or 1–3, 3–6 or 3–9 in a Goon Bag), **golden carrots** at 7–10 (1–3 or 2–3, 3–9 or 6–9 in a Goon Bag). On top of that, **golden apples** are an extra chance from Tier 4 and **enchanted golden apples** a small one from Tier 7, both better at higher tiers.

**Blocks** (each roll picks one; amounts +6% a tier, the same in every bag kind; [Blueprints](#building-items) hold most of your wall blocks): 32–64 cobblestone; 16–32 dirt or glass; 8–16 oak logs; 24–48 **bricks** (the red ones), **white concrete** or **deepslate**; 4–8 obsidian at every tier. Glass is 5% of every block roll; the rest by tier (% of a block roll):

| Tier | Dirt | Oak log | Cobblestone | Bricks | Concrete | Deepslate | Obsidian |
|---|---|---|---|---|---|---|---|
| 1 | 30 | 40 | 25 | | | | |
| 2 | 20 | 40 | 30 | 5 | | | |
| 3 | | 20 | 50 | 20 | 5 | | |
| 4 | | 20 | 20 | 30 | 20 | 5 | |
| 5 | | 15 | 15 | 20 | 30 | 10 | 5 |
| 6 | | 10 | 10 | 10 | 30 | 25 | 10 |
| 7 | | 5 | 10 | | 30 | 35 | 15 |
| 8 | | 5 | 5 | | 25 | 40 | 20 |
| 9 | | 5 | 5 | | 10 | 50 | 25 |
| 10 | | | | | | 65 | 30 |

**Supplies:** each supply roll picks one item.

- **Metals:** iron ingots (9–17 a roll at Tier 1, 11–21 at Tier 5, 12–28 at Tier 10), coal and redstone dust; gold and nether quartz from Tier 2, diamonds from Tier 3, amethyst shards from Tier 5, netherite scrap from Tier 6, a smithing template now and then from Tier 7. No modded ingots or parts.
- **Mob drops:** string, bones, leather and slimeballs; ender pearls and blaze rods from Tier 3, a few shulker shells from Tier 8.
- **Traps:** pointed dripstone, big dripleaf, cactus (with sand to place it on; Tiers 1–2 only), lava buckets (always 1), magma blocks and soul sand from Tier 2, cobwebs from Tier 4, and the **spring launcher** (about 1% of a roll at every tier: 3 in a Goon or Wave Bag, 4 Elite, 5 Boss).
- **Bamboo spikes** in three kinds: plain, **poison** from Tier 2 and **harming II** from Tier 3, about evenly split. Plain and poison come 6–12 at Tier 1 up to 12–25 at Tier 10; harming spikes about half that.

**Enchanting:** lapis (5–10 a roll at Tier 3 up to 7–14) or bookshelves (3–7 up to 5–9), about half each. No enchanted books and no bottles: every bag gives you **experience** straight away when you open it (chat shows "+N experience"), so by the time the first Enchanting Table can drop you can already have about level 30 from bags alone (our estimate).

**Enchanting Table:** from Tier 3, at Tiers 9 and 10 the **Enchanting Table of the Raven**. **Your team gets each of the two once from its bags** (chat tells everyone who found it). Any more turn into experience for whoever opened the bag. Lost one? Traders sell them. They can only be placed **inside the red spawn ring**, at any height; anywhere else the placement is refused and you keep the item. Ordinary crafting tables go anywhere.

**No gear workshop any more:** the Salvaging, Reforging and Augmenting Tables, the Enchantment Library, sigils, rarity materials, the special enchanting shelves and the tomes are gone from bags, traders and crafting. What you already have keeps working, also after `/start game again`; only `/start game reset`, which makes a new world, ends it. A table you pick up can be placed again inside the red ring. Traders you already had sell something else of their tier instead. The Mending enchantment went with the special shelves: gear that has it keeps it, and a Deepshelf of Arcane Treasures you still have can still give it. Otherwise only a very lucky fishing catch does (about 1 in 4,000).

**Never in bags:** torches, ladders, chests, doors and crafting tables, furnaces, pistons, repeaters, dispensers and hoppers, water buckets, modded gear and gems. Craft what you need from the wood, iron and redstone.

**Ammo:** each roll is one stack, picked by the bag's tier (the same odds for every bag kind). From Tier 3 on 4 to 10% of ammo rolls come out empty.

| Ammo | Tiers | Goon and Wave | Elite | Boss |
|---|---|---|---|---|
| Arrows | 1 | 6–14 | 8–18 | 7–15 |
| | 2 / 3 / 4 | 12–20 / 17–25 / 26–37 | 16–26 / 22–34 / 34–50 | 13–22 / 18–29 / 28–42 |
| | 5 up to 10 | 27–48 up to 36–60 | 36–64 up to 48–64 | 30–53 up to 38–64 |
| Casull cartridges | 3 up to 10 | 15–26 up to 24–35 | 20–34 up to 32–46 | 17–28 up to 23–37 |
| TNT | 2–6 | 2–3 | 2–4 | 2–3 |
| Gunpowder | 3–6 / 7–10 | 6–12 / 9–18 | 8–16 / 12–24 | 7–13 / 10–20 |
| Bombs, blue bombs | 4–7 | 2–4, 2–3 | 2–6, 2–4 | 2–5, 2–3 |
| Barrel of ethanol, of biodiesel (full, 12,000 mB) | 5–10, 8–10 | 1–2 | 2 | 1–2 |
| Armor-piercing cartridges | 5 / 6–7 / 8–10 | 5–9 / 6–12 / 8–15 | 6–12 / 8–16 / 10–20 | 5–10 / 7–13 / 8–17 |
| Buckshot cartridges | 6–7 / 8–10 | 6–12 / 8–15 | 8–16 / 10–20 | 7–13 / 8–17 |
| High-explosive cartridges | 7 / 8–10 | 3–6 / 3–8 | 4–8 / 4–10 | 3–7 / 3–9 |
| Dragon's breath cartridges, netherite rods (railgun ammo) | 9–10 | 6–11, 3–6 | 8–14, 4–8 | 7–11, 3–7 |

| Tier | Odds per ammo roll that gives something |
|---|---|
| 1 | arrows 100% |
| 2 | arrows 90%, TNT 10% |
| 3 | arrows 50%, Casull 28%, TNT and gunpowder 11% each |
| 4 | arrows 39%, Casull 33%, gunpowder 11%, TNT, bombs and blue bombs 6% each |
| 5 | Casull 38%, arrows 27%, ethanol 11%, gunpowder 9%, armor-piercing 5%, TNT 4%, bombs 3%, blue bombs 2% |
| 6 | Casull 38%, arrows 27%, ethanol 11%, gunpowder 8%, TNT, armor-piercing and buckshot 4% each, bombs and blue bombs 2% each |
| 7 | Casull 37%, arrows 26%, ethanol 11%, armor-piercing and buckshot 6% each, gunpowder 5%, high-explosive 4%, bombs and blue bombs 2% each |
| 8 | Casull 36%, arrows 26%, ethanol 11%, armor-piercing and buckshot 7% each, gunpowder and high-explosive 4% each, biodiesel 3% |
| 9 | Casull 34%, arrows 25%, ethanol 10%, armor-piercing and buckshot 6% each, high-explosive and biodiesel 5% each, gunpowder 4%, dragon's breath 2%, netherite rods 1% |
| 10 | Casull 33%, arrows 24%, ethanol 13%, high-explosive and biodiesel 6% each, gunpowder, armor-piercing and buckshot 4% each, dragon's breath 3%, netherite rods 2% |

**What eats what:** plain arrows are for Crossbow turrets and your bow, Casull for Gun turrets and your revolver, ethanol for Fire Turrets and your chemical thrower (see [One ammo per turret](defenses.md#one-ammo-per-turret)). Armor-piercing, buckshot, high-explosive and dragon's breath cartridges are only for your revolver, biodiesel only for your chemical thrower; bombs are thrown and TNT placed. Your turrets shoot a lot, so leave the arrows and Casull to them where you can. The team upgrade [Efficient loaders](crystal.md#turret-upgrades) makes turret ammo last longer.

### Turret Parts

**Bags give no finished turrets, but Turret Parts:** 2 in 30% of Goon Bags, 4 in 25% of Wave Bags, 6 in 50% of Elite Bags and 16 in 90% of Boss Bags, at every tier. Spend them at your **Turret Bench** on turrets (a Crossbow turret is 8 parts) or on upgrading a placed turret: prices, unlock levels and upgrades are on [Turret Bench](defenses.md#turret-bench). Turret kits you already have still work.

## Building items

**Fill Balls** are throwable balls of **dirt**. Throw one into a crater, miner hole or tunnel and it fills the hole **from the bottom up**, at most **32** blocks, and stops at the surface. On flat ground it places 16 blocks in one layer. It fills open spots (air, plants, snow, water or lava), never replaces your blocks, never uses blocks from your inventory, and never touches the crystal zone or the red spawn ring. A ball that finds nothing to fill drops back as an item.

- **Daytime only:** at night the throw is refused and you keep the ball (one that lands after dark drops back).
- From Tier 2, **every Wave Bag has 4 and every Boss Bag 8**. Goon and Elite Bags don't give them.

**Blueprints** place a whole prebuilt in one click, with every block included. Each sheet shows its design and material, and the tooltip the material's [letter tier](defenses.md#siege-hardness) ("Obsidian: S-tier material, stronger than deepslate"). Hold one to see a picture of the finished building where you're looking (white = placed, orange = a weaker block it replaces, red = blocked); right-click a block to build it **in front of you, facing the way you're looking**. It works any time, day or night, even on top of mobs. It fills air, plants, snow and fluids, and skips any blocks that fall in the red spawn ring. They stack to 64.

**A Blueprint builds over weaker wall blocks:** a block in its way that is a weaker [siege material](defenses.md#siege-hardness) than the Blueprint's (dirt < oak < cobblestone < bricks < concrete < deepslate < obsidian, their stairs, slabs, walls, doors and ladders included) is replaced, and **the old block vanishes** (it doesn't drop). So a concrete Wall goes straight over dirt, oak, cobblestone or bricks, and you can upgrade a wall in place without digging the old one out. A block of the same or a stronger material, natural stone, any other solid block (grass blocks too), chests, turrets and other blocks that hold things, bedrock and the crystal zone still block it. **A Blueprint builds whatever fits:** every free spot is built, blocked spots are skipped, and the Blueprint is used up, so a build in a cramped spot can come out with gaps ("Built: Obsidian (S-tier) Wall (12/15 blocks)"). Only when nothing at all fits is it refused, and you keep it.

| Design | Size | Blocks | Share of blueprints |
|---|---|---|---|
| Wall | 5 wide × 3 high × 1 deep | 15 | 35% |
| Floor | a 5×5 sheet, 1 thick: lay it on the ground, or on top of walls as a roof | 25 | 25% |
| Pillbox | 5×5 × 3 high, window slits, an iron door facing you with a stone button inside and out (mobs can't open it) | 52 | 18% |
| Tower | 3×3, 7 high, ladder inside, 5×5 platform on stepped brackets | 94 | 13% |
| Big Wall | 7 long × 5 high × 3 thick | 105 | 9% |
| Corner | two walls 5 long × 3 high that meet, the second toward you on your right | 27 | only from a [trade](#trade-blueprints) |

Blueprints of designs that are gone build the nearest one of today: Outpost, Bastion, Keep and Thick Wall a Big Wall, Gate Wall a Wall.

**Materials follow the tier.** Every design comes in every material, built from that material's main block. A material gets rarer as it nears its last level; obsidian starts rare at Tier 5. The same odds apply to every bag kind (share of blueprints, %):

| Tier | Oak | Cobblestone | Bricks | Concrete | Deepslate | Obsidian |
|---|---|---|---|---|---|---|
| 1 | 59 | 41 | | | | |
| 2 | 44 | 41 | 15 | | | |
| 3 | 31 | 35 | 24 | 10 | | |
| 4 | 18 | 30 | 28 | 16 | 8 | |
| 5 | 5 | 22 | 29 | 23 | 15 | 6 |
| 6 | | 14 | 26 | 28 | 22 | 10 |
| 7 | | 5 | 22 | 30 | 29 | 14 |
| 8 | | | 14 | 30 | 39 | 17 |
| 9 | | | 5 | 29 | 43 | 23 |
| 10 | | | | 24 | 46 | 30 |

**How often:** a **Goon Bag** holds one 40% of the time, a **Wave Bag** 55%, an **Elite Bag** 10%, and **every Boss Bag** one. A team of four gets about 12 to 16 a night, one player 3 to 4.

### Trade Blueprints

**Three Blueprints for one you pick:** sneak and right-click with a Blueprint. The menu shows every design in its material and which three Blueprints you would give: any three others of that material or a stronger one, the weakest first. Click a design to trade. It works anywhere, and what doesn't fit in your inventory lies at your feet.

## Gate pearls

**Gate Pearls are gone:** no bag, trader or recipe gives one any more. One you still have works until you use it: right-click a block outside the crystal's zone, and 3 waves of mobs of the pearl's tier (4 a wave from a Small one, 8 from a Big one) go from there for the crystal. Only their kills pay.

## Gear in bags

A bag's gear comes in three kinds of piece: the premium and Legendary pieces with the same rarity odds at every tier, the standard piece with better ones later:

| Piece | Common | Uncommon | Rare | Epic | Legendary | Mythic | In |
|---|---|---|---|---|---|---|---|
| **Standard**, Tiers 1–3 | 50% | 30% | 15% | 4% | 0.9% | 0.1% | Goon 30%, Wave 50%, Elite always |
| Tiers 4–6 | 30% | 41% | 23% | 5% | 0.9% | 0.1% | the same |
| Tiers 7–10 | 10% | 45% | 34% | 10% | 0.9% | 0.1% | the same |
| **Premium** | | | 30% | 40% | 25% | 5% | Elite 50%, Boss always |
| **Legendary** | | | | | 80% | 20% | Boss always |

So most of your Rare and better gear comes from Elite and Boss Bags: every won campaign wave gives each player a Boss Bag with a Legendary or Mythic piece and a premium one.

**What it can be:** sword, axe, bow, crossbow, shield or one of the four armour pieces, all equally likely, and from Tier 5 also a trident (1 piece in 10).

**Gear strength follows the tier:** base material (chainmail at Tier 1, iron 2–3, diamond 4–6, netherite 7–10; Common one step lower, Mythic one higher) and affix roll strength (Tier 1 rolls low, Tier 10 near the top; Legendary rolls a bit higher and Mythic much higher). A Tier 1 Mythic carries you through the early levels and is outclassed later; a Tier 9 Mythic still holds up in wave 10. How many affixes each rarity gets is on [Weapons](weapons.md#apotheosis-main-late-game-power). Legendary and Mythic pulls are announced to everyone.

`/bag odds <kind> [tier]` shows these numbers in game.

## Team Emeralds and Traders

**Team Emeralds** are one balance for the whole team, shown on the sidebar. A new game starts with 10 for each player. You earn them by:

- **Killing siege mobs:** every kill pays, see [What kills pay](#what-kills-pay). In our simulations that's about three quarters of what a team earns.
- **Surviving a Chud Night:** 108 at Tier 1 up to 396 at Tier 10, doubled on a [moon](chud-nights.md#moons) (the table is on [Dawn](chud-nights.md#dawn)).
- **Winning a campaign wave:** 480 + 480 × wave, so 960 for wave 1 and 5,280 for wave 10.
- **[Emerald Farms](defenses.md#emerald-farm):** 80 each for a Chud Night they stand through.
- **Emerald items:** any emerald that lands in your inventory is taken out and pays 40, an emerald block 360.

Spend them at Traders and the [Turret Bench](defenses.md#turret-bench), on the crystal's [max HP](crystal.md#crystal-health) and on [team upgrades](crystal.md#team-upgrades). No mob takes any away. Over 2,000 Team Emeralds the first click asks ("Click again to pay"); a second click within 5 seconds buys. Purchases from 1,000 Team Emeralds on are announced to everyone.

### What kills pay

Team Emeralds for one kill, by the team size your night or wave was planned for (see [Team size](chud-nights.md#team-size)). A smaller team meets fewer mobs, so each one pays more:

| Mob | 1 player | 2 | 3 | 4 or more |
|---|---|---|---|---|
| Zombies, husks, skeletons, spiders, cave spiders, koboletons, phantoms, Diggers, Lumberjacks, drowned, lionfish, deeplings | 4 | 2 | 1 or 2 | 1 |
| Strays, siamese, creepers, phantom creepers, demomen, ghasts, tunnelers, inquisitors, plunderers, engineers, vindicators, witches, Door Knights, defusers, medics, riggers, ropers, wolves, dread hounds, endermen, alchemists, vexes, snipers, blazes, guardians, deepling anglers | 8 | 4 | 3 | 2 |
| Wither skeletons, provokers, bulwarks, illusioners, Scarlet Persecutors, railgunners, Jammers, shulkers, deepling priests, deepling brutes, deepling warlocks | 12 | 6 | 4 or 5 | 3 |
| Wall Wreckers, elder guardians, coral golems, coralssus | 20 | 10 | 7 or 8 | 5 |

- **In a team of 3 the halves add up.** A kill is worth one and a half times what it pays a team of 4, so zombies pay 1, 2, 1, 2 and so on. The whole team shares one saved half, whatever mob it came from. It's gone when a night or wave begins or ends, or when the server restarts.
- **An Elite pays 4 times as much.**
- **A boss pays 100 × the wave number,** for every team size.
- **On the [gold moon](chud-nights.md#gold-moon) every kill pays 4 times as much,** and 4 times that for an Elite.
- **Every death counts,** whether by you, a turret, a trap, lava, a fall or another mob. You keep the pay if you lose the night or wave.
- **What pays nothing:** mobs that vanish at dawn or when a night or wave ends, a creeper that blew itself up, and [summons](mobs.md#intelligence) (an Elite Goon's copies, maggots, siamese halves). A phantom creeper's two creepers share its pay. A siamese pays in full the moment it splits. On a [blood moon](chud-nights.md#blood-moon) a chud that gets back up pays once, when it dies for good.
- **What you see:** "+4 Team Emeralds" above your hotbar when you kill something, adding up while your kills keep coming. Kills by turrets and traps don't show there, but the balance on the sidebar goes up at once for every kill. At the end of a night or wave, won or lost, chat gives one total: "Kills paid 1,234 Team Emeralds (312 kills)".

### Traders

- **Trader Eggs** have a tier: the tier of the bag they came from, in the egg's name ("Tier 3 Trader Egg"). Right-click a block to place a trader, named for its tier ("T3 trader: Rook"), with **4 to 8 trades from its tier**. Its trades never change, except that something that left the game becomes something else of its tier.
- **The shop** is a market stall: the trader's own trades on the shelves, each with its price on a tag, and what every trader sells in the bottom row. A click or a shift-click on an offer buys it once, a double-click twice.
- **Stock refills** every morning after a Chud Night (survived or failed) and after every campaign wave, won or lost. A trader too far from everyone at that moment catches up as soon as someone comes back to it.
- **Beds:** every Trader Egg comes with a **bed** of a random colour. A trader claims the **nearest free bed within 8 blocks** and stays within **4 blocks** of it. It sometimes tries to slip away, but never strays far. It **sleeps during Chud Nights and campaign waves**, and wakes for 10 s if a mob hits it. **A trader without a bed** wanders like a normal villager, opens wooden doors and can walk into danger, so give it one.
- They can't be picked up. **They can be killed:** by mobs (siege mobs turn on them when close, like they do on players, Hunters go after them within 32 blocks, and **Vexes hunt them through walls**), by traps (cactus, spikes) and explosions, yours included, and by players who sneak (a hit without sneaking does nothing). Falling, suffocating, crowding, drowning and freezing can't hurt them. Turrets never aim at them, but a turret shot can hit one that stands in the way, and an IE turret with **Neutrals** turned on shoots them.
- **Keeper Eggs** from before this version are Trader Eggs of the same tier.

**What a trader sells:**

- **Trade 1** is always a building block (from the blocks part of the bags) and **trade 2** always ammo, both of the trader's tier. From Tier 3 on that can be cannonballs, for a [Cannon](defenses.md#turret-bench) you still have.
- **The other 2 to 6** are different goods of that tier: metals, traps, mob drops, lapis and bookshelves, an Enchanting Table (or the Raven's), Blueprints, golden and enchanted golden apples, waystones and weapon kits. Metals and traps are common and weapons rare.
- **In the bottom row,** never sold out: an **[Emerald Farm](defenses.md#emerald-farm)** for 320 Team Emeralds, a **[Repair Trowel](defenses.md#repair-trowel)** for 160 and a **[Turret Bench](defenses.md#turret-bench)** for 400.
- **Never sold:** turrets and Turret Parts, gear and accessories, Trader Eggs, gems, books, plain food, experience, Fill Balls and loot bags.
- **One purchase** is what one roll in a Small Goon Bag gives (the middle of its range): 9 iron ingots at Tier 1, 11 at Tier 5, 13 at Tier 10. Weapon kits come complete (the revolver with its ammo), and barrels come with their fluid.
- **Price** depends on the kind of good, how rare it is (rarer costs more, up to 4×), the tier (+15% per tier above 1) and the trader (±20% each).
- **Stock:** 6 of a building block, 4 of ammo; anything else 4 if it costs up to 320, 3 up to 800, 2 up to 2,000 and 1 above that (before the trader's ±20%).

| Example prices (Team Emeralds, before a trader's ±20%) | |
|---|---|
| Tier 1 | 48 cobblestone 120, 7 arrows 160, 9 iron ingots 200 |
| Tier 3 | 14 Casull cartridges 200, an enchanting table 520, 8 lapis or 5 bookshelves 160 |
| Tier 5 | 45 concrete 120, 16 Casull cartridges 160, a deepslate Wall Blueprint 1,440, a revolver 4,480 |
| Tier 10 | 56 deepslate 200, 20 Casull cartridges 200, the enchanting table of the Raven 920, a railgun 7,360, an enchanted golden apple 7,520 |
