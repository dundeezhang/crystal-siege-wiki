## Classes

| Class | Goes for | Role | Elite ability |
|---|---|---|---|
| **Goon** | Crystal; some go for [Emerald Farms](#mobs-going-for-emerald-farms) | Standard grunt; melee goons hit walls that hold them up (see [Mobs hitting walls](#mobs-hitting-walls)) | Summons up to 8 normal copies of itself around it, 5 s after it appears and then every 10 s. The copies have no armour and no weapon, and give no drops and no experience; an Elite Skeleton's or Stray's copies hold a plain bow and shoot. A copy never appears on the far side of your wall |
| **Miner** | Crystal | Holds a pickaxe and digs through **built** walls toward the crystal, about 1.5 s per point of **siege hardness** (cobblestone ≈ 4.5 s, bricks ≈ 7 s, white concrete ≈ 10.5 s, deepslate ≈ 16.5 s; see [Defenses](defenses.md#siege-hardness)), up to 20% longer with the team upgrade [Rebar](crystal.md#wall-upgrades); never obsidian. It goes round or over natural ground (see [What mobs can break](#what-mobs-can-break)). **Tunnelers** go under walls instead | Digs twice as fast and **can dig obsidian** (diamond pickaxe) |
| **Bomber** | Crystal | Explosions that break built blocks, never the natural ground: creepers blow up on the wall that blocks them; ghasts and demomen fire at the crystal even when a wall is in the way. Creeper blast 3, phantom creeper 5, demoman 2.6; damage to players grows with blast power | Bigger blasts (creeper 5, phantom creeper 7, demoman 3.5) that **break obsidian** within 2 blocks (the elite phantom creeper within 3, and every tiered block in its blast) |
| **Builder** | Crystal | Bridges gaps and pillars up walls (32 blocks each: oak planks for the Lumberjack, cobblestone for plunderers and engineers), covers lava, fire, lit campfires and drops of 3+ blocks on its path, and each type has one extra trick (below) | Starts building almost as soon as it's stuck (normal builders wait 0.5 s), up to 64 blocks, and digs through any built non-obsidian block |
| **Brute** | Crystal | Stronger, faster, tougher goons: the stat check | No knockback or slowness, fire immune, full speed in water, and **breaks doors, gates and any built block weaker than bricks** in its path, walking straight through them. Bricks, stone bricks and anything harder by [siege hardness](defenses.md#siege-hardness) stop it |
| **Support** | Crystal | Buffs, heals, taunts, trap clearing (by mob, below) | Strong thorns: hitting it in melee hurts you for 2 + 40% of your hit |
| **Hunter** | Players and Traders within 32 blocks, else the crystal (Vexes: see below) | Fast or flying attackers that pick off players | Hunts the nearest player at any distance, 60% faster, hits slow (II) and weaken you |
| **Lurker** | Never the crystal | Backline. Snipers, railgunners and Jammers **stay in the spawn ring**; Blazes, Shulkers and Deepling Warlocks **come in** to about 24 blocks from the crystal and shoot from there | Cloaked: invisible 3 s, visible 2 s, and **dashes 4–6 blocks** sideways every 1–2 s while invisible (straggler glow still shows them) |
| **Boss** | Crystal, and whoever hurts it | One per campaign wave, with its own health bar under the crystal's (see [Bosses](#bosses)) | never Elite |

Every siege mob shows only its class as its name when you look at it: "Goon", "Miner" (Wall Wreckers too), "Lurker" (Jammers too), and "Elite Miner" in gold for an Elite. Bosses show their own name, in red. Chat calls the miner mob the **Digger** and the builder mob the **Lumberjack**.

**Elites** have **4× health and 2× damage** and only their class's elite ability from the table above. They're 25% bigger, but on the ground never taller than 2.9 blocks, so an elite wither skeleton still fits 3-high gaps. Two are bigger still: the **elite enderman** (3.9 blocks tall) and the **elite phantom** (twice the size of a normal one). The Elite chance is 1% per [mob level](chud-nights.md#levels-and-the-night-tables) (×4 on a blood moon), with guaranteed Elites from mob level 2, level 20 (see [Chud Nights](chud-nights.md#other-rules)).

**Fixed stats:** every mob has its own fixed health and damage. They don't change with the level or the Chud Night; later nights send **more** and tougher kinds of mobs instead (see [Chud Nights](chud-nights.md)). Only bosses grow with your team (see [Bosses](#bosses)).

**One look per role:** each role has a single model, so you can tell what a mob does from how it looks. Only Elites and baby zombies (the only babies) differ in size.

**Daylight and shade don't stop them:** no siege mob burns in the sun, and none waits under a roof for the night. Your fire, lava and campfires still work on them.

## How to tell them apart

What a special mob wears or carries shows what it does, so you can pick your target from far away. These are looks only: they give no armour and never drop. Without the server's resource pack you see a plain Minecraft item instead.

| Mob | With the resource pack | Without |
|---|---|---|
| Digger | a candle on its head (three for an Elite) | candle |
| Tunneler | a lantern on its head | candle |
| Sniper, railgunner | a hood of reeds | feather |
| Roper | a coil of rope and a grapnel | lead |
| Rigger | a ladder | ladder |
| Vindicator, wither skeleton | a bucket on its head | bucket |
| Plunderer, engineer | planks and a saw | stick |
| Provoker | the warband's banner | red banner |
| Jammer | an aerial in its hand | lightning rod |
| Medic | a jar on a crook | lantern |
| Wall Wrecker | a battering ram on its back | bone |
| **Any other Elite** | a longhorn skull with one broken horn, for goons with a bell; creepers a powder keg | bone |

- Zombies, husks, skeletons, strays, creepers and spiders wear the same red rags and bone paint: that's the ordinary crowd (resource pack only).
- Flyers, water mobs and summons wear nothing. A mob in a real helmet shows the helmet instead, and Elite Lurkers take their hood off while they're invisible.

## Intelligence

Every siege mob is **dumb**, **normal** or **smart**, rolled when it spawns. The higher the night's [mob level](chud-nights.md#levels-and-the-night-tables), the more smart mobs (campaign wave n uses mob level n). **Elites are always smart**; bosses are always normal.

- **Dumb:** walks straight at the crystal and deals with the first thing in its way. A dumb creeper blows up on the first wall it reaches; dumb miners and wreckers dig straight ahead through built blocks with no plan; spiders still climb.
- **Normal:** works as described on this page.
- **Smart:** works out the cheapest way in. A smart creeper walks around your base to a gap, or to the weakest spot nearest the crystal (dirt and wood before stone), and blows up there. It won't waste itself on obsidian; an elite creeper can break obsidian, so it goes for that too. A smart rigger looks for a stretch of wall its ladder can get over, with no overhang, before it hangs one.

| Mob level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Dumb | 50% | 45% | 40% | 35% | 30% | 25% | 20% | 15% | 10% | 5% |
| Normal | 40% | 40% | 40% | 40% | 40% | 40% | 40% | 40% | 40% | 40% |
| Smart | 10% | 15% | 20% | 25% | 30% | 35% | 40% | 45% | 50% | 55% |

**Boxed-in creepers explode:** any creeper that isn't after a player and stays within 2 blocks of one spot for 3 seconds with a solid block beside it blows up there. So a creeper penned in by your walls, or crowded at a gap, goes off at the wall instead of waiting.

**Wooden doors don't stop melee mobs:** any melee siege mob small enough for a 1×2 doorway breaks a wooden door the moment it walks into it, and mobs walk at wooden doors as if they were open. **Iron doors hold** until a crowd hits one down like any other block (see [Mobs hitting walls](#mobs-hitting-walls)). Mobs too big for the doorway (spiders, wither skeletons, Wall Wreckers, most Elites), ranged mobs, flyers and lurkers don't break doors; Elite Brutes break doors anyway.

**Planned digging:** normal and smart miners and Wall Wreckers pick the cheapest route to the crystal (by siege hardness) when they spawn and dig straight through without hesitating. They only change plan if a player or trader distracts them, a block on their route changes (for example you swap in obsidian), your team buys a level of [Rebar](crystal.md#wall-upgrades), or they're completely blocked. Tunnelers go under walls instead (see [Tunnelers](#tunnelers)).

**Digging mobs stop as soon as a way is open:** after each block a miner checks whether it can now walk or step up into the next spot, and if so it leaves the rest of the wall standing. They dig holes as tall as they are, so the 2.5-block-tall **inquisitor** mines the third block of a 1×2 hole and walks through.

**Miners climb covered steps:** where a built block covers a 1-high step they can't dig (the bedrock pyramid under the crystal, or natural ground), a Digger or inquisitor mines the block over its own head and the one over the step, and climbs on. **Wall Wreckers don't do this and can get stuck on covered steps**; tunnelers pillar straight up at the pyramid instead.

### What mobs can break

**Siege mobs only break what was built**, by players or by mobs. The world's own blocks are off limits to them, like bedrock.

- **Natural (mobs can't break it):** a block of a kind the world makes, where the world put it, that nobody has placed: stone, granite, diorite, andesite, tuff, deepslate, the nether's ground, dirt and grass (podzol, mycelium, mud, moss), sand, gravel, clay, ores, logs and leaves, flowers, saplings and grass, snow and ice, terracotta, sandstone, dripstone, amethyst, magma, pumpkins, melons, cactus, sugar cane, bamboo, kelp, mushrooms, berry bushes, coral and a few more.
- **Built (mobs break it):** every block a player places (by hand or with a Create deployer), Blueprint and Fill Ball blocks, and every block a mob places (planks, cobblestone pillars and bridges, tunneler dirt, ladders, staircases, engineer sand, ropes). Sand and gravel you placed still count after they fall, and so do stone, cobblestone and obsidian made from lava and water. **Crafted blocks are always built**, whoever placed them: planks, cobblestone, bricks, concrete, glass, wool, obsidian, deepslate bricks and their stairs, slabs and walls, turrets and machines.
- **Bombers** (creepers, phantom creepers, demomen, ghasts, elite and boss blasts, and TNT a creeper set off) only remove built blocks: **no craters** in the ground. Your own TNT, cannons and high-explosive rounds break anything.
- **Diggers, inquisitors and Wall Wreckers** plan their way round natural ground, or climb it, instead of digging through. Elite Brutes and Elite Builders don't break it either.
- **Tunnelers are the exception:** they dig their shaft, tunnel and climb through natural ground (see [Tunnelers](#tunnelers)).
- Old walls of dirt, stone and other natural kinds can count as natural: see [Natural and built blocks](defenses.md#natural-and-built-blocks).

### Mobs hitting walls

**Every melee mob can break your walls by hitting them:** a crowd held up at a wall hits it down. Each built block has **health** by its material (dirt 15, oak 60, cobblestone 90, bricks and stone bricks 135, white concrete 210, deepslate 330, obsidian 1,500; full list on [Block health](defenses.md#block-health)), up to 40% more with the team upgrade [Masonry](crystal.md#wall-upgrades).

- **Who:** melee siege mobs on foot, Elites too: zombies, husks, spiders, cave spiders, maggots, koboletons, siamese, vindicators, wither skeletons, Door Knights, bulwarks, defusers, riggers, wolves, dread hounds, endermen, alchemists, and the flood moon's drowned, lionfish, deeplings, anglers, deepling brutes and coral golems.
- **Never:** ranged mobs (skeletons, strays, engineers, witches, provokers, medics, ropers, illusioners and the like), flyers, bombers (they have their blasts), builders (they build over walls), lurkers, harmless mobs, and miners, tunnelers and Wall Wreckers, which have their own, faster digging. A mob riding another doesn't hit: its mount does.
- **Bosses on foot hit walls too:** every built block in their way at once, four times as hard as a mob with the same attack, obsidian included. The Harbinger, the Leviathan, Umvuthi and the Ancient Remnant don't: they have their own way in.
- **When:** after a wall has held it up for **1.5 seconds**, if a built block within reach stands between it and what it's after and it's more than 3 blocks from that. A mob held up by other mobs, with the way ahead open, hits nothing.
- **Which block:** it looks straight ahead and a little to either side and picks the **weakest spot**: the one with the least health left to clear for a hole it fits through (2 high, 3 for the biggest Elites). So a crowd gathers on a wall's weakest, most damaged spot. A spot with a block it can't break (natural ground, bedrock, obsidian for a non-Elite) is no way through.
- **How hard:** half the mob's attack damage, once a second. Elites hit twice as hard; weapons and Strength count. A plain zombie needs 60 hits, a minute, for one cobblestone block; four zombies open a 1×2 cobblestone hole in about 30 s, four husks or vindicators in about 15 s (42 s and 21 s with Masonry 5).
- **Healing:** a block no mob hits for 15 seconds (12 or 10 with the team upgrade [Quick set](crystal.md#wall-upgrades)) is whole again; dawn, the end of a campaign wave and a server restart heal everything. You can mend it sooner with a [Repair Trowel](defenses.md#repair-trowel).
- **You see and hear it:** the mob swings, the block cracks (for everyone within 32 blocks) and plays its hit sound, and looking at a damaged block within 6 blocks shows its health above your hotbar ("Cobblestone 61/90").
- **Drops:** a wall block hit to pieces drops nothing; a turret, spike, dispenser or other defense block drops with whatever was inside.

### Mobs going for Emerald Farms

**About 1 in 5 of the melee goons on foot goes for one of your team's [Emerald Farms](defenses.md#emerald-farm)** instead of the crystal, in Chud Nights only (never in a campaign wave).

- **Who:** goons that hit walls (zombies, husks, spiders, cave spiders, koboletons, siamese and the like), Elites too. Each mob either goes for farms or doesn't, all night. Archers, flyers, mobs carrying a rider and every other class never do.
- **At most 3 at one farm.** They pick the nearest farm with room, and if there's none they go for the crystal. **Green sparks over the head** show who's after a farm.
- **They hit it once a second,** for half their attack damage, like a wall, and the crystal loses as much with every hit (half of what a hit on the crystal does). When the farm breaks they go to the next farm with room, or to the crystal.
- **You can draw them off:** the aggro rules below work on them as on any mob, and a trader close by draws them too. After 45 seconds without a hit on a farm they give up and go for the crystal for good.

## How they fight

**Aggro rules** (melee / ranged mobs): a mob turns on you if you hit it from within **5 / 16** blocks, or walk within **2 / 6** blocks. It stays on you until **5 seconds** pass without either of you hitting the other, or you get **8 / 24** blocks away. A mob that has hit the crystal in the last 3 seconds is **locked on**: every one of those numbers is halved. Mobs treat **Traders** like players for the proximity rule. Wall Wreckers and Jammers ignore players entirely. Siege mobs never hurt each other.

**Bosses have their own rule:** hit one from any distance and it goes for the player who hurt it most in the last 10 seconds, for 8 seconds, then for the crystal for 12 seconds (counted from its first hit there), whoever is hitting it. The line above your hotbar tells you when it's after you. It turns back to the crystal about 18 blocks out, though a leap can carry some bosses further for a moment.

**Archers behind a wall shoot players:** a skeleton or stray that can't see the crystal shoots the nearest player it can see within 24 blocks. At most 1 of them shoots at each player up to level 5, 2 up to level 10, 3 up to level 20, 4 up to level 30 and 5 after that. As soon as it sees the crystal it shoots that again.

**Ranged mobs that hit another mob step aside:** they stop shooting, walk about 4 blocks to one side and pick a target again within 2 seconds. Snipers, railgunners, flyers, shulkers, bosses, riders and [engineers](#engineers) don't do this.

**Flyers fly in:** ghasts, phantoms, vexes, Scarlet Persecutors and the Harbinger fly straight toward their target, about 12 blocks above it, until they're within 24 blocks of it, then fight with their own moves. Real phantoms come from level 14.

**Creepers at a player** only start to swell within **2 blocks** of you and stop again once you're more than **3.5 blocks** away or out of sight. While one is after a player it doesn't blow up on walls, roofs or when boxed in. At the crystal, walls and anything else it swells as usual (3 / 7 blocks). **Flint and steel and fire charges don't light any creeper.**

**Lurkers:**

- **Snipers, railgunners and Jammers stay in the ring:** one that strays more than 2 blocks outside it drops its target and walks back, and one more than 8 blocks out is moved back. Once no more mobs will spawn, Jammers come in to 24 blocks.
- **Blazes, Shulkers and Deepling Warlocks come in** to 20 to 28 blocks from the crystal and shoot from there. A Shulker hops at most 8 blocks every 2 seconds and never over or through anything built, so it can't get into a closed base.
- Lurkers that deal damage first go for players within 16 blocks of a Jammer, which deals no damage itself.

**Jockeys:** some mobs arrive with a rider, an extra mob on top. The chance is the same as the elite chance (1% per mob level; ×4 on a blood moon; 20% in campaign wave 10).

- **In Chud Nights** the rider comes from tonight's mix: half the time from tonight's goons, half the time from its other mobs (always a goon on levels 1 and 2). **In campaign waves** it's any kind of mob already seen in this wave; wave 8 and flood moons have no jockeys.
- Neither is ever a boss or a lurker. The rider never flies, but a flyer can carry one. A tunneler carries no rider.
- Each rolls its own elite chance, and killing one leaves the other fighting as a normal mob. A creeper that blows up doesn't hurt its partner.

**Gear on mobs:** in Chud Nights and campaign waves, mobs whose model can show armour get **vanilla** armour and a sword or axe, from 5% of them in plain leather and stone on level 1 up to 60% in netherite on the last levels (see [Mob gear](chud-nights.md#mob-gear)). Miners always hold a pickaxe (iron; diamond on Elites), riggers a golden sword, and witches and provokers nothing. Melee mobs never carry bows, no mob throws bombs or wind charges, and only the alchemist throws potions.

**No boats or minecarts:** siege mobs can't get into them. A mob that gets nowhere for 60 seconds (stuck in a pit, say) doesn't stop new mobs from coming, but you still have to kill it to end the night or wave.

**Pay:** every siege mob you kill pays your team [Team Emeralds](loot-bags.md#what-kills-pay), 1 to 5 for a team of four and more per kill in a smaller team; Elites pay 4 times as much and bosses 100 × the wave number.

**Drops:** no gear and no mod loot, bosses included, and mobs can't pick items up.

- **Bags:** each kill except bosses and summons has a 1 in 120 chance of a Goon Bag, and each Elite a 20% chance of an Elite Bag, straight into the killer's inventory (on the ground if a turret or trap got it).
- **Experience:** **three times** a mob's normal experience, **five times** for bosses, and twice that again for mobs killed during a flood moon. A zombie gives 15, a skeleton 18, a Wall Wrecker 60; the Dead King 300, the Invoker 400 and the Harbinger about 1,500.
- **Blocks a blast breaks mostly vanish:** each one drops with a chance of 1 in the blast's power, so a creeper drops about a third and an elite creeper a fifth (see [Defenses](defenses.md#siege-hardness)). Destroyed defenses always drop.

**Summons** are mobs that siege mobs make: Elite Goon copies, maggots, the halves of a siamese, the two creepers a hit phantom creeper splits into. They go for the crystal like any siege mob, but have no armour, give no drops, no experience, no bags, no kill points and no Team Emeralds (except a phantom creeper's two creepers, which share its pay), and don't count toward a wave's enemies. They go with every clear, and **once every other mob of a campaign wave is dead**, the summons still standing vanish and the wave is won. Turrets shoot them like any siege mob.

**Maggots come only from dead zombies:** a zombie, husk or other zombie-type siege mob has a 15% chance to leave one when it dies.

**Blocks mobs place stay until you break them:** ladders, stairs, ropes, cover, planks and cobblestone.

**You can hear mobs digging:** every mob that digs plays the block's hit sound while it works, heard up to about 16 blocks away. An **Elite Miner breaking obsidian-class blocks** is much louder and lower, heard up to about 64 blocks away. A miner's cracks clear as soon as it stops; cracks from melee hits stay until the block heals or breaks.

## Every mob

Every mob below is in the game; `/cs mobs` lists them all with their spawn names. The flood moon's water mobs have their own table under [Flood moon mobs](#flood-moon-mobs).

- **Levels:** the first and last level it comes on in normal Chud Nights. From level 3 a new kind comes on most levels; from level 24 twelve early mobs slowly hand over to a tougher one (see [Late-game replacements](#late-game-replacements)).
- **HP / Dmg:** fixed at every level (except on two [moons](chud-nights.md#moons): half health and half damage on the swarm moon, +50% health on the gold moon); the Elite's numbers are in brackets. A shooter's damage is its melee hit; its arrows, bolts and spells do their own.
- **Armour:** "gear" means it can wear armour it visibly shows (see [Mob gear](chud-nights.md#mob-gear)); "none" means it wears none.
- **Speed:** to compare mobs with each other (a zombie's is 0.23; players use another scale). Elite Hunters are 60% faster.
- **Cost:** how much a mob is worth. It sets [what a kill pays](loot-bags.md#what-kills-pay): the four rows there are costs up to 2, up to 5, up to 9 and above.
- **Waves:** the campaign waves it comes in (see [Waves](waves.md)).

| Mob | Looks like | Class | Levels | HP | Dmg | Armour | Speed | Cost | Waves | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `zombie` | Zombie | Goon | 1–43 | 20 (80) | 3 (6) | gear | 0.23 | 1 | 1–5 | Grunt. 5% are babies (small and fast, the only babies, never Elite) |
| `husk` | Husk | Goon | 41–50 | 40 (160) | 6 (12) | gear | 0.23 | 2 | 7, 9, 10 | Replaces the zombie. Hunger on hit |
| `skeleton` | Skeleton | Goon (ranged) | 1–40 | 20 (80) | 2 (4) | gear | 0.25 | 1.5 | 1, 2, 4, 5, 6 | Archer, shoots the crystal, or you if a wall hides it ([above](#how-they-fight)) |
| `stray` | Stray | Goon (ranged) | 38–50 | 30 (120) | 3 (6) | gear | 0.25 | 2.5 | 7, 9, 10 | Replaces the skeleton. Slowing arrows |
| `spider` | Spider | Goon | 1–37 | 16 (64) | 2 (4) | none | 0.3 | 1 | 1, 2, 4 | Climbs walls |
| `cave_spider` | Cave spider | Goon | 27–50 | 28 (112) | 4 (8) | none | 0.3 | 2 | 6, 7, 9, 10 | Replaces the spider. Poison; fits 1-block gaps |
| `maggot` | Maggot | Goon | summon | 8 | 2 | none | 0.2 | 0.5 | none | Only a summon: a dead zombie-type mob leaves one 15% of the time. No drops, never Elite |
| `koboleton` | Koboleton | Goon | 16–50 | 24 (96) | 4 (8) | none | 0.4 | 1.5 | 4, 5, 6, 9, 10 | Runner: the fastest mob on foot |
| `siamese` | Siamese skeletons | Goon | 21–50 | 30 (120) | 4 (8) | none | 0.3 | 3 | 5, 6, 9, 10 | **Splits into two halves at 10 health or less** (10 HP each) that go for the crystal, and counts as your kill then; see [Splitting mobs](#splitting-mobs) |
| `phantom` | Phantom | Goon (flying) | 14–50 | 20 (80) | 4 (8) | none | flies | 2 | 4, 5, 7, 10 | Dives at the crystal in open-air bases. The Elite is twice normal size |
| `miner` (or `digger`) | Zombie villager | Miner | 3–37 | 20 (80) | 3 (6) | gear | 0.23 | 2 | 1–5 | **Digger.** Iron pickaxe; digs through walls toward the crystal and stops once it can walk or step up through the gap |
| `inquisitor` | Inquisitor | Miner | 31–50 | 50 (200) | 6 (12) | none | 0.33 | 5 | 6, 9, 10 | Replaces the Digger. Pickaxe and shield; faster on its feet, about 2.5 blocks tall |
| `tunneler` | Zombified piglin | Miner | 7–50 | 20 (80) | 5 (10) | gear | 0.23 | 3 | 2, 4, 5, 10 | Pickaxe. **An attack from below** (see [Tunnelers](#tunnelers)) |
| `wall_wrecker` | Ravager | Miner | 29–50 | 150 (600) | 12 (24) | none | 0.22 | 12 | 5, 6, 9, 10 | **Wall Wrecker.** Stuck at a wall, it rams a 3-wide, 3-high hole; harder blocks take longer (1.5 s on oak, 2 s cobblestone, 2.75 s bricks, 4 s white concrete, 6 s deepslate). You see the block crack and hear the ram. It ignores players, goes round natural ground and can get stuck on covered steps of the bedrock pyramid |
| `creeper` | Creeper | Bomber | 5–44 | 20 (80) | none | none | 0.25 | 3 | 1–4 | Blast 3 (elite 5). Goes for players by the aggro rules, but only swells within 2 blocks of you; flint and steel can't light it. Boxed in for 3 seconds, it explodes where it is |
| `phantom_creeper` | Phantom creeper | Bomber | 42–50 | 30 (120) | none | none | 0.25 | 4.5 | 7, 9, 10 | Replaces the creeper. Blast 5 (elite 7), and it **knocks out every turret for 10 seconds. Hitting it splits it into two creepers** (see [Splitting mobs](#splitting-mobs)) |
| `demoman` | Demoman | Bomber (ranged) | 23–50 | 24 (96) | 3 (6) | none | 0.22 | 4 | 5, 6, 10 | Throws bombs at players, lobs blind bombs over walls at the crystal and charges walls. Blast 2.6, elite 3.5 |
| `ghast` | Ghast | Bomber (flying, ranged) | 26–50 | 10 (40) | none | none | flies | 5 | 5, 7, 10 | Flying artillery: comes in to about 24 blocks from the crystal and fires at it even behind walls. Its fireballs blow holes (blast 2, elite 3); one that hits the crystal directly does 6 damage |
| `builder` (or `lumberjack`) | Zombie lumberjack | Builder | 4–33 | 20 (80) | 4 (8) | none | 0.2 | 2 | 1, 2, 4 | **Lumberjack.** Pillars up walls and bridges gaps with oak planks |
| `plunderer` | Plunderer | Builder | 24–50 | 30 (120) | 4 (8) | none | 0.35 | 4 | 5, 6, 9, 10 | Replaces the Lumberjack. **Stairs**: at a wall it steps back and builds a 45° oak plank staircase, 1 wide, to the top, which other mobs use; under an overhang it builds out past the edge. At most 3, at least 10 s apart; it uses one it built before if that still leads up |
| `engineer` | Engineer | Builder (ranged) | 32–50 | 30 (120) | 3 (6) | none | 0.25 | 5 | 6, 7, 10 | Revolver. Shoots from behind **sand cover** and walls itself into a **sand fort** to shoot the crystal. Pillars and bridges with cobblestone. See [Engineers](#engineers) |
| `vindicator` | Vindicator | Brute | 17–45 | 40 (160) | 6 (12) | none | 0.35 | 5 | 4, 6 | Axe brute |
| `wither_skeleton` | Wither skeleton | Brute | 43–50 | 60 (240) | 8 (16) | gear | 0.35 | 8 | 7, 9, 10 | Replaces the vindicator. Wither on hit |
| `witch` | Witch | Support (ranged) | 6–41 | 26 (104) | none | none | 0.25 | 4 | 1–5 | Throws and drinks no potions. **Aura**: every 8 s gives itself and mobs within 8 blocks Strength I and Speed I for 10 s |
| `provoker` | Provoker | Support (ranged) | 39–50 | 40 (160) | 4 (8) | none | 0.38 | 6 | 6, 9, 10 | Replaces the witch. The same aura, plus Resistance I and Fire Resistance |
| `door_knight` | Door Knight | Support | 12–48 | 40 (160) | 4 (8) | none | 0.21 | 4 | 3, 5 | **Taunt**: takes half the damage aimed at any non-Support mob within 6 blocks (witches, medics and other taunters aren't covered) |
| `bulwark` | Bulwark | Support | 46–50 | 60 (240) | 2.5 (5) | none | 0.25 | 8 | 9, 10 | Replaces the Door Knight. Taunt, plus a shield. **Flamethrower**: reaches 9 blocks and sets you on fire for 5 s; it does about 2 damage a second to the crystal |
| `defuser` | Zombie fisherman | Support | 11–50 | 20 (80) | 3 (6) | none | 0.2 | 3 | 3, 10 | Walks to the crystal and takes apart any **trap or input device you placed within 2 blocks** of it (one a second), then carries on. It also breaks any **redstone dust** it walks over |
| `medic` | Necromancer | Support (ranged) | 22–50 | 30 (120) | 2 (4) | none | 0.25 | 5 | 5, 9, 10 | Every 5 s heals mobs within 8 blocks for 4 + 5% of their max health |
| `rigger` | Piglin | Support | 8–39 | 20 (80) | 4 (8) | gear | 0.35 | 2.5 | 2, 4 | **Ladders**: hangs ladders on a wall that it and other mobs climb, at most 2 working ladder columns. A smart or elite rigger first looks for a wall with no overhang and room on top; a normal one hangs its ladder where it stands and looks further only when that fails. It tries at most 4, then fights. It always holds a golden sword |
| `roper` | Pillager | Support (ranged) | 37–50 | 24 (96) | 4 (8) | none | 0.35 | 4 | 6, 10 | Replaces the rigger. **Rope**: when a wall 4–20 blocks ahead stands between it and the crystal, fires a rope to the top (see [Ropes](#ropes)) and climbs it. Up to 2 ropes; after that it shoots ordinary bolts |
| `savager` (or `wolf`) | Wolf, always angry | Hunter | 10–38 | 15 (60) | 5 (10) | none | 0.3 | 3 | 1, 2 | **The early hunter.** Minecraft's wild wolf, always angry; it can't be tamed. Hunts players and Traders within 32 blocks |
| `dread_hound` | Dread hound | Hunter | 36–50 | 30 (120) | 7 (14) | none | 0.34 | 4.5 | 7, 9, 10 | **The late hunter**; replaces the wolf |
| `enderman` | Enderman | Hunter | 13–50 | 40 (160) | 7 (14) | none | 0.3 | 4 | 3, 4, 10 | Teleports to players; doesn't steal blocks |
| `alchemist` | Alchemist | Hunter (ranged) | 19–50 | 24 (96) | 2 (4) | none | 0.25 | 4 | 4, 6, 10 | Throws harmful splash potions within 10 blocks every 3 s |
| `illusioner` | Illusioner | Hunter (ranged) | 47–50 | 32 (128) | 4 (8) | none | 0.5 | 6 | 6, 10 | **Blinds the player it hunts for 5 s** while it can see you within 16 blocks, at most every 10 s per player however many Illusioners there are. Decoys |
| `vex` | Vex | Hunter (flying) | 33–50 | 8 (32) | 5 (10) | none | flies | 4 | 6, 7, 10 | **Trader killer**: flies through walls to the nearest Trader at any distance; goes for players when no Trader is left (or when a player hits it or gets close) |
| `persecutor` | Scarlet persecutor | Hunter (flying) | 28–50 | 30 (120) | 6 (12) | none | flies | 6 | 5, 7, 10 | Flying player hunter |
| `sniper` | Undead pillager | Lurker | 9–50 | 24 (96) | 4 (8) | none | stays on its pillar | 3 | 1, 2 | On an 8-high pillar in the ring, 128-block range. **You hear it draw 1 s before the shot, wherever it is, and see a red line to it.** Bolt: 7 damage (elite 14) |
| `railgunner` | Fusilier | Lurker | 48–50 | 30 (120) | 3 (6) | none | 0.35 | 8 | 6, 10 | Takes over from the sniper, with the same warning. Shot: 20 damage (elite 40), enough to one-shot an unarmoured player with 10 hearts; armour and the team upgrade [Vitality](crystal.md#player-upgrades) help |
| `blaze` | Blaze | Lurker (flying) | 34–50 | 20 (80) | 6 (12) | none | flies | 5 | 7, 10 | Flies in to 24 blocks from the crystal and fires at players within 32 |
| `jammer` | Electromancer | Lurker | 44–50 | 24 (96) | 0 | none | 0.3125 | 8 | 6, 7, 10 | Deals no damage. **Jams machines** (below) |
| `shulker` | Shulker | Lurker | 18–50 | 30 (120) | bullets | none (20 while closed) | hops | 6 | 3, 6, 10 | Levitating bullets. Hops in to 24 blocks from the crystal, never over anything built |

**Snipers and railgunners aim properly:** they allow for arrow drop, lead a moving target and correct their aim after each miss.

**Jammer:** while any Jammer is alive, Crossbow, Gun and Fire Turrets, tesla coils, pistons, dispensers and droppers **cut out at random**, anywhere in the world: off 1–4 s at a time, 25% of the time with one Jammer, 40% with two, 49% with three, never more than 62.5%. A machine that's cut out glows light blue. **While your turrets are jammed the sidebar shows the nearest Jammer** ("Turrets jammed: Jammer 54m NE"); it's gone within a second of the last Jammer's death.

### Engineers

The engineer fights from cover:

- **It walks until it has a clear shot within 12 blocks,** then stands and shoots: **bursts of 4 shots** 1–2 s apart, then a 9–13 s pause. While another siege mob is in its line of fire it holds fire.
- **Cover:** when a player within 24 blocks can see it, it raises a **3-wide, 2-high sand** wall toward them and **stays behind it**. Seen from another side, it builds another (at most one every 8 s) or walks out of sight. It moves on once no player has been within 24 blocks for 5 s, or after 30 s unseen with nothing in a clear shot.
- **Against a player it's fighting** it **peeks out**, fires **2 shots** and ducks back out of sight, again and again. With no sand left it stands and shoots.
- **Fort:** with a clear shot at the crystal and no player watching, it walls itself in with **10 sand**, 2 high on three sides, **open toward the crystal**, and shoots the crystal from inside.
- **Sand:** at most **24 per engineer (36 for an Elite)**. It's an ordinary block: explosions and pickaxes break it. Its pillars and bridges are cobblestone, 32 blocks (64 Elite).
- **Moats:** an engineer that can already shoot the crystal over a moat stands outside and shoots; it only bridges in when your walls block its shot.

Get round its cover, or break the sand: a blast at a fort brings all of it down.

### Splitting mobs

- **Phantom creeper:** **hitting it** replaces it with **two creepers** (20 HP each) that walk at the crystal and blow up like an ordinary creeper: blast 3, or 5 for the copies of an **Elite**. The copies never split again. So a phantom creeper you hit costs you one hit plus 40 HP of copies, and two smaller blasts instead of one big one.
- **Turret blackout:** when a phantom creeper's own blast goes off, **every turret on the map stops for 10 seconds**. The turrets glow orange, and everyone reads "A phantom creeper's blast knocked out every turret for 10 s!" above the hotbar. **The copies' blasts don't do it**, so hit it before it reaches your base.
- **Siamese:** once it has **10 health or less** it splits into its **two halves** (10 HP each, never Elite) that go for the crystal like any goon. **It counts as a kill the moment it splits:** [Team Emeralds](loot-bags.md#what-kills-pay), kill points and the chance of a bag, as for any mob; its halves pay nothing. One big hit that kills it outright leaves the halves too.

### Ropes

A roper's rope goes to the top of the wall in front of it:

- On a **flat wall**, from the top.
- Under an **overhang** up to 3 blocks above the wall's top, from the furthest-out block.
- On a **grooved wall** (two overhangs, one above the other), from the highest ledge it can hang straight down to the ground from.

Mobs within 12 blocks that are still outside walk to the rope and climb over. A mob on the rope climbs to the top unless it's knocked off or the rope above it is cut; one stuck under the top lets go after 20 s and looks for another way in. The rope stays until broken.

### Tunnelers

Each tunneler picks a spot between the spawn ring and the crystal, digs **4 blocks straight down** there and tunnels toward the crystal: 1 wide and 2 high (Elites 1×3), a covered tunnel, not an open trench. It digs up and **pillars to the surface** when it reaches the bedrock pyramid, comes within 5 blocks of the crystal or hits a block it can't dig; after 2 minutes underground it pillars up wherever it is. Once up, it walks and fights like any mob and only tunnels again if a wall stops it (30 s later), or if it's stuck for 3 s under a ceiling: then it mines and pillars straight up. **Tunnelers are the only siege mobs that dig natural ground** (see [What mobs can break](#what-mobs-can-break)). With the team upgrade [Rebar](crystal.md#wall-upgrades) they dig up to 20% longer at each block players built; their time limits grow by the same share.

## Flood moon mobs

These come **only on a [flood moon](chud-nights.md#flood-moon)** (30-02 and 45-02) and in **campaign wave 8**. They **swim**, so they go over your walls. They can be Elites at the normal chance.

| Mob | Looks like | Class | Where | HP | Dmg | Armour | Cost | Notes |
|---|---|---|---|---|---|---|---|---|
| `drowned` | Drowned | Goon | 30-02, 45-02, wave 8 | 20 (80) | 3 (6) | gear | 1 | 15% hold a **trident** (it doesn't drop) |
| `lionfish` | Lionfish (Cataclysm) | Goon | 30-02, 45-02, wave 8 | 12 (48) | 2 (4) | none | 1 | Small and fast |
| `deepling` | Deepling (Cataclysm) | Goon | 30-02, 45-02, wave 8 | 26 (104) | 4 (8) | none | 2 | |
| `guardian` | Guardian | Support | 30-02, 45-02, wave 8 | 30 (120) | none | none | 4 | **Tether**: it **never attacks**. Its beam locks onto the siege mob it can see within 12 blocks with the **most max health**. That mob gets **Resistance III** (takes 40% of all damage), **Regeneration III** (about 1.7 health a second), **Strength III** (+9 damage) and Speed I while the beam holds, so **kill the guardian first**. Never a Support mob, a summon or a boss. Its spikes hurt you when you hit it |
| `elder_guardian` | Elder guardian | Support | 45-02, wave 8 | 80 (320) | 8 (16) | none | 15 | **Mining Fatigue III** on players within 50 blocks, gone as soon as no elder guardian is alive |
| `deepling_priest` | Deepling priest (Cataclysm) | Support | 45-02, wave 8 | 45 (180) | 3 (6) | none | 6 | Heals nearby mobs, like the medic |
| `deepling_angler` | Deepling angler (Cataclysm) | Hunter | 30-02, 45-02, wave 8 | 30 (120) | 4 (8) | none | 4 | Goes for players |
| `deepling_brute` | Deepling brute (Cataclysm) | Brute | 30-02, 45-02, wave 8 | 60 (240) | 5 (10) | none | 6 | |
| `coral_golem` | Coral golem (Cataclysm) | Brute | 45-02, wave 8 | 100 (400) | 9 (18) | none | 10 | |
| `coralssus` | Coralssus (Cataclysm) | Brute | wave 8 | 160 (640) | 10 (20) | none | 15 | The biggest flood mob |
| `deepling_warlock` | Deepling warlock (Cataclysm) | Lurker | 45-02, wave 8 | 45 (180) | 4 (8) | none | 7 | Caster: swims in to about 24 blocks from the crystal, under the flood, and shoots at players |

- **Where they come from:** the sea floor in the red spawn ring, like a normal night's mobs.
- **Guardians, elder guardians and deepling priests** would stop to shoot far out, so they're pushed toward the crystal until they're within about 12 blocks.
- They drop no items and give double experience on a flood moon. Every one vanishes with every clear (dawn, a lost night).

## Late-game replacements

Twelve early mobs hand over to a tougher one. For some levels both come, first few and then more of the new one.

| Out (last level) | In (first level) |
|---|---|
| Lumberjack (33) | Plunderer (24) |
| Spider (37) | Cave spider (27) |
| Digger (37) | Inquisitor (31) |
| Wolf (38) | Dread hound (36) |
| Rigger (39) | Roper (37) |
| Skeleton (40) | Stray (38) |
| Witch (41) | Provoker (39) |
| Zombie (43) | Husk (41) |
| Creeper (44) | Phantom creeper (42) |
| Vindicator (45) | Wither skeleton (43) |
| Door Knight (48) | Bulwark (46) |
| Sniper (still on 50) | Railgunner (48) |

[Campaign waves](waves.md) don't follow this list: they can bring a mob before its first Chud Night.

## Inactive mobs

These left the game, and nothing spawns them any more:

- **Firecaller**, **Merchant** and **Hexer** (lurkers), **Archivist** and **aquifer** (support).
- Draugr, decaying zombie, decrepit skeleton, zombie clown, pumpkin dunce, armoured zombie and catacomb zombie (goons).
- Piglin brute, skeleton thrasher, zombie bruiser, barrel zombie, fallen chaos knight, ignited berserker, aptrgangr and kobolediator (brutes).
- Termite (miner) and endermaptera (hunter).

A Firecaller, Merchant or Archivist left in an old world is removed when its area loads.

## Bosses

Every campaign wave has its own boss, with its own health for your team size and its own damage to you and to the crystal:

| Wave | Boss (`/cs spawn` name) | From | HP for 1 / 2 / 3 / 4 players | Damage to you | Damage to the crystal |
|---|---|---|---|---|---|
| 1 | Umvuthi, the Sunbird (`umvuthi`) | Mowzie's Mobs | 220 / 330 / 440 / 550 | ×0.5 | ×5 |
| 2 | Frostmaw (`frostmaw`) | Mowzie's Mobs | 360 / 540 / 720 / 900 | ×0.6 | ×1.2 |
| 3 | Ender Guardian (`ender_guardian`) | Cataclysm | 490 / 740 / 980 / 1,230 | ×0.65 | ×1.2 |
| 4 | Scylla (`scylla`) | Cataclysm | 750 / 1,130 / 1,500 / 1,880 | ×0.7 | ×1.6 |
| 5 | The Dead King (`dead_king`) | Iron's Spells | 960 / 1,440 / 1,920 / 2,400 | ×0.8 | ×0.65 |
| 6 | The Invoker (`invoker`) | Illager Invasion | 1,210 / 1,820 / 2,420 / 3,030 | ×0.85 | ×1.5 |
| 7 | The Harbinger (`harbinger`) | Cataclysm | 1,700 / 2,550 / 3,400 / 4,250 | ×0.9 | ×1.7 |
| 8 | The Leviathan (`leviathan`) | Cataclysm | 2,070 / 3,110 / 4,140 / 5,180 | ×0.95 | ×1.6 |
| 9 | Ancient Remnant (`ancient_remnant`) | Cataclysm | 2,500 / 3,750 / 5,000 / 6,250 | ×1 | ×1.4 |
| 10 | Echo of Tyros, First Flamebearer (`tyros`) | Iron's Spells | 2,970 / 4,460 / 5,940 / 7,430 | ×1 | ×0.7 |

- **They fight back:** hurt a boss from any distance and it comes for you for 8 seconds, then goes back to the crystal for 12 (see [How they fight](#how-they-fight)). **On foot they break walls** (see [Mobs hitting walls](#mobs-hitting-walls)).
- **Health:** the 1-player number, +50% for each extra player, rounded to 10. One player with the level's expected weapon needs about 45 seconds of hits at wave 1, up to about 108 seconds at wave 10. If someone joins during the wave, the boss keeps the health it came with.
- **Damage limit:** the bosses from Cataclysm (waves 3, 4, 7, 8 and 9) take at most a twentieth of their health a second, from all players and turrets together, so none of them dies in less than 20 seconds.
- **Arrows and bullets:** arrows and Gun Turret bullets bounce off the Ender Guardian until it's down to half health, off the Harbinger once it's below half, and off the Ancient Remnant nearly always. Fire Turrets don't hurt them either, because these bosses are fire-immune. Go in with melee. Shoot Scylla and the Ender Guardian from close by: your own arrows do nothing from more than 18 blocks away, but Gun Turrets hurt them from any distance.
- **Above 1,024 health:** Minecraft can't give a mob more than 1,024 max health. A boss meant to have more gets 1,024 and takes proportionally less damage from every hit, so it takes exactly as many hits. Its health bar shows the real share left.
- **Damage to you:** that many times its own mod's damage, scaled to the armour the level allows.
- **Damage to the crystal:** set so that a boss with nobody fighting it takes the crystal in about 100 seconds at the [recommended max HP](crystal.md) for its wave. Umvuthi is the exception, with about 3½ minutes. What a boss summons (the Dead King's skeletons, the Invoker's vexes, Tyros's citadel keepers, Umvuthi's Umvuthana) does its own damage on top. The team upgrade [Plating](crystal.md#team-upgrades) takes up to 20% off bosses' hits too.
- **The Commander** says where the boss comes from 5 seconds before it arrives ("[Commander] Umvuthi the Sunbird comes from the WEST in 5 seconds!"), with a raid horn and a portal cloud there, in the middle of the spawn ring.
- **Music:** every boss but the Invoker plays its own theme while it lives, on the music channel. Turn up the Music slider to hear it.
- **Umvuthi can't move.** It lands 24 blocks from the crystal, within reach of its **sun beam**, and fires the beam at it 2 seconds after it lands and then about every 11.5 seconds, so go out and kill it. Its Umvuthana followers gather round the crystal.
- **Tyros** comes in the last of wave 10's four acts, 10 seconds after it starts, and rises out of the ground before it fights.

Bosses come only in their campaign wave, never in Chud Nights. Operators can test any wave's boss with `/wave boss <n> [players]`, as in its wave, or spawn bosses with `/cs boss` with their own mod's health and damage (see [Testing bosses](commands.md#testing-bosses)).

**Testing mobs:** spawn eggs make ordinary mobs that ignore the crystal. Use the debug book or `/cs spawn <mob> [count] [elite]` (see [Commands](commands.md)).
