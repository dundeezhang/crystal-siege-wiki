**Bags are the only viable source of materials after the start** (not the only source: you can still mine or chop what's around you, but it's slow and weak by comparison). Right-click a bag to open it (a short reel, then the items go to your inventory; anything that doesn't fit drops at your feet). **Since 0.20.6 a bag is safe while it opens:** if you disconnect or the server stops, it finishes opening at once and the loot is in your inventory when you're back; if you die, it goes on after you respawn. **You can't store items in a loot bag** (since 0.20.6; a bag from before the update that has some in it gives them back when you open it). **Since 0.17.8 identical items from one bag land as one stack** (as many as fit in a stack), so two bread rolls come out together. **Since 0.19.0 bags give no turrets:** they give [Turret Parts](#turret-parts) for the Turret Bench instead.

## Kinds and where they come from

| Bag | How you get it |
|---|---|
| **Goon Bag** | 2.5% chance from any siege mob kill except bosses (into the killer's inventory; kills by turrets or traps drop it on the ground), and from the pot: after a survived Chud Night one per 11 to 24 team kill points by the wave you're heading for (12 before wave 1; since 0.18.0, it was 12 everywhere; see [Dawn](chud-nights.md#dawn); leftover points carry to the next night), after a campaign win one per 10 |
| **Wave Bag** | From completing a Chud Night or campaign wave. **A Chud Night gives each participant 2 for a level's L-01, 4 for L-02 and 5 for L-03** (since 0.18.0; from 0.15.0 it was the night's number, 1 to 10), so 11 a level and 55 for the five levels before a campaign wave, won straight through. A campaign wave's pot holds 1 + wave ÷ 3, rounded up, per participant (2 each for waves 1–3, 3 for 4–6, 4 for 7–9, 5 for wave 10): one each, the rest by kill points |
| **Elite Bag** | From killing Elites (20% each; on the ground if a turret or trap got it), in a Chud Night, a campaign wave or a gate. Never from night or wave completion rewards. |
| **Boss Bag** | From winning a campaign wave (one for every player online) |

**Who gets the pot:** only players who stayed within 100 blocks of the crystal for at least half the fight. In a Chud Night, time when nobody is online doesn't count, and your kills and time from before a server restart do (both since 0.21.5). After a Chud Night everyone gets the same number of Wave Bags (2, 4 or 5). After a campaign wave everyone gets one Wave Bag first. A campaign wave's extra Wave Bags and every pot's Goon Bags are split by your **kill points + 2** (last hit only: 1 a mob, 3 an Elite, 10 a boss; before 0.21.3 wave 1's boss, Umvuthi, counted twice). You get bags × (your points + 2) ÷ everyone's (points + 2), rounded down; leftover bags go to whoever was closest to the next one (exact ties at random). Turret and trap kills count toward the team's total but not toward anyone's own points. **If you're on the death screen when the pot pays out** (since 0.20.6), your bags wait until you respawn; if you leave the server instead, they drop where you died.

Failing a night or wave voids its pot (Wave Bags and the pot's Goon Bags; after a lost campaign wave there are no Boss Bags and no Team Emeralds for the wave either), but bags that dropped from kills during the fight are yours, and so are the Team Emeralds the [kills paid](#what-kills-pay).

## Tiers

Every bag has a **tier**, the number of the **campaign wave you're heading for** (since 0.18.0): Tier 1 on levels 1–5, Tier 2 on 6–10 … Tier 10 on 46–50, so after the first campaign wave Chud Nights give Tier 2. `/bag odds <kind> level <1-50>` says which tier a level drops. A campaign wave's reward bags (Boss Bags, Wave Bags and the pot's Goon Bags) are that wave's tier (wave 1 = Tier 1), even when an operator starts another wave with `/wave`; bags that drop from kills during it use your level's tier. **Since 0.13.0 every part of a bag has a fixed table per tier**, exactly as the [loot sheet](#whats-inside) lists it. **Most rolls give the same amount in every bag kind** (a Tier 1 Boss Bag's bread roll is the same 2–3 as a Goon Bag's); a better bag kind rolls more often and has better chances at the rare parts. **Supplies and ammo are the exception** (since 0.17.8): Wave, Elite and Boss Bags roll them fewer times than before, with bigger amounts a roll, so you get about the same amount in fewer, bigger stacks (see [What's inside](#whats-inside)). Each item has a first tier (obsidian from Tier 5, the Railgun from 8), and the odds within a part shift toward stronger items as the tier goes up.

**How a part rolls:** a part with a chance under 100% and several rolls checks its chance on each roll. A Wave Bag's rarity materials (20%, 2 rolls, from Tier 5) give none in 64% of bags, one roll's worth in 32% and two in 4%.

## What's inside

**Download every drop:** the loot sheet lists every item each bag kind can give at every tier, with its chance per roll and per bag opened: [CSV](/downloads/crystalsiege-loot-0.14.0.csv) (opens in any spreadsheet app). **The bags roll straight from it**, so its numbers are the game's. It's the 0.13.1 plan with every loot change since: server build 0.15.1's (experience at Tiers 1–2, the trident in gear from Tier 5, the letter tiers in block, Blueprint and Fill Ball names), 0.16.9's smaller food, iron and arrow amounts, 0.17.4's earlier turrets, 0.17.8's fewer, bigger stacks, 0.19.0's Turret Parts in place of turret kits, 0.19.4's Repair Trowel, 0.19.7's removal of gems, the Gem Case, the Gem Cutting Table and the Sigils of Socketing and Withdrawal, and 0.20.1's arrows in place of crossbow bolts (updated December 23, 2026). The older sheets are still there for comparison: the [0.13.1 plan CSV](/downloads/crystalsiege-loot-0.13.1-plan.csv) (right from 0.13.0 to 0.15.0), [0.12.2 CSV](/downloads/crystalsiege-loot-0.12.2.csv) (right from 0.12.2 to 0.12.5, apart from 0.12.5's deepslate, sand, cactus and barrel changes) and the [0.11.0 spreadsheet (.xlsx)](/downloads/crystalsiege-loot-0.11.0.xlsx) and [CSV](/downloads/crystalsiege-loot-0.11.0.csv).

| | Goon | Wave | Elite | Boss |
|---|---|---|---|---|
| Food rolls | 1 | 2 | 2 | 3 |
| Supply rolls (since 0.17.8; were 1, 3, 6, 12) | 1 | 2, ×1.5 the amount | 3, ×2 the amount | 5, ×2.4 the amount |
| **Block rolls** (since 0.17.8; were 50%: 2, 3, none, 5) | 50%: 1 | 1 | **none** | 2 |
| **Ammo rolls** (since 0.17.8; were 2, 3, 4, 5) | 2 | 2, ×1.5 the amount | 2, ×2 the amount | 3, about ×1.7 the amount |
| **Experience** when you open it | 30 | 75 | 150 | 300 (Tier 3 amounts. Tier 1: 24, 60, 120, 240; Tier 2: 27, 68, 135, 270; from Tier 3, +10% of the Tier 3 amount per tier, so 51, 128 and 255 at Tier 10) |
| Gear (vanilla weapons and armour; see [Gear](#gear-in-bags)) | 10%: 1 standard piece | 50%: 1 standard piece | 1 standard piece, 50% a premium piece | 1 premium piece and 1 Legendary or Mythic |
| Weapon kit (from Tier 5) | 0.8% | 3.3% | 8% | 16% |
| **Turret Parts** (since 0.19.0; was a turret kit) | 10%: 8 | 25%: 8 | 50%: 12 | 90%: 16 |
| **[Repair Trowel](defenses.md#repair-trowel)** (since 0.19.4, every tier) | none | 3% | 6% | none |
| **Enchanting** (from Tier 3) | 10%, 2 rolls | 30%, 3 rolls | 50%, 4 rolls | 5 rolls |
| **Each workstation** (from its tier, below) | 5% | 10% | 20% | 50% |
| **Sigil** (from Tier 5 since 0.19.7; Tiers 5–7, 8, 9–10) | 0.75%, 1.05%, 1.35% | 2.5%, 3.5%, 4.5% | 5%, 7%, 9% | 12.5%, 17.5%, 22.5% |
| **Rarity materials** (from Tier 5) | 5%, 1 roll | 20%, 2 rolls | 50%, 3 rolls | 4 rolls |
| Accessory (Artifacts, Relics; from Tier 3) | 2% | 8% | 25% | 50% |
| **Egg** (Trader Egg or Keeper Egg, half and half, of the bag's tier; comes with a bed) | 2% | 5% | 20% | 50% |
| **Fill Balls** (dirt, from Tier 2; halved in 0.17.8) | none | **4 in every bag** | none | **8 in every bag** |
| **Blueprint** (since 0.17.8; was 5%, 15%, 25%, 35%, always 1) | 40%: 1 | 85%: **2 of the same** | 25%: 1 | **always, 2–3 of the same** |
| **Gate Pearl** (from Tier 2) | 3% | 8% | 15% | 20% |
| Waystone (from Tier 3) | 1% | 5% | 5% | 10% |

A percentage with several rolls is checked on each roll (see [Tiers](#tiers)). **Elite Bags give at least as much as Wave Bags** in every part except blocks and Fill Balls, which Elite Bags don't give, and Blueprints, which Wave Bags give far more often since 0.17.8.

**The Tier 10 Boss Bag** (from beating wave 10) holds only a written book: **"Thanks for playing"**. No gear, food, ammo or experience. `/bag odds boss 10` says so.

**Food:** each food roll gives **bread** at Tiers 1–3 (2–3 a roll), **cooked steak** at 4–6 (1–2 or 1–3), **golden carrots** at 7–10 (1–3 or 2–3). Since 0.16.9 that is a quarter of what it was (bread was 6–10 at Tier 1, steak 5–10, golden carrots 6–12), so plan your food. On top of that, **golden apples** are an extra chance from Tier 4, one a roll (Goon and Wave 1 roll, Elite and Boss 2; better at higher tiers and in better bags), and **enchanted golden apples** a small extra chance from Tier 7.

**Blocks** (each roll picks one; amounts +6% a tier, the same in every bag kind; since 0.17.8 fewer rolls, with [Blueprints](#building-items) making up most of the difference): 32–64 cobblestone; 16–32 dirt or glass; 8–16 oak logs (half since 0.16.4, was 16–32); 24–48 **bricks** (the red ones), **white concrete** or **deepslate**; 4–8 obsidian at every tier. Glass is 5% of every block roll; the rest by tier (% of a block roll):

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

**Supplies:** each supply roll picks one item (no building blocks since 0.13.0). **The amounts below are a Goon Bag's.** Since 0.17.8 Wave, Elite and Boss Bags roll supplies fewer times (2, 3 and 5 instead of 3, 6 and 12) and give more a roll to make up for it: about **1.5×** the amount in a Wave Bag, **2×** in an Elite Bag and **2.4×** in a Boss Bag (iron ingots at Tier 5: 7–14 Goon, 11–21 Wave, 15–29 Elite, 18–35 Boss). On average a bag gives about as much of each item as before. The loot sheet above has every amount.

- **Metals:** iron ingots, coal and redstone dust (iron ingots 6–11 a roll at Tier 1, 7–14 at Tier 5, 8–18 at Tier 10; about 30% fewer since 0.16.9, was 8–16, 10–20 and 12–25); gold and nether quartz from Tier 2, diamonds from Tier 3, **amethyst shards** from Tier 5 (about 2% of a roll), netherite scrap from Tier 6, a smithing template now and then from Tier 7. No modded ingots or parts (see the list below).
- **Mob drops:** string, bones, leather and slimeballs; ender pearls and blaze rods from Tier 3, a few shulker shells from Tier 8.
- **Traps:** pointed dripstone, cactus (with sand to place it on; Tiers 1–2 only), big dripleaf (Tiers 1–3 only), lava buckets from Tier 2 (always 1, as they don't stack: since 0.17.8 they're more likely instead, at Tier 5 3.5% of a roll in a Goon Bag, 5.25% Wave, 7% Elite and 8.4% Boss, and the other supplies a little less likely and a little bigger to match), magma and soul sand at Tiers 2–5, cobwebs from Tier 4, and the **spring launcher** (about 1% of a roll at every tier: 2 in a Goon Bag, 3 Wave, 4 Elite, 5 Boss).
- **Bamboo spikes** in three kinds: plain, **poison** from Tier 2 and **harming II** from Tier 3, split evenly. Plain and poison come 4–8 at Tiers 1–2, 5–10 at 3–4, 6–12 at 5–6, 7–14 at 7–8 and 8–16 at 9–10; harming spikes half that.
- No farming: seeds and animals are gone.

**Enchanting** (its own part of the bag from Tier 3; the same amount per roll in every bag kind): lapis and bookshelves, and from Tier 4 the Apothic shelves by tier: hellshelves and seashelves, then deepshelves and sculkshelves, then endshelves. The **glowing and blazing hellshelf** and the **crystalline and heart-forged seashelf** drop at Tiers 4–8. Eight specials are 1% of a roll each at Tiers 5–10: the geode-encased bookshelf of stability, deepshelf of arcane treasures, seashelf of aquatic filtration, hellshelf of sight, hellshelf of masterful sight, tome of superior scrapping, tome of extraction and prismatic cobweb. **No enchanted books** since 0.13.0. **Bottles o' enchanting are gone:** every bag gives you **experience** straight away when you open it instead (chat shows "+N experience"); since 0.15.1 that starts at Tier 1 (it was Tier 3), so by the time the first Enchanting Table can drop (Tier 3) you can already have about level 30 from bags alone (our estimate). No Iron's Spells items.

**Workstations:** each one has its own chance in every bag from its tier (the table above), so one bag can hold several: **Salvaging Table** from Tier 2, the **Enchanting Table** from Tier 3 (at Tiers 9–10 the **Enchanting Table of the Raven** instead), **Reforging Table** from Tier 5, **Enchantment Library** from Tier 7 and **Augmenting Table** from Tier 8. **Since 0.15.1 these workstations can only be placed inside the red spawn ring** (in your base, at any height): anywhere else the placement is refused and you keep the item ("Workstations only go inside the red spawn ring (any height). Keep them safe near the crystal."). Ones you placed outside before stay where they are. Ordinary crafting tables go anywhere.

**No gems since 0.19.7.** Bags no longer give Apotheosis gems (the guaranteed gems and the bonus gems are both gone), nor the gem-only items: the **Gem Case**, the **Gem Cutting Table**, the **Sigil of Socketing** and the **Sigil of Withdrawal**. Bags are less cluttered for it: a Tier 5 Wave Bag holds about 10.5 stacks instead of about 13. Gems you already have still work (see [Gear](weapons.md#gems-and-sockets)).

**Sigils** (from Tier 5 since 0.19.7, one at a time): rebirth from Tier 5, enhancement and malice from Tier 8, supremacy at Tiers 9–10. Each one is exactly as likely per bag as before 0.19.7 (a Tier 9 Wave Bag: rebirth 2%, enhancement 1.5%, malice 0.8%, supremacy 0.2%); the sigil part just got smaller by the share socketing and withdrawal had. Bags of Tiers 2–4 give no sigil now. There is no sigil of unnaming.

**Rarity materials** (from Tier 5): luminous crystal shards (2–4), arcane sands (1–2) and godforged pearls (1). Shards are 80% of a roll at Tier 5 and 10% at Tier 10; sands and pearls get more common as the tier goes up.

**No longer in bags at any tier:** oak planks, ladders, chests, torches, oak fences and doors, iron bars and doors, blocks of iron; copper, aluminium, silver, nickel, steel, constantan, electrum and netherite ingots; coal coke, hemp fiber, treated wood, wire coils, mechanical components; lead, rope, flax, feathers, spider eyes, ink sacs, glowstone dust, blaze powder, phantom membranes, ghast tears; pistons, sticky pistons, repeaters, tripwire hooks, hoppers, dispensers, observers, campfires, water buckets; furnaces, stonecutters, grindstones, smithing tables, anvils, crafting tables; every Traveler's Backpack item and upgrade; gem dust, mysterious scrap metal, timeworn fabric and echo shards; enchanted books (since 0.13.0). Modded gear (Cataclysm, Born in Chaos) no longer drops either. Since 0.12.2 also gone: stone bricks, bottles o' enchanting and graphite electrodes; since 0.12.5, deepslate bricks (deepslate replaces them) and sand on its own.

**Ammo** is its own part of every bag: 2 rolls in a Goon, Wave or Elite Bag and 3 in a Boss Bag (since 0.17.8; were 2, 3, 4 and 5). Each roll is one stack, picked by the bag's tier (the same odds for every bag kind). **Since 0.17.8 better bags give bigger stacks** to make up for the fewer rolls: about 1.5× a Goon Bag's amount in a Wave Bag, 2× in an Elite Bag and 1.7× in a Boss Bag, so a bag gives about as much ammo as before. Before 0.17.8 every bag kind gave the Goon Bag's amount.

| Ammo | Tiers | Goon | Wave | Elite | Boss |
|---|---|---|---|---|---|
| Arrows (since 0.20.1) | 1 | 4–9 | 6–14 | 8–18 | 7–15 |
| Arrows (since 0.20.1) | 2 | 5–9 | 8–13 | 10–18 | 8–15 |
| Arrows (at Tiers 1–2 too before 0.20.1) | 3–4 | 4–7 (6–12 before 0.16.9) | 6–11 | 8–14 | 7–11 |
| TNT | 2–6 | 1–2 | 2–3 | 2–4 | 2–3 |
| Gunpowder | 3–6 | 4–8 | 6–12 | 8–16 | 7–13 |
| Cannonballs | 3–6 | 3–6 | 5–9 | 6–12 | 5–10 |
| Bombs | 4–7 | 1–3 | 2–4 | 2–6 | 2–5 |
| Blue bombs | 4–7 | 1–2 | 2–3 | 2–4 | 2–3 |
| Casull cartridges | 3–10 (5–10 before 0.17.4) | 4–8 | 6–12 | 8–16 | 7–13 |
| Armor-piercing cartridges | 5–10 | 3–6 | 5–9 | 6–12 | 5–10 |
| Buckshot cartridges | 6–10 | 3–6 | 5–9 | 6–12 | 5–10 |
| High-explosive cartridges | 7–10 | 1–3 | 2–4 | 2–6 | 2–5 |
| Barrel of ethanol (full, 12,000 mB) | 5–10 (7–10 before 0.17.4) | 1 | 1–2 | 2 | 1–2 |
| Barrel of biodiesel (full, 12,000 mB) | 8–10 | 1 | 1–2 | 2 | 1–2 |
| Netherite rods (railgun ammo) | 9–10 | 1–2 | 2–3 | 2–4 | 2–3 |
| Dragon's breath cartridges | 9–10 | 2–4 | 3–6 | 4–8 | 3–7 |

| Tier | Odds per ammo roll |
|---|---|
| 1 | arrows 100% |
| 2 | arrows 90%, TNT 10% |
| 3 | arrows 50%, Casull 20%, TNT 10%, gunpowder 10%, cannonballs 10% |
| 4 | arrows 35%, Casull 25%, TNT, gunpowder and cannonballs 10% each, bombs 5%, blue bombs 5% |
| 5 | Casull 40%, armor-piercing 10%, ethanol 10%, TNT, gunpowder and cannonballs 10% each, bombs 5%, blue bombs 5% |
| 6 | Casull 30%, armor-piercing 10%, buckshot 10%, ethanol 10%, TNT, gunpowder and cannonballs 10% each, bombs 5%, blue bombs 5% |
| 7 | Casull 40%, armor-piercing 15%, buckshot 15%, high-explosive 10%, ethanol 10%, bombs 5%, blue bombs 5% |
| 8 | Casull 30%, armor-piercing 20%, buckshot 20%, high-explosive 10%, ethanol 15%, biodiesel 5% |
| 9 | Casull 15%, armor-piercing 20%, buckshot 20%, high-explosive 15%, ethanol 10%, biodiesel 10%, netherite rods 5%, dragon's breath 5% |
| 10 | Casull 10%, armor-piercing 10%, buckshot 10%, high-explosive 20%, ethanol 10%, biodiesel 20%, netherite rods 10%, dragon's breath 10% |

**No crossbow bolts since 0.20.1:** Crossbow turrets shoot arrows now, so arrows took the bolts' place at Tiers 1–2 (bolts were 30% of an ammo roll at Tier 1 and 40% at Tier 2, 6–12 in a Goon Bag). A bag gives about as many arrows as it gave arrows and bolts together: about 13 in a Goon Bag, 20 in a Wave Bag, 26 in an Elite Bag and 33 in a Boss Bag at Tier 1. **From Tier 5 bags give no arrows**, so save some or craft them. Bolts you still have turn into arrows (see [One ammo per turret](defenses.md#one-ammo-per-turret)).

**Each turret takes one ammo since 0.19.8** (see [One ammo per turret](defenses.md#one-ammo-per-turret)): plain arrows for Crossbow turrets (your bow uses the same ones), cannonballs for Cannons (gunpowder is their charge), Casull for Gun turrets, ethanol for Fire Turrets. Armor-piercing, buckshot, high-explosive and dragon's breath cartridges are for your revolver, biodiesel for your chemical thrower; bombs are thrown and TNT placed. From Tier 9 Casull is less than half of the cartridges, so keep it for your Gun turrets. Since 0.21.2 the team upgrade [Efficient loaders](crystal.md#turret-upgrades) lets up to 30% of your turrets' shots use no ammo (not the Cannon's).

**Potatoes no longer drop** (since 0.17.4: they were potato cannon ammo at Tiers 1–2; crossbow bolts took their place, and since 0.20.1 arrows). Graphite electrodes no longer drop (netherite rods replace them). Fireworks, fire charges and spectral arrows don't drop.

### Turret Parts

**Since 0.19.0 no bag gives a turret kit**, of any kind or tier. The part of the bag that held one gives **one stack of Turret Parts** instead, with the same chance as before, in every tier: **8 parts** in 10% of Goon Bags and 25% of Wave Bags, **12** in 50% of Elite Bags and **16** in 90% of Boss Bags. Spend them at your **Turret Bench** on turrets (a Crossbow turret is 8 parts, so one bag's parts) or on upgrading a placed turret: prices, unlock levels and upgrades are on [Turret Bench](defenses.md#turret-bench). Turret kits you already have still work.

Before 0.19.0 that part of the bag gave one turret kit, picked by tier: the Crossbow turret at Tiers 1–2; the Cannon or Gun turret at Tiers 3–4; the Cannon, Gun turret or Fire Turret at Tiers 5–7; the Gun turret or Fire Turret at Tiers 8–10. Those tiers are why the bench opens the Cannon and Gun turret at level 11 (Tier 3) and the Fire Turret at level 21 (Tier 5). **The Potato cannon kit is gone** (since 0.17.4); potato cannons you already placed keep working, but they need potatoes you still have (see [Turrets](defenses.md#turrets)).

The Cactus, Bamboo spikes, Poison spikes and Harming spikes kits are gone: bamboo spikes (plain, poison and harming), cactus and big dripleaf are trap supplies now. The Dispenser trap, Disposable turret, TNT trap, Slowing floor, Bombs, Blue bombs, Lava trap, Turret pair and Cannon battery kits went in 0.11.0.

Turrets and the generator are explained in [Turrets](defenses.md#turrets), spikes and traps in [Defenses](defenses.md#bamboo-spikes).

## Building items

**Fill Balls** are throwable snowballs filled with **dirt**. Throw one into a crater, miner hole or tunnel and it fills the hole **from the bottom up**, at most **32** blocks, and stops at the surface. On flat ground it places 16 blocks in one layer. It fills open spots (air, plants, snow, water or lava), never replaces your blocks, never uses blocks from your inventory, and never touches the crystal zone or the red spawn ring. A ball that finds nothing to fill drops back as an item.

- **Daytime only:** at night the throw is refused and you keep the ball (one that lands after dark drops back).
- From Tier 2, **every Wave Bag has 4 and every Boss Bag 8**, always that many (half as many since 0.17.8; they were 8 and 16). Goon and Elite Bags don't give them.
- Bags only give dirt balls. Balls of other materials (oak, cobblestone, bricks, deepslate, concrete, obsidian) no longer drop, but ones you already have still work. Concrete balls place white concrete, old stone brick balls place bricks, and old deepslate brick balls place deepslate.

**Blueprints** place a whole prebuilt in one click, with every block included. Since 0.15.1 they're **blue sheets** (the look of Immersive Engineering's Engineer's Blueprint; old paper ones turn into them in your inventory within a few seconds, and still stack to 64), and the tooltip shows the material's [letter tier](defenses.md#siege-hardness) ("Obsidian: S-tier material, stronger than deepslate"). Hold one to see a particle outline of the build where you're looking (white = placed, orange = a weaker block it replaces, red = blocked); right-click a block to build it **in front of you, facing the way you're looking**. It works any time, day or night, even on top of mobs. It fills air, plants, snow and fluids, and skips any blocks that fall in the red spawn ring. Used on short grass or a snow layer, the build takes the plant's or snow's place and stands on the ground (since 0.20.6; before, it stood one block up), and the outline shows the same spot.

**A Blueprint builds over weaker wall blocks** (since 0.13.1): a block in its way that is a weaker [siege material](defenses.md#siege-hardness) than the Blueprint's (dirt < oak < cobblestone < bricks < concrete < deepslate < obsidian, their stairs, slabs, walls, doors and ladders included) is replaced, and **the old block vanishes** (it doesn't drop). So a concrete Wall goes straight over dirt, oak, cobblestone or bricks, and you can upgrade a wall in place without digging the old one out. A block of the same or a stronger material, natural stone, any other solid block (grass blocks too), chests, turrets and other blocks that hold things, bedrock and the crystal zone still block it. The action bar says how many weaker blocks were replaced. **A Blueprint builds whatever fits** (since 0.15.1; before, it needed at least half its blocks to fit): every free spot is built, blocked spots are skipped, and the Blueprint is used up, so a build in a cramped spot can come out with gaps ("Built: Obsidian (S-tier) Wall (12/15 blocks)"; the preview shows the blocked spots in red). Only when nothing at all fits is it refused, and you keep it.

| Design | Size | Share of blueprints |
|---|---|---|
| Wall | 5 wide × 3 high × 1 deep | 35% |
| Floor | a 5×5 sheet, 1 thick: lay it on the ground, or on top of walls as a roof (it was called Floor/Roof before 0.12.2; old ones rename themselves) | 25% |
| Pillbox | 5×5 × 3 high, window slits, an iron door facing you with a stone button inside and out (mobs can't open it; since 0.20.6 a button is left out if the wall block it hangs on couldn't be placed) | 18% |
| Tower | 3×3, 7 high, ladder inside, 5×5 platform on top | 13% |
| Big Wall | 7 long × 5 high × 3 thick | 9% |

The **Outpost, Bastion and Keep** are gone: those blueprints, and old **Thick Wall** ones, now build a **Big Wall**. The **Gate Wall** is gone (since 0.12.4): an old Gate Wall Blueprint turns into a Wall Blueprint of the same material, and gate walls you already built stay as they are.

**Materials follow the tier.** Every design comes in every material, built from that material's main block (concrete Blueprints build **white concrete**, old ones included). **Bricks** (the red ones) replaced stone bricks in 0.12.2: stone brick Blueprints you already have build bricks now and rename themselves to "Bricks …" (a name you gave one with an anvil stays). **Deepslate** replaced deepslate bricks in 0.12.5, just as strong: Deepslate Bricks Blueprints you have turn into Deepslate ones of the same design and count within a few seconds (a name you gave one stays), and build deepslate. A material gets rarer as it nears its last level; obsidian starts rare at Tier 5. The same odds apply to every bag kind (share of blueprints, %):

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

Every Blueprint's name stays the same in game; the loot sheet adds the letter ("Blueprint: Obsidian Wall (S-tier)").

**How often** (since 0.17.8, when Blueprints took the place of most loose blocks): a **Goon Bag** holds one 40% of the time, a **Wave Bag 2 copies of the same Blueprint** 85% of the time, an **Elite Bag** one 25% of the time, and **every Boss Bag 2–3 copies of the same Blueprint** (same design and material, in one stack). Before 0.17.8 it was one Blueprint 5% (Goon), 15% (Wave), 25% (Elite) or 35% (Boss) of the time. A Blueprint places 15 (Wall), 25 (Floor), 52 (Pillbox), 94 (Tower) or 105 (Big Wall) blocks of its material, so counting those, a bag gives about 12% fewer wall blocks than before from Tier 3 on and a little more at Tiers 1–2 (our estimate); they just come as ready-made shapes instead of loose blocks.

## Gate pearls

A **Gate Pearl** is a low-risk way to **test your defenses**, by day or (since 0.14.0) during a Chud Night or campaign wave. **Right-click a block with it** and it sends **3 waves** of mobs at the **crystal**, coming out **on that block** (on top of it, or beside it if you clicked the side of a wall), so you choose where they attack from. The next wave comes 10 seconds later, or straight away if you've killed the last one. There's **no timer, no bar on screen and no reward bag** for finishing. Chat says where the gate opened.

- **Where it works:** in the Overworld, outside the crystal's zone, on a spot where mobs can stand (solid ground with 2 blocks of air above it). Clicked on the side of a wall up to 3 blocks above the floor, the waves come out on the floor below. Used at the air, in another dimension or where mobs have no room to stand, it does nothing and you keep the pearl.
- **If the spot is built over or dug out** while the gate runs, every mob still to come (the rest of the current wave too) comes from the red spawn ring instead; chat says so.
- **Gate mobs that wander into unloaded chunks still count**, so the next wave waits for them (up to a minute).

| Pearl | Mobs | Difficulty |
|---|---|---|
| **Small** (green name) | 3 waves × 4 (12) | the pearl's tier, N-00 |
| **Big** (aqua, bold) | 3 waves × 8 (24) | a bit harder, N-05 |

- Mobs are picked from the mobs of the pearl's tier, but never lurkers or bosses. Gates didn't change with 0.15.0's new Chud Nights.
- **At most 25 gate mobs are alive at once.** Since 0.12.0 a wave bigger than that isn't cut short: the rest arrive as slots free up.
- **Not on Peaceful:** Peaceful removes every siege mob, so a pearl says so instead of opening.
- Gate kills still drop bags as usual: a Goon Bag 2.5% per kill and an Elite Bag 20% per elite, at the pearl's tier. They don't add to the night's pot. Since 0.22.0 they pay [Team Emeralds](#what-kills-pay) too, always as for a team of four, because a gate sends as many mobs whatever your team size. Nothing else about a gate pays, and since 0.22.2 the pearl says so: "Only the kills pay Team Emeralds." (before, it still said "No reward"). Pearls you carry get the new text within a few seconds, one in a chest when somebody takes it out.
- Gate mobs **don't burn in daylight**, like every siege mob (your fire, lava, fire blocks and campfires still work on them).
- Summons (maggots a mob leaves behind, siamese halves, phantom creeper copies, Elite Goon copies) don't count toward a gate's mobs.
- Chat says who used which pearl. Only one gate runs at a time.
- **A server restart doesn't end a gate** (since 0.21.5): it goes on with the same mobs, the waves it had left, at the same tier and on the same block. Everything waits until someone is online; then chat says "The gate goes on after the restart. 2 more waves are coming for the crystal." and the next wave comes 10 seconds later. Before, the gate and its mobs were gone, and so was your pearl.
- **A new game closes a running gate** (`/start game again`, since 0.20.6): its mobs go, no more waves come, and chat says "The gate closed (the crystal was replaced)".
- **Refused** (red message) without a placed crystal, while another gate is running, or while the game is paused.
- **During a Chud Night or campaign wave** (since 0.14.0) its mobs aren't the night's or the wave's: dawn and a won wave leave them fighting. They're cleared only if the crystal breaks (a failed night or wave clears every mob); then the gate closes and its waves that haven't come out yet never do.
- **How risky:** a few simple Walls keep crystal damage near zero; with no defense at all it's usually small, but an unlucky pearl can hurt the crystal badly, so build something first.
- Old pearls rename themselves: Minor becomes Small, Major and Grand become Big.

**How often:** a bag holds a pearl 3% (Goon), 8% (Wave), 15% (Elite) or 20% (Boss) of the time. **A Big pearl is 30% of pearls** in every bag from Tier 4, and in Elite and Boss Bags from Tier 2. Lower down it's rarer: a Goon Bag pearl is Big 10% of the time at Tier 2 and 20% at Tier 3, a Wave Bag pearl 20% at Tier 2.

## Gear in bags

Since 0.13.0 a bag's gear comes in three kinds of piece, each with **the same rarity odds at every tier**:

| Piece | Common | Uncommon | Rare | Epic | Legendary | Mythic | In |
|---|---|---|---|---|---|---|---|
| **Standard** | 50% | 30% | 15% | 4% | 0.9% | 0.1% | Goon 10%, Wave 50%, Elite always |
| **Premium** | | | 30% | 40% | 25% | 5% | Elite 50%, Boss always |
| **Legendary** | | | | | 80% | 20% | Boss always |

So most of your Rare and better gear comes from Elite and Boss Bags: every won campaign wave gives each player a Boss Bag with a Legendary or Mythic piece and a premium one.

**Tridents from Tier 5** (since 0.15.1): from Tier 5 any gear piece, in every bag kind and at any rarity, is a trident 1 time in 10, picked evenly with the nine other kinds of piece (sword, axe, bow, crossbow, shield and the four armour pieces). Before Tier 5 there are no tridents.

**Gear strength follows the tier:** base material (chainmail at Tier 1, iron 2–3, diamond 4–6, netherite 7–10; Common one step lower, Mythic one higher) and affix roll strength (Tier 1 rolls low, Tier 10 near the top; Legendary rolls a bit higher and Mythic much higher). A Tier 1 Mythic carries you through the early levels and is outclassed later; a Tier 9 Mythic still holds up in wave 10. How many affixes and sockets each rarity gets is on [Weapons](weapons.md#apotheosis-main-late-game-power). Legendary and Mythic pulls are announced to everyone.

`/bag odds <kind> [tier]` shows these numbers in game.

## Team Emeralds and Traders

**Team Emeralds** are one balance for the whole team, shown on the sidebar. You earn them by:

- **Killing siege mobs** (since 0.22.0): every kill pays, see [What kills pay](#what-kills-pay). In our simulations that's about three quarters of what a team earns.
- **Surviving a Chud Night:** 108 at Tier 1 up to 396 at Tier 10, doubled on a [moon](chud-nights.md#moons) (the table is on [Dawn](chud-nights.md#dawn)).
- **Winning a campaign wave:** 480 + 480 × wave, so 960 for wave 1 and 5,280 for wave 10.
- **[Emerald Farms](defenses.md#emerald-farm)** (since 0.21.0): 80 each for a Chud Night they stand through.
- **Emerald items:** any emerald that lands in your inventory is taken out and pays 40, an emerald block 360.

Spend them at Traders, Crystal Keepers and the [Turret Bench](defenses.md#turret-bench), and since 0.20.0 on [team upgrades](crystal.md#team-upgrades) in the crystal's menu. No mob takes any away (since 0.20.3, when the Merchants went).

**Since 0.22.0 everything costs 40 times as much**, because every kill pays. In our simulations a team that wins everything can buy about as much as before or a little more: 1 to 1.2 times as much, depending on the wave and the team size (a team of 3 only since 0.22.1; in 0.22.0 it was as low as 0.8 early on). Your balance was multiplied by 40 once when the update came, so it buys what it did before (chat says so when you log in), and upgrades you had bought stayed. Changelog entries before 0.22.0 give the old prices and pay.

### What kills pay

Team Emeralds for one kill, by the team size your night or wave was planned for (see [Team size](chud-nights.md#team-size)). A smaller team meets fewer mobs, so each one pays more:

| Mob | 1 player | 2 | 3 | 4 or more |
|---|---|---|---|---|
| Zombies, husks, skeletons, spiders, cave spiders, koboletons, phantoms, Diggers, Lumberjacks, drowned, lionfish, deeplings | 4 | 2 | 1 or 2 | 1 |
| Strays, siamese, creepers, phantom creepers, demomen, ghasts, tunnelers, inquisitors, plunderers, engineers, vindicators, witches, Door Knights, defusers, medics, riggers, ropers, wolves, dread hounds, endermen, alchemists, vexes, snipers, blazes, guardians, deepling anglers | 8 | 4 | 3 | 2 |
| Wither skeletons, provokers, bulwarks, illusioners, Scarlet Persecutors, railgunners, Jammers, firecallers, shulkers, deepling priests, deepling brutes, deepling warlocks | 12 | 6 | 4 or 5 | 3 |
| Wall Wreckers, elder guardians, coral golems, coralssus | 20 | 10 | 7 or 8 | 5 |

- **In a team of 3 the halves add up** (since 0.22.1). A kill is worth one and a half times what it pays a team of 4, so a zombie is worth 1.5. The half is saved for your team's next kill: zombies pay 1, 2, 1, 2 and so on. Before, every kill was rounded down and a zombie always paid 1. The whole team shares one saved half, whatever mob it came from. It's gone when a night or wave begins or ends, or when the server restarts.
- **An Elite pays 4 times as much.** In a team of 3 that's 6, 12, 18 or 30, with nothing to round.
- **A boss pays 100 × the wave number,** for every team size.
- **On the [gold moon](chud-nights.md#gold-moon) every kill pays 4 times as much.** In a team of 3 that's 6, 12, 18 or 30 too (since 0.22.1; before, 4, 12, 16 or 28), and 4 times that for an Elite.
- **Every death counts,** whether by you, a turret, a trap, lava, a fall or another mob. You keep the pay if you lose the night or wave.
- **Gates** always pay as for a team of four.
- **What pays nothing:** mobs that vanish at dawn or when a night or wave ends, a creeper that blew itself up, and [summons](mobs.md#intelligence) (an Elite Goon's copies, maggots, siamese halves). A phantom creeper's two creepers share its pay. **A siamese pays in full the moment it splits** (since 0.22.2; before, one worn down with normal hits paid only through its halves). On a [blood moon](chud-nights.md#blood-moon) a chud that gets back up pays once, when it dies for good.
- **What you see:** "+4 Team Emeralds" above your hotbar when you kill something, adding up while your kills keep coming. Kills by turrets and traps don't show there, but the balance on the sidebar goes up at once for every kill. At the end of a night or wave, won or lost, chat gives one total: "Kills paid 1,234 Team Emeralds (312 kills)".
- **A server restart in the middle of a Chud Night** loses neither the pay nor the total.

### Traders

- **Trader Eggs** have a tier (since 0.12.4): the tier of the bag they came from, in the egg's name ("Tier 3 Trader Egg"). An older egg without a tier takes the current bag tier when you place it. Right-click a block to place a trader (since 0.20.6 the egg does nothing on open water or on a villager: you keep it and read "Use the egg on a block."; since 0.21.6 a dispenser only clicks and keeps the egg, where it used to hatch an ordinary villager), named for its tier ("T3 trader: Rook", above its head and as its menu title), with **4 to 8 trades from its tier**. Its trades never change. Trades cost Team Emeralds; every purchase is announced ("X exchanged 200 Team Emeralds for 9× Iron Ingot"). Your balance is on the emerald button at the bottom of the trader menu (point at it). Stock refills every morning after a Chud Night (survived or failed) and after every campaign wave, won or lost (since 0.20.6; before, a lost wave left them sold out).
- **Nobody near when the stock refills?** Since 0.21.6 a Trader or Crystal Keeper that was too far from everyone catches up as soon as someone comes back to it. It fills up once, however many refills it missed, and during a campaign wave it waits until the wave ends. Before, it stayed sold out until the next refill with someone near.
- **Buying:** a click or a shift-click on an offer buys it once, a double-click twice. Since 0.20.6 number keys, the drop key (Q) and the middle mouse button buy nothing, and a double-click no longer buys three. The same goes for a Crystal Keeper's shop, and since 0.21.3 for [Team upgrades](crystal.md#team-upgrades) and the [Turret Bench](defenses.md#turret-bench).
- **Beds:** every Trader and Keeper Egg comes with a **bed** of a random colour. A trader claims the **nearest free bed within 8 blocks** and stays within **4 blocks** of it. It sometimes tries to slip away, but never strays far from its bed. It **sleeps during Chud Nights and campaign waves**, and wakes for 10 s if a mob hits it. Breaking its bed frees it. **A trader without a bed** (since 0.12.5) wanders like a normal villager: nothing walks it back, it opens wooden doors and it can walk into danger. Give it a bed to keep it close.
- Traders get a **random name** and wander like villagers near their bed. They can't be picked up. **They can be killed:** by mobs (siege mobs turn on them when close, like they do on players, Hunters go after them within 32 blocks, and **Vexes hunt them through walls**) and, since 0.12.4, by players, traps (cactus, spikes) and explosions, yours included. Falling, suffocating, crowding, drowning and freezing can't hurt them. Turrets never aim at them, but a turret shot can hit one that stands in the way, and an IE turret with **Neutrals** turned on shoots them.
- **Keeper Eggs** place a **Crystal Keeper**, who sells crystal max HP at its own tier and full heals; every keeper has its own prices (see [Crystal](crystal.md#crystal-keeper)). Since 0.20.0 the crystal's self-defense blast is a [team upgrade](crystal.md#team-upgrades) instead.

**What a trader sells** (since 0.12.4; the goods follow the 0.13.0 loot):

- **Trade 1** is always a building block (from the blocks part of the bags) and **trade 2** always ammo, both of the trader's tier.
- **The other 2 to 6** are different goods that loot bags of that tier can give: metals, traps, mob drops, enchanting (including the new shelves), **workstations** (the enchanting table of the Raven too), **sigils**, Blueprints, golden and enchanted golden apples, Gate Pearls, travel items and weapon kits. Each is picked about as often as bags of that tier gave it before 0.17.8, so metals and traps are common and weapons rare.
- **A Turret Bench** (since 0.19.0) in the last slot of every trader's shop: 400 Team Emeralds, never sold out (see [Turret Bench](defenses.md#turret-bench)).
- **A Repair Trowel** (since 0.19.4) in the slot before it: 160 Team Emeralds, never sold out (see [Repair Trowel](defenses.md#repair-trowel)). Crystal Keepers don't sell it.
- **An Emerald Farm** (since 0.21.0) in the slot before that: 320 Team Emeralds, never sold out. It earns your team 80 Team Emeralds every Chud Night, and mobs attack it (see [Emerald Farm](defenses.md#emerald-farm)). Traders you placed before sell it too; Crystal Keepers don't.
- **Never sold:** turret kits and Turret Parts (since 0.19.0; a turret kit offer a trader had before is gone from its shop, and nobody is charged for it), gear and accessories, Trader and Keeper Eggs, gems, rarity materials, books, plain food, experience, Fill Balls and loot bags. **Since 0.19.7 also no Gem Case, Gem Cutting Table, Sigil of Socketing or Sigil of Withdrawal** for traders placed from then on (a trader's trades never change, so one placed before keeps any such offer it has).
- **Traders didn't change in 0.17.8:** the same goods, amounts, prices and stock as before bags got fewer, bigger stacks.
- **One purchase** is what one roll in a Goon Bag gives (the middle of its range). Since 0.16.9 that means smaller arrow and iron offers at the same prices: at Tier 1, 9 iron ingots (was 12); 11 iron ingots at Tier 5 (was 15) and 13 at Tier 10 (was 19). Weapon kits come complete (the revolver with its ammo), and barrels come with their fluid.
- **Arrows and TNT since 0.20.1:** traders sell no crossbow bolts. A Tier 1 trader's ammo trade is always arrows, **7 for 160** Team Emeralds; at Tier 2 it's usually arrows, **7 for 120**, and sometimes TNT, **2 for 400**, all before the trader's ±20%. A trader placed before keeps its trades; if one was bolts, it now sells as many arrows at the same price.
- **Price** depends on the kind of good, how rare it is (rarer costs more, up to 4×), the tier (+15% per tier above 1) and the trader (±20% each). A trader you placed before 0.22.0 keeps its trades, at 40 times the price.
- **Stock:** 6 of a building block, 4 of ammo; anything else 4 if it costs up to 320, 3 up to 800, 2 up to 2,000 and 1 above that (before the trader's ±20%).
- **Traders placed before 0.12.4** got a new set of trades under these rules the first time they loaded, keeping the tier of their old trades.

| Example prices (Team Emeralds, before a trader's ±20%) | |
|---|---|
| Every trader (fixed) | the Turret Bench 400, the Emerald Farm 320, the Repair Trowel 160 |
| Tier 1 | 48 cobblestone 120, 7 arrows 160 |
| Tier 5 | a reforging table 640, a revolver 4,480 |
| Tier 10 | 56 deepslate 200, the enchanting table of the Raven 920, a railgun 7,360, an enchanted golden apple 7,520 |

Deepslate Blueprints are priced for deepslate's strength.
