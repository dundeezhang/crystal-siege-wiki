**Bags are the only viable source of materials after the start** (not the only source: you can still mine or chop what's around you, but it's slow and weak by comparison). Right-click a bag to open it (a short reel, then the items go to your inventory; anything that doesn't fit drops at your feet).

## Kinds and where they come from

| Bag | How you get it |
|---|---|
| **Goon Bag** | 2.5% chance from any siege mob kill except bosses (into the killer's inventory; kills by turrets or traps drop it on the ground), and from the pot: after a survived Chud Night one per 12 team kill points (leftover points carry to the next night), after a campaign win one per 10 |
| **Wave Bag** | From completing a Chud Night or campaign wave (a Chud Night's pot holds tier + night steps ÷ 5 per participant; a campaign wave's holds 1 + wave ÷ 3, rounded up, per participant: 2 each for waves 1–3, 3 for 4–6, 4 for 7–9, 5 for wave 10). One each, the rest by kill points |
| **Elite Bag** | From killing Elites (20% each; on the ground if a turret or trap got it), in a Chud Night, a campaign wave or a gate. Never from night or wave completion rewards. |
| **Boss Bag** | From winning a campaign wave (one for every player online) |

**Who gets the pot:** only players who stayed within 100 blocks of the crystal for at least half the fight. Everyone gets one Wave Bag first. The extra Wave Bags and all the pot's Goon Bags are split by your **kill points + 2** (last hit only: 1 a mob, 3 an Elite, 10 a boss). You get bags × (your points + 2) ÷ everyone's (points + 2), rounded down; leftover bags go to whoever was closest to the next one (exact ties at random). Turret and trap kills count toward the team's total but not toward anyone's own points.

Failing a night or wave voids its pot (Wave Bags and the pot's Goon Bags; after a lost campaign wave there are no Boss Bags or Team Emeralds either), but bags that dropped from kills during the fight are yours.

## Tiers

Every bag has a **tier**, the number of your **level** (the next campaign wave): level 1 gives Tier 1 bags; after the first campaign wave, Chud Nights give Tier 2. A campaign wave's reward bags (Boss Bags, Wave Bags and the pot's Goon Bags) are that wave's tier (wave 1 = Tier 1), even when an operator starts another level's wave with `/wave`; bags that drop from kills during it use your level's tier. **Gear, weapons and supplies share one loot pool per tier**; a better kind or a higher tier only shifts the odds toward stronger entries. Each entry has a first tier (obsidian from Tier 5, the Railgun from 8) and a power; entries above the bag's luck (tier + 0 Goon, +1 Wave, +3 Elite or Boss) get 55% rarer per step. **Ammo and defense kits** follow a fixed table per tier instead (below), the same for every bag kind.

## What's inside

**Download every drop:** the loot sheet lists every item each bag kind can give at every tier, with its chance per bag opened: [CSV for server build 0.12.2](/downloads/crystalsiege-loot-0.12.2.csv) (opens in any spreadsheet app). The older sheets are still there for comparison: [0.11.0 spreadsheet (.xlsx)](/downloads/crystalsiege-loot-0.11.0.xlsx) and [CSV](/downloads/crystalsiege-loot-0.11.0.csv), which were right from 0.11.0 to 0.12.1. **Since 0.12.5 the 0.12.2 sheet is out of date in four places:** bags give deepslate where it lists deepslate bricks (same tiers and amounts), there's no sand on its own, cactus only drops at Tiers 1–2, and barrels of ethanol and biodiesel always hold 12,000 mB.

| | Goon | Wave | Elite | Boss |
|---|---|---|---|---|
| Food | exactly 1 | 1 | 1 | 1 |
| Supply rolls | 2 | 4 | 5 | 7 |
| Amounts | ×1 | ×1.5 | ×2 | ×3 (all +6% per tier above 1) |
| **Ammo rolls** (every tier) | 2 | 3 | 4 | 5 |
| **Experience** when you open it (from Tier 3) | 10 | 25 | 50 | 100 (Tier 3 amounts; +10% of that per tier, so 17, 43 and 85 at Tier 10) |
| Gear (vanilla weapons and armour) | 15%: 1 piece | 60%: 1 piece | 1 piece: **5% Mythic, 50% Legendary**, else up to Epic; 30% a 2nd piece | **1 Legendary**, **20% a Mythic**, + 1 piece up to Epic |
| Weapon kit (from Tier 5) | 0.8% | 3.3% | 8% | 16% |
| Defense kit | 10% | 25% | 50% | 90% |
| **Enchanting** (from Tier 3) | 25% | 40% | 60% | 80% |
| Accessory (Artifacts, Relics; from Tier 3) | 2% | 8% | 25% | 50% |
| **Egg** (Trader Egg or Keeper Egg, half and half, of the bag's tier; comes with a bed) | 2% | 5% | 20% | 50% |
| **Fill Balls** (dirt, from Tier 2) | none | **8 in every bag** | none | **16 in every bag** |
| **Blueprint** | 5% | 15% | 25% | 35% |
| **Gate Pearl** (from Tier 2) | 3% | 8% | 15% | 20% |
| Spring launchers (2) | 5% | 10% | 15% | 20% |
| Waystone (from Tier 3) | 1% | 5% | 5% | 10% |

**The Tier 10 Boss Bag** (from beating wave 10) holds only a written book: **"Thanks for playing"**. No gear, food, ammo or experience. `/bag odds boss 10` says so.

**Food:** every bag has exactly one food: **bread** at Tiers 1–3, **cooked steak** at 4–6, **golden carrots** at 7–10. On top of that, **golden apples** are an extra chance from Tier 4 (better at higher tiers and in better bags), and **enchanted golden apples** a small extra chance from Tier 7.

**Supplies** (each roll picks one):

- **Building:** cobblestone, oak logs, glass, dirt (Tiers 1–4 only), **bricks** (the red ones) from Tier 2, **white concrete** from Tier 3, **deepslate** from Tier 4 (deepslate bricks before 0.12.5), obsidian from Tier 5. Stone bricks and sand on its own no longer drop.
- **Metals:** iron, coal and redstone dust; gold and nether quartz from Tier 2, diamonds from Tier 3. No modded ingots or parts (see the list below).
- **Mob drops:** string, bones, leather and slimeballs; ender pearls and blaze rods from Tier 3.
- **Traps:** bamboo spikes, pointed dripstone, cactus (with sand to place it on; Tiers 1–2 only), big dripleaf (Tiers 1–3 only), and from Tier 2 cobwebs, magma, soul sand and lava buckets. **Bamboo spikes** come 4–8 at Tiers 1–2, 5–10 at 3–4, 6–12 at 5–6, 7–14 at 7–8 and 8–16 at 9–10, the same in every bag kind.
- No farming: seeds and animals are gone. No amethyst shards.

**Enchanting** (its own part of the bag from Tier 3; one roll, amounts grow with the bag kind like supplies): books, lapis, bookshelves or an enchanting table. **Bottles o' enchanting are gone:** Tier 3+ bags give you **experience** straight away when you open them instead (chat shows "+N experience"). No Iron's Spells items.

**No longer in bags at any tier:** oak planks, ladders, chests, torches, oak fences and doors, iron bars and doors, blocks of iron; copper, aluminium, silver, nickel, steel, constantan, electrum and netherite ingots; coal coke, hemp fiber, treated wood, wire coils, mechanical components; lead, rope, flax, feathers, spider eyes, ink sacs, glowstone dust, blaze powder, phantom membranes, ghast tears; pistons, sticky pistons, repeaters, tripwire hooks, hoppers, dispensers, observers, campfires, water buckets; furnaces, stonecutters, grindstones, smithing tables, anvils, crafting tables; every Traveler's Backpack item and upgrade; every Apotheosis item and table (gems, sigils, gem dust, salvage materials) and the enchantment library. Modded gear (Cataclysm, Born in Chaos) no longer drops either. Since 0.12.2 also gone: stone bricks, amethyst shards, bottles o' enchanting, graphite electrodes, and poison and harming spikes; since 0.12.5, deepslate bricks (deepslate replaces them) and sand on its own.

**Ammo** is its own part of every bag: 2 rolls in a Goon Bag, 3 in a Wave Bag, 4 in an Elite Bag, 5 in a Boss Bag. Each roll is one stack, picked by the bag's tier (same odds for every bag kind; the stack size doesn't grow with the bag kind, better bags just roll more often):

| Ammo | Tiers | Per roll |
|---|---|---|
| Arrows | 1–4 | 6–12 |
| Potatoes | 1–2 | 8–16 |
| Crossbow bolts | 3–4 | 6–12 |
| TNT | 2–6 | 1–2 |
| Gunpowder | 3–6 | 4–8 |
| Cannonballs | 3–6 | 3–6 |
| Bombs | 4–7 | 1–3 |
| Blue bombs | 4–7 | 1–2 |
| Casull cartridges | 5–10 | 4–8 |
| Armor-piercing cartridges | 5–10 | 3–6 |
| Buckshot cartridges | 6–10 | 3–6 |
| High-explosive cartridges | 7–10 | 1–3 |
| Barrel of ethanol | 7–10 | one full barrel, 12,000 mB |
| Barrel of biodiesel | 8–10 | one full barrel, 12,000 mB |
| Netherite rods (railgun ammo) | 9–10 | 1–2 |
| Dragon's breath cartridges | 9–10 | 2–4 |

| Tier | Odds per ammo roll |
|---|---|
| 1 | arrows 70%, potatoes 30% |
| 2 | arrows 50%, potatoes 40%, TNT 10% |
| 3 | arrows 50%, bolts 20%, TNT 10%, gunpowder 10%, cannonballs 10% |
| 4 | arrows 35%, bolts 25%, TNT, gunpowder and cannonballs 10% each, bombs 5%, blue bombs 5% |
| 5 | Casull 50%, armor-piercing 10%, TNT, gunpowder and cannonballs 10% each, bombs 5%, blue bombs 5% |
| 6 | Casull 40%, armor-piercing 10%, buckshot 10%, TNT, gunpowder and cannonballs 10% each, bombs 5%, blue bombs 5% |
| 7 | Casull 40%, armor-piercing 15%, buckshot 15%, high-explosive 10%, ethanol 10%, bombs 5%, blue bombs 5% |
| 8 | Casull 30%, armor-piercing 20%, buckshot 20%, high-explosive 10%, ethanol 15%, biodiesel 5% |
| 9 | Casull 15%, armor-piercing 20%, buckshot 20%, high-explosive 15%, ethanol 10%, biodiesel 10%, netherite rods 5%, dragon's breath 5% |
| 10 | Casull 10%, armor-piercing 10%, buckshot 10%, high-explosive 20%, ethanol 10%, biodiesel 20%, netherite rods 10%, dragon's breath 10% |

Graphite electrodes no longer drop (netherite rods replace them). Fireworks, fire charges and spectral arrows don't drop.

**Defense kits** contain everything to use them at once. When a bag holds a kit, which one depends only on the tier (the same in every bag kind):

| Tier | Kit |
|---|---|
| 1–2 | Potato cannon |
| 3 | Crossbow turret 80%, Cannon 20% |
| 4 | Crossbow turret 70%, Cannon 30% |
| 5 | Cannon 50%, Gun turret 50% |
| 6 | Cannon 30%, Gun turret 70% |
| 7 | Cannon 20%, Gun turret 60%, Chemical turret 20% |
| 8–10 | Gun turret 70%, Chemical turret 30% |

| Kit | What's in it |
|---|---|
| **Potato cannon** | turret base, turret, 64 potatoes, a generator |
| **Crossbow turret** | turret base, turret, 64 bolts, a generator |
| **Cannon** | a cannon, 16 cannonballs, 16 gunpowder |
| **Gun turret** | an IE gun turret, 64 Casull cartridges, a generator. **No lever** |
| **Chemical turret** | an IE chemical turret, a barrel of ethanol, a fluid pipe, a generator. **No lever** |

**IE turrets need a redstone signal** to fire, and their kits don't include a lever: put a lever (cobblestone + stick), a redstone torch or a block of redstone next to the turret. The bag reminds you in chat when one drops.

The Cactus, Bamboo spikes, Poison spikes and Harming spikes kits are gone: bamboo spikes, cactus and big dripleaf are trap supplies now, and poison and harming spikes no longer drop. The Dispenser trap, Disposable turret, TNT trap, Slowing floor, Bombs, Blue bombs, Lava trap, Turret pair and Cannon battery kits went in 0.11.0.

Turrets and the generator are explained in [Turrets](defenses.md#turrets), spikes and traps in [Defenses](defenses.md#bamboo-spikes). The chat explains the setup when you get one.

## Building items

**Fill Balls** are throwable snowballs filled with **dirt**. Throw one into a crater, miner hole or tunnel and it fills the hole **from the bottom up**, at most **32** blocks, and stops at the surface. On flat ground it places 16 blocks in one layer. It fills open spots (air, plants, snow, water or lava), never replaces your blocks, never uses blocks from your inventory, and never touches the crystal zone or the red spawn ring. A ball that finds nothing to fill drops back as an item.

- **Daytime only:** at night the throw is refused and you keep the ball (one that lands after dark drops back).
- From Tier 2, **every Wave Bag has 8 and every Boss Bag 16**, always that many. Goon and Elite Bags don't give them.
- Bags only give dirt balls. Balls of other materials (oak, cobblestone, bricks, deepslate, concrete, obsidian) no longer drop, but ones you already have still work. Concrete balls place white concrete, old stone brick balls place bricks, and old deepslate brick balls place deepslate.

**Blueprints** place a whole prebuilt in one click, with every block included. Hold one to see a particle outline of the build where you're looking (white = placed, red = blocked); right-click a block to build it **in front of you, facing the way you're looking**. It works any time, day or night, even on top of mobs. It only fills air, plants, snow and fluids, never your blocks, bedrock or the crystal zone, and skips any blocks that fall in the red spawn ring. It needs **at least half its blocks to fit**, otherwise it refuses and you keep it.

| Design | Size | Share of blueprints |
|---|---|---|
| Wall | 5 wide × 3 high × 1 deep | 35% |
| Floor | a 5×5 sheet, 1 thick: lay it on the ground, or on top of walls as a roof (it was called Floor/Roof before 0.12.2; old ones rename themselves) | 25% |
| Pillbox | 5×5 × 3 high, window slits, an iron door facing you with a stone button inside and out (mobs can't open it) | 18% |
| Tower | 3×3, 7 high, ladder inside, 5×5 platform on top | 13% |
| Big Wall | 7 long × 5 high × 3 thick | 9% |

The **Outpost, Bastion and Keep** are gone: those blueprints, and old **Thick Wall** ones, now build a **Big Wall**. The **Gate Wall** is gone (since 0.12.4): an old Gate Wall Blueprint turns into a Wall Blueprint of the same material, and gate walls you already built stay as they are.

**Materials follow the level.** Every design comes in every material, built from that material's main block (concrete Blueprints build **white concrete**, old ones included). **Bricks** (the red ones) replaced stone bricks in 0.12.2: stone brick Blueprints you already have build bricks now and rename themselves to "Bricks …" (a name you gave one with an anvil stays). **Deepslate** replaced deepslate bricks in 0.12.5, just as strong: Deepslate Bricks Blueprints you have turn into Deepslate ones of the same design and count within a few seconds (a name you gave one stays), and build deepslate. A material gets rarer as it nears its last level; obsidian starts rare at level 5. The same odds apply to every bag kind (share of blueprints, %):

| Level | Oak | Cobblestone | Bricks | Concrete | Deepslate | Obsidian |
|---|---|---|---|---|---|---|
| 1 | 60 | 40 | | | | |
| 2 | 45 | 40 | 15 | | | |
| 3 | 30 | 35 | 25 | 10 | | |
| 4 | 18 | 30 | 27 | 17 | 8 | |
| 5 | 5 | 22 | 28 | 24 | 15 | 6 |
| 6 | | 14 | 26 | 28 | 22 | 10 |
| 7 | | 5 | 22 | 30 | 29 | 14 |
| 8 | | | 14 | 30 | 38 | 18 |
| 9 | | | 5 | 28 | 43 | 24 |
| 10 | | | | 25 | 45 | 30 |

A bag holds a blueprint 5% (Goon), 15% (Wave), 25% (Elite) or 35% (Boss) of the time.

## Gate pearls

A **Gate Pearl** is a low-risk way to **test your defenses by day**. **Right-click a block with it** and it sends **3 waves** of mobs at the **crystal**, coming out **on that block** (on top of it, or beside it if you clicked the side of a wall), so you choose where they attack from. The next wave comes 10 seconds later, or straight away if you've killed the last one. There's **no timer, no bar on screen and no reward bag** for finishing. Chat says where the gate opened.

- **Where it works:** in the Overworld, outside the crystal's zone, on a spot where mobs can stand (solid ground with 2 blocks of air above it). Clicked on the side of a wall up to 3 blocks above the floor, the waves come out on the floor below. Used at the air, in another dimension or where mobs have no room to stand, it does nothing and you keep the pearl.
- **If the spot is built over or dug out** while the gate runs, every mob still to come (the rest of the current wave too) comes from the red spawn ring instead; chat says so.
- **Gate mobs that wander into unloaded chunks still count**, so the next wave waits for them (up to a minute).

| Pearl | Mobs | Difficulty |
|---|---|---|
| **Small** (green name) | 3 waves × 4 (12) | the pearl's tier, N-00 |
| **Big** (aqua, bold) | 3 waves × 8 (24) | a bit harder, N-05 |

- Mobs are picked like a Chud Night's at the pearl's tier, but never lurkers or bosses.
- **At most 25 gate mobs are alive at once.** Since 0.12.0 a wave bigger than that isn't cut short: the rest arrive as slots free up.
- **Not on Peaceful:** Peaceful removes every siege mob, so a pearl says so instead of opening.
- Gate kills still drop bags as usual: a Goon Bag 2.5% per kill and an Elite Bag 20% per elite, at the pearl's tier. They don't add to the night's pot.
- Gate mobs **don't burn in daylight**, like every siege mob (your fire, lava, fire blocks and campfires still work on them).
- Summons (maggots a mob leaves behind, siamese halves, phantom creeper copies, Elite Goon copies) don't count toward a gate's mobs.
- Chat says who used which pearl. Only one gate runs at a time.
- **Refused** (red message) without a placed crystal, during a Chud Night or campaign wave, while another gate is running, or while the game is paused.
- **How risky:** a few simple Walls keep crystal damage near zero; with no defense at all it's usually small, but an unlucky pearl can hurt the crystal badly, so build something first.
- Old pearls rename themselves: Minor becomes Small, Major and Grand become Big.

**How often:** a bag holds a pearl 3% (Goon), 8% (Wave), 15% (Elite) or 20% (Boss) of the time. Big pearls are rarer at low luck (luck = bag tier, +1 Wave, +3 Elite or Boss): a Big pearl is 4.4% of pearls at luck 1, 9.2% at 2, 18.4% at 3 and 33.3% from 4 (so an Elite or Boss Bag pearl is a Big one a third of the time).

## Gear rarity in Goon and Wave Bags

Wave Bags (gear 60% of the time) by tier; Goon Bags roll like a Wave Bag one tier lower, with half the Mythic chance:

| Bag tier | Common | Uncommon | Rare | Epic | Legendary | Mythic |
|---|---|---|---|---|---|---|
| 1 | 35.9% | 50.1% | 13.2% | 0.7% | 0.0% | 0.1% |
| 2 | 20.9% | 52.1% | 24.6% | 2.2% | 0.0% | 0.2% |
| 3 | 10.1% | 45.2% | 38.3% | 6.1% | 0.1% | 0.2% |
| 4 | 4.0% | 32.3% | 49.1% | 14.1% | 0.3% | 0.3% |
| 5 | 1.3% | 19.1% | 51.8% | 26.6% | 0.9% | 0.3% |
| 6 | 0.4% | 9.3% | 45.5% | 41.9% | 2.5% | 0.4% |
| 7 | 0.1% | 3.9% | 33.8% | 55.7% | 6.1% | 0.5% |
| 8 | 0.0% | 1.4% | 21.6% | 63.9% | 12.5% | 0.6% |
| 9 | 0.0% | 0.4% | 12.1% | 64.2% | 22.5% | 0.8% |
| 10 | 0.0% | 0.1% | 6.0% | 57.0% | 35.7% | 1.1% |

**Gear strength follows the tier:** base material (chainmail at Tier 1, iron 2–3, diamond 4–6, netherite 7–10; Common one step lower, Mythic one higher) and affix roll strength (Tier 1 rolls low, Tier 10 near the top; Legendary rolls a bit higher and Mythic much higher). A Tier 1 Mythic carries you through the early levels and is outclassed later; a Tier 9 Mythic still holds up in wave 10. Legendary and Mythic pulls are announced to everyone.

`/bag odds <kind> [tier]` shows these numbers in game.

## Team Emeralds and Traders

- **Team Emeralds** are shared by everyone (sidebar). Earned: surviving a Chud Night (10 + 4 × level, doubled on a blood moon), winning a campaign wave (40 + 40 × wave), killing a Merchant (a fixed 10 + 4 × level). Any emerald that lands in your inventory (an emerald block counts 9) is removed and added to the balance 1:1.
- **Trader Eggs** have a tier (since 0.12.4): the tier of the bag they came from, in the egg's name ("Tier 3 trader egg"). An older egg without a tier takes the current bag tier when you place it. Right-click a block to place a trader, named for its tier ("T3 trader: Rook", above its head and as its menu title), with **4 to 8 trades from its tier**. Its trades never change. Trades cost Team Emeralds; every purchase is announced ("X exchanged 12 Team Emeralds for 12× Iron Ingot"). Your balance is on the emerald button at the bottom of the trader menu (point at it). Stock refills every morning after a Chud Night (survived or failed) and after every campaign wave you win.
- **Beds:** every Trader and Keeper Egg comes with a **bed** of a random colour. A trader claims the **nearest free bed within 8 blocks** and stays within **4 blocks** of it. It sometimes tries to slip away, but never strays far from its bed. It **sleeps during Chud Nights and campaign waves**, and wakes for 10 s if a mob hits it. Breaking its bed frees it. **A trader without a bed** (since 0.12.5) wanders like a normal villager: nothing walks it back, it opens wooden doors and it can walk into danger. Give it a bed to keep it close.
- Traders get a **random name** and wander like villagers near their bed. They can't be picked up. **They can be killed:** by mobs (siege mobs turn on them when close, like they do on players, Hunters go after them within 32 blocks, and **Vexes hunt them through walls**) and, since 0.12.4, by players, traps (cactus, spikes) and explosions, yours included. Falling, suffocating, crowding, drowning and freezing can't hurt them. Turrets never aim at them, but a turret shot can hit one that stands in the way, and an IE turret with **Neutrals** turned on shoots them.
- **Keeper Eggs** place a **Crystal Keeper**, who sells crystal max HP at its own tier and the crystal's self-defense blast; every keeper has its own prices (see [Crystal](crystal.md#crystal-keeper)).

**What a trader sells** (since 0.12.4):

- **Trade 1** is always a building block and **trade 2** always ammo, both of the trader's tier.
- **The other 2 to 6** are different goods that loot bags of that tier can give: metals, traps, mob drops, defense kits, enchanting, Blueprints, golden and enchanted golden apples, Gate Pearls, travel items and weapon kits. Each is picked about as often as bags of that tier give it, so metals and traps are common and weapons rare.
- **Never sold:** gear and accessories, Trader and Keeper Eggs, gems, plain food, experience, Fill Balls, rarity materials and loot bags.
- **One purchase** is what one roll in a bag gives. Weapon and defense kits come complete (the Cannon kit: a cannon, 16 cannonballs and 16 gunpowder), and barrels come with their fluid.
- **Price** depends on the kind of good, how rare it is (rarer costs more, up to 4×), the tier (+15% per tier above 1) and the trader (±20% each).
- **Stock:** 6 of a building block, 4 of ammo; anything else 4 if it costs up to 8, 3 up to 20, 2 up to 50 and 1 above that.
- **Traders placed before 0.12.4** got a new set of trades under these rules the first time they loaded, keeping the tier of their old trades.

| Example prices (Team Emeralds, before a trader's ±20%) | |
|---|---|
| Tier 1 | 48 cobblestone 2, 12 iron 5, Potato cannon kit 40 |
| Tier 5 | Cannon kit or Gun turret kit 64, a golden apple 24, a revolver 112, Blueprints 15 (oak Wall) to 86 (obsidian Big Wall) |
| Tier 10 | Gun turret kit 79, Chemical turret kit 121, railgun 190, an enchanted golden apple 188 |
