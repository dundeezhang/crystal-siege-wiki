**Defenses last until something breaks them.** Spikes and traps no longer wear out, and turrets have no upkeep: only a mob or a nearby explosion destroys them (see [Explosions and defenses](#explosions-and-defenses)). Since 0.17.7 a crowd of melee mobs can hit them to pieces too, and they drop with what's inside (see [Block health](#block-health)). **Defusers** (see [Mobs](mobs.md)) are stronger to make up for it.

In the real game, walls, traps and ammo come from loot bags (see [Loot bags](loot-bags.md)). **Turrets come from your [Turret Bench](#turret-bench)** (since 0.19.0; before, bags gave them as kits): bags give **Turret Parts**, and the bench turns them, with a few Team Emeralds, into a **turret kit** with everything needed to use it at once, except fuel for the generator (use coal from bags or other furnace fuel): a gun turret comes with Casull rounds and a generator; a cannon with cannonballs and gunpowder. **Since 0.19.8 each turret takes only one ammo** (see [One ammo per turret](#one-ammo-per-turret)). **IE turret kits have no lever**: give the turret a redstone signal yourself (see [Immersive Engineering](#immersive-engineering)). Open Modular Turret kit bases start without power (since 0.16.1; before, they came charged for about a night), so place the generator and fuel it first. Operators can still use `/kit defenses` to test (Open Modular Turrets aren't in it). Creative players are immune to damage, so test in survival.

**Watch for Jammers** (see [Mobs](mobs.md)): while one is alive, IE turrets and tesla coils, Open Modular Turrets, pistons, dispensers and droppers cut out at random (25% of the time with one, more with several). Since 0.16.13 a machine that's cut out **glows light blue** through walls while it's off. **Phantom creepers** (from mob level 7, level 40-02): since 0.16.13 one that blows up knocks out **every turret for 10 seconds** (they glow orange); hit it first, and it splits into two creepers whose blasts don't (see [Splitting mobs](mobs.md#splitting-mobs)). **Defusers** head for the crystal and take apart any trap or input device that comes within 2 blocks of them on the way (one a second; they give up on one they can't reach in 5 s), Defusers also break any **redstone dust** they walk over.

## Siege hardness

Each wall material has a **siege hardness**: how long miners take to dig it, how long a Wall Wrecker rams it (since 0.12.4; before, every block took 1.5 s), how well it stands up to explosions and, since 0.17.7, how much **health** it has when melee mobs hit it (see [Block health](#block-health)). Siege mobs (miners, wreckers, builders, melee crowds) and explosions use these numbers; your own mining speed is unchanged. **Since 0.17.5 siege mobs only break built blocks**: the world's own ground is off limits to them (see [Natural and built blocks](#natural-and-built-blocks)). There is one block per tier, so a wall is easy to read at a glance. **Since 0.15.1 the tiers are letters**, from **F** (dirt) up to **S** (obsidian), so they don't get mixed up with bag tiers (which keep their numbers). Blueprints and Fill Balls show the letter in their tooltip ("Obsidian: S-tier material, stronger than deepslate"), and `/tiers` lists them in game. Plain blocks (a stack of obsidian) don't show a letter.

| Tier | Block | Siege hardness | Health (since 0.17.7) | Miner dig time | Wall Wrecker ram time | Survives an explosion |
|---|---|---|---|---|---|---|
| **F** | Dirt | 0.5 | 15 | under 1 s | under 1 s | never |
| **E** | Oak (planks and logs) | 2 | 60 | ≈ 3 s | 1.5 s | never |
| **D** | Cobblestone | 3 | 90 | ≈ 4.5 s | 2 s | never |
| **C** | **Bricks** (the red ones) | 4.5 | 135 | ≈ 7 s | 2.75 s | 20% |
| **B** | **White concrete** | 7 | 210 | ≈ 10.5 s | 4 s | 50% |
| **A** | **Deepslate** (and deepslate bricks) | 11 | 330 | ≈ 16.5 s | 6 s | 75% |
| **S** | Obsidian | 50 | 1,500 (Elites only) | Elite miners only | 10 s (Elite Wreckers only) | always, except the 2-block core of an elite bomber's blast (3 blocks for the elite phantom creeper, whose blast also breaks every tiered block it reaches) |

**With the team upgrade [Rebar](crystal.md#wall-upgrades)** (since 0.21.4) miners need longer for every block players built. Seconds a Digger or an inquisitor needs for one block at each level:

| Block | None | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Dirt | 0.8 | 0.8 | 0.8 | 0.9 | 0.9 |
| Oak | 3.0 | 3.2 | 3.3 | 3.5 | 3.6 |
| Cobblestone | 4.5 | 4.7 | 5.0 | 5.2 | 5.4 |
| Bricks | 6.8 | 7.1 | 7.4 | 7.8 | 8.1 |
| White concrete | 10.5 | 11.0 | 11.6 | 12.1 | 12.6 |
| Deepslate | 16.5 | 17.3 | 18.2 | 19.0 | 19.8 |

Tunnelers dig 1.5 times as fast as that and Elite Diggers and inquisitors twice as fast (obsidian: 37.5 seconds, 45 with Rebar 4). Rebar does nothing against Wall Wreckers and explosions, or for natural ground and blocks that mobs placed.

**The first time you get bricks or better** (the block, its stairs or slabs, a Blueprint or a Fill Ball, from a bag, a trader or anywhere), chat tells you how strong it is, once per material (since 0.15.1):

- "Bricks: C-tier material, stronger than cobblestone, the first wall that shrugs off some blasts."
- "White Concrete: B-tier material, stronger than bricks, half of all blasts leave it standing."
- "Deepslate: A-tier material, stronger than white concrete, three blasts in four leave it standing."
- "Obsidian: S-tier material, stronger than deepslate, strongest of all."

Since 0.11.0, IE concrete is plain **white concrete** everywhere (bags, Blueprints, Fill Balls), and it's **softer than deepslate**, the second-strongest material. Concrete you already built got softer too.

**Since 0.12.5, deepslate replaces deepslate bricks** in bags, Blueprints and trades, just as strong. **Deepslate bricks keep their strength** (and so do their stairs, slabs and walls), so walls you already built are as strong as before. Cobbled deepslate is an ordinary block.

**Since 0.12.2, bricks replace stone bricks** in bags, Blueprints and trades, with the numbers stone bricks had. **Stone bricks are an ordinary block again:** their normal hardness (1.5, about 2 s for a miner), no blast survival, and Elite Brutes walk through them. That includes stone bricks you already built, so swap them for bricks or better where it matters.

Other blocks:

- Stairs, slabs and walls count as their material wherever they're placed (brick stairs, slabs and walls count as bricks; deepslate brick ones as deepslate).
- Oak doors, fences, logs and ladders count as oak. But since 0.12.4 **any wooden door** is no barrier to melee mobs that fit through a 1×2 doorway: they break it the moment they walk into it (see [Mobs](mobs.md#intelligence)). Use iron doors, which still hold against that; since 0.17.7 a crowd can still hit an iron door down like any block (90 health, the same as cobblestone).
- Stone counts as C, like bricks, and deepslate deep underground as A. Since 0.17.5 that only matters for stone you placed, for tunnelers (the only mobs that dig natural ground) and for your own explosives: other siege mobs can't break natural stone at all.
- Any other block, stone bricks included, uses its normal hardness.

**Explosions** work like vanilla mob explosions for ordinary blocks: most are deleted and some drop as items. **Each broken block drops with a chance of 1 in the blast's power**: about a third for a creeper (3), 38% for a demoman (2.6), a quarter for TNT (4) and a fifth for an elite creeper (5). Since 0.13.1 that goes for every blast, TNT included: before, TNT and some other blasts dropped every block they broke. Mob blasts and your own explosives (TNT, bombs, cannons, IE high-explosive cartridges) **always break blocks**, whatever the server's mob griefing setting (since 0.17.5 a siege mob's blast only breaks built blocks, so it leaves no crater in the ground), except under water, where no blast breaks any (see [Under water](#under-water-flood-moons)). **Fire goes out like normal fire** after a few seconds (it never burns forever). **Defense blocks always drop** when a blast destroys them (and, since 0.17.7, when a crowd hits them to pieces, with what's inside): IE Gun turrets, Fire Turrets, Supplementaries cannons, bamboo spikes, cactus, big dripleaf, and Open Modular Turrets bases and turrets. **IE turrets are safe from IE cartridge blasts** (since 0.12.2): your high-explosive revolver shots never destroy or knock loose an IE turret (gun turrets fire only Casull rounds since 0.19.8). Siege mobs' blasts still do. Pick them up quickly: items on the ground are destroyed by the next explosion, fire or lava. **Loot bags on the ground can't be destroyed and never despawn.**

**Builders cover your hazards:** Lumberjacks (with oak planks since 0.12.4), plunderers and engineers (with cobblestone) cover lava, fire, lit campfires and 3+ block drops on their path while their 32 blocks (64 for an Elite) last, so a lava moat or pit only stops a builder that has used up its blocks. Since 0.13.2 one that stops at a moat's edge covers the next block toward the crystal and steps onto it, one block at a time. In tests, Lumberjacks, plunderers and engineers crossed a 4-wide lava moat and a 4-wide, 3-deep pit. **Since 0.16.5 an engineer that already has a clear shot at the crystal within 12 blocks stops and shoots instead** (see [Engineers](mobs.md#engineers)), so a moat close to the crystal doesn't keep it out of range: walls that block its shot from outside do.

**Repairs:** Fill Balls patch holes, tunnels and craters during the day, and Blueprints drop a finished wall or tower in one click (see [Loot bags](loot-bags.md#building-items)). Since 0.19.4 a [Repair Trowel](#repair-trowel) mends blocks mobs have cracked, during the fight.

### Block health

**Since 0.17.7 melee mobs break walls by hitting them.** When a wall holds up a zombie, spider, vindicator or other melee mob for 1.5 seconds, it starts hitting the wall, and every built block has **health**: 30 for each point of siege hardness (the table above). Which mobs do it, and how they choose a block, is on [Mobs hitting walls](mobs.md#mobs-hitting-walls). Since 0.20.5 the team upgrade [Masonry](crystal.md#wall-upgrades) gives every built block up to 40% more; the numbers here are without it unless they say so.

- **Wall blocks:** dirt 15, oak 60, cobblestone 90, bricks 135, white concrete 210, deepslate 330. Obsidian (1,500) only Elites can hit down. Stairs, slabs and walls count as their material. **Stone bricks** go by their normal hardness, like the other blocks below: 45, half of cobblestone.
- **Weak blocks have 15**, whatever they're made of: glass and panes, fences and fence gates, wooden doors and trapdoors, wool, carpets, leaves, ladders and scaffolding. **Iron doors, iron trapdoors and iron bars have 90.**
- **Other blocks** (machines, turrets, mod blocks): 30 for each point of their normal hardness, at most 1,500 (before Masonry). An [Emerald Farm](#emerald-farm) (since 0.21.0) has 150.
- **Never:** bedrock and other unbreakable blocks, anything in the 5×5×3 space around the crystal, and natural blocks (see [Natural and built blocks](#natural-and-built-blocks)).
- **A hit** does half the mob's attack damage, once a second. Elites hit twice as hard, and a mob's weapon and Strength count; the difficulty doesn't. A plain zombie (3 damage) does 1.5 a hit, so 60 hits, a minute, for one cobblestone block.
- **Healing:** a block no mob has hit for **15 seconds** is whole again (12, then 10 with the team upgrade [Quick set](crystal.md#wall-upgrades), since 0.20.5). A block that's broken, replaced or pushed starts fresh, every damaged block heals at dawn and at the end of a campaign wave, and a server restart heals every wall. Since 0.19.4 you can also mend a damaged block during the fight with a [Repair Trowel](#repair-trowel).
- **You can see it:** a damaged block shows growing mining cracks to everyone within 32 blocks, and looking at it from within 6 blocks shows its health above your hotbar ("Cobblestone 61/90"). Each hit plays the block's hit sound (wood bangs, iron clangs).
- **A block hit to pieces doesn't drop**, like one a miner digs out. **Defense blocks do:** turrets, cannons, spikes, dispensers, cactus, big dripleaf and the other blocks kits place drop with whatever was inside (a turret's ammo, a dispenser's arrows), as after a blast.

How long a wall lasts (one zombie on one block; four zombies on a 1×2 hole; four husks or vindicators on a 1×2 hole):

| Block | Health | 1 zombie, one block | 4 zombies, 1×2 hole | 4 husks or vindicators, 1×2 hole |
|---|---|---|---|---|
| Dirt (F) | 15 | 10 s | 3 s | 1 s |
| Oak planks (E) | 60 | 40 s | 20 s | 10 s |
| Cobblestone (D) | 90 | 60 s | 30 s | 15 s |
| Bricks (C) | 135 | 90 s | 45 s | 23 s |
| White concrete (B) | 210 | 140 s | 70 s | 35 s |
| Deepslate (A) | 330 | 220 s | 110 s | 55 s |
| Obsidian (S) | 1,500 | Elites only | Elites only | Elites only (4 Elite husks: about 125 s) |

**With [Masonry](crystal.md#wall-upgrades)** (since 0.20.5), a block's health at each level:

| Block | None | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Dirt and weak blocks (glass, fences, wooden doors …) | 15 | 16 | 17 | 19 | 20 | 21 |
| Oak | 60 | 65 | 70 | 74 | 79 | 84 |
| Cobblestone, iron doors and bars | 90 | 97 | 104 | 112 | 119 | 126 |
| Bricks | 135 | 146 | 157 | 167 | 178 | 189 |
| White concrete | 210 | 227 | 244 | 260 | 277 | 294 |
| Deepslate | 330 | 356 | 383 | 409 | 436 | 462 |
| Obsidian (Elites only) | 1,500 | 1,620 | 1,740 | 1,860 | 1,980 | 2,100 |

A wall lasts longer by the same share: at Masonry 5 a 1×2 cobblestone hole takes 4 zombies 42 seconds instead of 30 and 4 husks 21 instead of 15, and a white concrete one 98 instead of 70 and 49 instead of 35. That makes a wall almost as strong as the next material up. **It does nothing against miners, tunnelers, Wall Wreckers and blasts.** Since 0.21.4 [Rebar](crystal.md#wall-upgrades) slows miners and tunnelers down.

**What it means for your base:** a crowd gathers on the weakest, most damaged spot of a wall, so a wall is as strong as its weakest stretch. Kill the crowd at the wall or patch the damaged spot: a block heals 15 seconds after the last hit (sooner with Quick set), and a [Repair Trowel](#repair-trowel) slows a crowd down. In our night simulations with 4 players (no traps, turrets, repairs or upgrades), a cobblestone wall first opened after about 3.5 minutes on table night 1-05 (level 15), about a minute on 5-10 (level 37) and about 2.5 minutes on 10-10 (level 50's last); bricks opened only on 5-10 (after about 2.5 minutes); white concrete and deepslate held on those nights. In campaign wave 10 every material except deepslate opened within about a minute. **With Masonry 5** cobblestone held 5-10 for about 75 seconds and 10-10 to the end in most runs, bricks held 5-10 too, and white concrete lasted 80 seconds in wave 10 instead of 52. Miners, tunnelers, Wall Wreckers and bombers are still faster through a wall than a crowd.

### Repair Trowel

**Since 0.19.4 everyone has a Repair Trowel** to mend wall blocks mobs have cracked, during the fight.

- **What it is:** an iron shovel with a gold **Repair Trowel** name and three lines of help in its tooltip, with **250 uses**. A plain iron shovel doesn't repair.
- **Getting one:** everyone gets one at `/start game`, or the first time they join a game that has already started (players already in the running game when 0.19.4 came got one at their next login). Every trader sells another for **160 Team Emeralds** (the slot before the [Turret Bench](#turret-bench), right of the [Emerald Farm](#emerald-farm); it never sells out; Crystal Keepers don't sell it), and **3% of Wave Bags** and **6% of Elite Bags** hold one, at every tier.
- **Using it:** right-click, or hold right-click, on a **block you built that mobs have damaged** (one with cracks). Each use gives back **2.5% of the block's full health** (cobblestone: +2.25 of 90; deepslate: +8.25 of 330), never past whole, and once it's whole its cracks go. It mends an [Emerald Farm](#emerald-farm) too. Since 0.20.5 the team upgrade [Steady hands](crystal.md#wall-upgrades) makes that **3%, then 3.5%**, for every trowel you already have too: the tooltip, the trader's offer and the chat line about your starting trowel show your team's number. **One use every half second** per player; holding right-click gives one about every 0.6 seconds. The trowel's hotbar icon shows the wait.
- **You see it:** above your hotbar the block's new health shows in **green** ("Cobblestone 58/90 +2.3", and "(repaired)" when it's whole), with the block's place sound and a few green sparkles.
- **Uses:** each repair costs one, and the last one breaks the trowel like any worn-out tool. **It does nothing and costs nothing** on a block that isn't damaged or on the world's own (natural) blocks. It digs like your bare hand (no use spent) and hits like a fist; hitting a mob with it costs 2 uses, like any tool. It doesn't make paths on grass.
- **A repair isn't a hit:** the block still heals completely 15 seconds (less with [Quick set](crystal.md#wall-upgrades)) after the last **mob** hit. Mobs pick a wall's weakest spot as before, so a crowd may move to another block once you've repaired theirs.

**How much it helps** (from our simulations, not real games, and without team upgrades): one player repairing gives back 4.5 health a second on cobblestone, about what **3 zombies** take off it. So a repairer slows a crowd down but doesn't stop it on cobblestone or stone bricks. On better blocks the repair is bigger (it's a share of the block's health), and one repairer keeps a bricks or white concrete hole closed against 4 zombies, until the trowel's uses run out. One crowd of 4 on a 1×2 hole, one player repairing it full time:

| Wall | Repair a second | 4 zombies | 4 husks | 4 wither skeletons | 4 Elite husks |
|---|---|---|---|---|---|
| Stone bricks (45) | 2.25 | 24 s (15 s without) | 9 s (8 s) | 7 s (6 s) | 4 s (4 s) |
| Cobblestone (90) | 4.5 | 120 s (30 s) | 24 s (15 s) | 16 s (11 s) | 9 s (8 s) |
| Bricks (135) | 6.75 | holds (45 s) | 51 s (23 s) | 29 s (17 s) | 16 s (11 s) |
| White concrete (210) | 10.5 | holds (70 s) | 280 s (35 s) | 76 s (26 s) | 31 s (18 s) |

**With the [wall upgrades](crystal.md#wall-upgrades)** (since 0.20.5) a repairer can hold a cobblestone hole against 4 zombies. Masonry helps here too, because a use gives back a share of a bigger block. The same hole in cobblestone, one player repairing it full time:

| Upgrades (Team Emeralds in all) | Health | Repair a second | 4 zombies | 4 husks | 4 wither skeletons | 4 Elite husks |
|---|---|---|---|---|---|---|
| None | 90 | 4.5 | 120 s | 24 s | 16 s | 9 s |
| Steady hands 1 and Masonry 1 (2,800) | 97 | 5.8 | about 18 min | 31 s | 19 s | 11 s |
| Steady hands 2 (4,800) | 90 | 6.3 | holds | 32 s | 19 s | 10 s |
| Masonry 5 (20,000) | 126 | 6.3 | holds | 44 s | 26 s | 14 s |
| Steady hands 2 and Masonry 5 (24,800) | 126 | 8.8 | holds | 79 s | 35 s | 17 s |

- **Both tables count a use every half second,** the fastest there is. Just holding right-click is about a sixth slower. On cobblestone, 4 zombies then still get through in the end with Steady hands 2 or Masonry 5 alone, but not with both.
- **"Holds" lasts as long as the trowel does:** repairing full time uses one up in about 2.5 to 3.5 minutes.
- **Husks and anything stronger still break through.**

**Don't stop shooting to repair.** On a simulated level 25 night with 4 players behind cobblestone, the crystal took no damage with all four fighting, and nearly 3 times its health over the night with one of them repairing instead: a player who repairs isn't shooting, and the missing shooter cost far more than the wall gained. A **spare** player repairing did help: a stone brick wall that opened 6 times that night with nobody repairing didn't open at all, though it took more than one trowel's 250 uses.

### Natural and built blocks

Since 0.17.5 siege mobs only break what was **built**; the world's own blocks are **natural** and off limits to them, like bedrock. Tunnelers are the one exception: they still dig through natural ground. The full lists are on [What mobs can break](mobs.md#what-mobs-can-break).

- **Everything you place from now on is built**, whatever it is (dirt and stone too), and so are Blueprint and Fill Ball blocks and every block a mob places. Crafted blocks (planks, cobblestone, bricks, concrete, obsidian, deepslate bricks, glass and so on) are always built.
- **Blocks from before 0.17.5** have no record of who placed them, so the game goes by what they are and, for a few, where they stand:
  - **Still breakable:** crafted blocks; **deepslate** (natural only deep underground, below y 8); **logs** (natural only under a tree's own leaves); **magma and pointed dripstone** (natural only below y 50 in the overworld); **soul sand and soul soil** (never natural in the overworld). So old deepslate, log, cobblestone and plank walls and old magma, dripstone and soul sand traps work as before.
  - **Now mob-proof:** old walls of **dirt** (old dirt Fill Ball patches too) or of stone, sand, gravel or terracotta you placed by hand; old **cactus traps** and the sand under them (defusers leave them alone too); an old log wall right under a tree's leaves.
  - **To make an old block count as built, break it and place it again.**
- **Bombers leave no craters** in natural ground, and Diggers, inquisitors and Wall Wreckers walk round or climb natural hills instead of digging through them. Built walls are exactly as strong as before.

### Explosions and defenses

A creeper, demoman or ghast blast **wrecks every defense within its reach**, and any defense standing on or attached to a block the blast blows away. Wrecked defenses always drop (an [Emerald Farm](#emerald-farm) isn't one: a blast takes a third of its HP, and once broken it's gone). Since 0.17.7 so does a defense a crowd of melee mobs hits to pieces, with whatever was inside it (see [Block health](#block-health)). Grab them before the next blast or fire gets them.

| Blast | Wrecks defenses within |
|---|---|
| Creeper | about 2 blocks |
| Elite creeper | about 4 blocks |
| Phantom creeper | about 4 blocks |
| Elite phantom creeper | about 5 blocks |
| Phantom creeper copy (after a hit) | about 2 blocks (an Elite's copies about 4) |
| Demoman | about 2 blocks (about 1.5 before 0.12.3) |
| Elite demoman | about 2.5 blocks |
| Ghast fireball | under 1 block (a direct hit) |
| Elite ghast fireball | about 2 blocks |

## Emerald Farm

**Since 0.21.0 your team can place Emerald Farms: they earn Team Emeralds every Chud Night, and some mobs go for them.** A farm is a glowing green block (it looks like a Verdant Froglight) with an emerald floating over it.

- **Getting one:** every trader sells it for **320 Team Emeralds**, in the bottom row left of the [Repair Trowel](#repair-trowel). It never sells out. The offer shows how many your team has placed and at which level the next one opens. Crystal Keepers don't sell it, and an ordinary froglight doesn't work as one.
- **What it earns:** **80 Team Emeralds a Chud Night** for the whole team, so it has paid for itself after 4 nights. The first 40 come once it has stood 3:45 of the night, the other 40 after another 3:45, which is 45 seconds before dawn. They go straight into your team's balance, with one chat line for all your farms, and what's paid stays yours if you lose the night afterwards. The label over the farm counts down to the next payment. Since 0.22.0 the price and the pay are both 40 times what they were; farms you had placed stayed and kept growing.
- **It earns nothing by day or in a campaign wave,** and moons don't double it. Time that's skipped or paused doesn't count, and the count starts over each night. You can place a farm during the night, but to get both payments it has to stand within the night's first 45 seconds.

**How many your whole team can have:**

| Level | 1–10 | 11–20 | 21–30 | 31–40 | 41–50 |
|---|---|---|---|---|---|
| Emerald Farms | 1 | 2 | 3 | 4 | 5 |

**Where it can stand:** **6 to 16 blocks from the crystal**, at most 3 blocks above or below the crystal's level, with **open sky above it** (water over it is fine, so a flood moon doesn't stop it). If the spot is wrong or your team has all its farms, chat says why and you keep the item. Build a roof over a farm later and it stops earning; its label says "Needs open sky".

**Mobs attack it:**

- **About 1 in 5 of the melee goons on foot** (zombies, husks, spiders and the like) goes for a farm instead of the crystal, **at most 3 at each farm**. Green sparks over a mob's head show that it's after one. The rest go for the crystal as before.
- They hit it once a second, like a wall, and break through walls in their way as usual. When the farm breaks they go on to another farm or to the crystal. One that hasn't managed to hit a farm for 45 seconds gives up and goes for the crystal. If you or a trader come close they turn on you, like any mob.
- **Every hit on a farm also hurts the crystal, half as much as the same hit on the crystal would.** That is as much HP as the farm itself loses: a farm that mobs hit from full to broken costs the crystal about 150 HP too (less with [Plating](crystal.md#crystal-upgrades)). So a farm is no decoy. The crystal counts as under attack while it happens, so it stops regenerating.
- Chat warns you when mobs start on a farm, and says on which side of the crystal it is.
- **Mobs don't go for farms in campaign waves.**

**Its health:** **150 HP**, a little more than a brick block. Three zombies need about 34 seconds. It works like [block health](#block-health): cracks, "Emerald Farm 95/150" above your hotbar when you look at it, whole again 15 seconds after the last hit (sooner with [Quick set](crystal.md#wall-upgrades)), and the [Repair Trowel](#repair-trowel) mends it.

| [Masonry](crystal.md#wall-upgrades) level | None | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Emerald Farm HP | 150 | 162 | 174 | 186 | 198 | 210 |

- **A mob that digs can dig it out** like any block you built: a Digger needs about 7.5 seconds, or 9 with [Rebar](crystal.md#wall-upgrades) 4 (since 0.21.4).
- **A blast takes a third of its HP** instead of breaking it at once. Pistons can't move it.
- **If mobs or blasts break it, it's gone:** no item and no emeralds back. Chat says what destroyed it.
- **To move it, break it by day:** you get the item back. During a Chud Night or a campaign wave you can't take it down.
- **A new game removes every farm** you've placed.

**Is it worth it?** If you defend it, yes. A team that wins every night and always has all its farms standing earns 11 to 20% more, about 36,000 Team Emeralds more before wave 10 (five farms cost 1,600). In our simulations of Chud Nights (not real games), a team that shot the mobs at its farms like any others lost about as much crystal HP as without farms (from 2% less to 5% more), and hardly ever lost a farm. A team that left them alone lost 2% more (1 player) or 13% more (4 players) with no walls, and 1 player behind walls 35% more; from about level 15 it could lose all its farms in a night. For 4 players behind walls, who lose next to nothing without farms, undefended ones cost up to 1.4 times the crystal's HP in a night (level 45), which loses the night; defended ones cost at most a quarter of it. So place farms where you can see and shoot at them, inside your walls but not under a roof.

## Turret Bench

**Since 0.19.0 turrets come only from the Turret Bench**: no bag or trader gives a turret kit any more. Turrets you placed before and turret kits you already have work as before.

- **Your bench:** everyone gets a **Turret Bench** (a fletching table named "Turret Bench") at `/start game`, or the first time they join a game that has already started. **Any fletching table works as one**, and every trader sells another for **400 Team Emeralds** (in the last slot of its shop; it never sells out).
- **Turret Parts** come from bags, in the part that used to hold a turret kit, with the same chance: 8 parts in 10% of Goon Bags and 25% of Wave Bags, 12 in 50% of Elite Bags, 16 in 90% of Boss Bags (see [Loot bags](loot-bags.md#turret-parts)). They're gold-named "Turret Parts"; a plain Iron Mechanical Component doesn't count.
- **Building:** place the bench and right-click it. The menu ("Turret Bench (level N)") shows your parts, the four turrets and the Team Emerald balance; point at a turret to see what's in its kit, its price and its upgrade prices, and click to build it. The parts come out of your inventory, the Team Emeralds out of the team's balance, and the kit goes into your inventory. Chat tells everyone ("… built a Crossbow turret at the Turret Bench (8 Turret Parts, 10 Team Emeralds; Team Emeralds left 790)"). Short of parts or emeralds, nothing is taken. **A click or a shift-click builds one turret, a double-click two** (since 0.21.3; before, a double-click could build three, and number keys, Q and the middle mouse button built one too).
- **Team upgrades from the bench** (since 0.20.2): the beacon, "Team upgrades: Turrets", shows the team's level in every turret upgrade (Calibration, Long sight, and since 0.21.2 Long barrels and Efficient loaders) and opens the [Team upgrades](crystal.md#turret-upgrades) page; Back takes you back to the bench. While a campaign wave runs it doesn't open and says why.

| Turret | Cost | Opens at | Upgrade to Mk II, Mk III |
|---|---|---|---|
| **Crossbow turret** | 8 Turret Parts + 10 Team Emeralds | level 1 | 3, then 4 parts |
| **Cannon** | 8 Turret Parts + 40 Team Emeralds | level 11 | none (aimed by hand) |
| **Gun turret** | 11 Turret Parts + 40 Team Emeralds | level 11 | 4, then 6 parts |
| **Fire Turret** | 13 Turret Parts + 80 Team Emeralds | level 21 | 5, then 7 parts |

**Since 0.22.0 the Crossbow turret costs Team Emeralds too;** before, it took only its parts. The others cost 40 times what they did, like everything else (see [Team Emeralds](loot-bags.md#team-emeralds-and-traders)). Upgrading to Mk II and Mk III still takes only parts.

A turret opens at the first level of the bag tier it first dropped at as a kit (Tier 1, 3, 3 and 5). Until then it shows as locked in the menu: "🔒 Gun turret (locked) / Unlocks at level 11 (the team is on level 4)", with what it will cost.

**The Fire Turret was called the Chemical turret before 0.19.9.** Only the name changed: its price, unlock level, upgrades, damage and ammo are the same, and so are the Fire Turrets you already placed. A turret item from before takes the new name when you log in with it in your inventory, or when it drops on the ground (one you named on an anvil keeps your name). **The block-info box at the top of the screen still says "Chemthrower Turret"** when you look at a placed one; the line above your hotbar says Fire Turret. Your handheld **Chemical Thrower** is a different item and keeps its name.

**What each kit holds:** Crossbow turret: base, turret, 64 arrows (64 bolts before 0.20.1), a generator. Cannon: a cannon, 16 cannonballs, 16 gunpowder. Gun turret: an IE gun turret, 64 Casull cartridges, a generator. Fire Turret: a Fire Turret, a barrel of ethanol, a fluid pipe, a generator. Gun turrets and Fire Turrets have **no lever**: chat reminds you when you build one.

### Upgrading turrets

**Hold Turret Parts and sneak + right-click (shift + right-click) a placed turret** to upgrade it: **Mk I → Mk II → Mk III**, each step **+35% damage** on siege mobs (Mk II ×1.35, Mk III about ×1.82). The parts per step are in the table above; the Cannon has no upgrades, and neither Calibration nor the player upgrade [Sharpened](crystal.md#player-upgrades) makes it hit harder. The bench menu's anvil button ("Upgrading placed turrets") lists the prices too.

- **Look at a turret** to see its mark above the hotbar: "Gun turret Mk II — damage ×1.35 · Mk III: 6 Parts · Ammo: Casull cartridges only", or "· top mark" in place of the next price at Mk III.
- **The damage shown counts the team upgrade [Calibration](crystal.md#turret-upgrades) too** (since 0.20.2): a Mk I turret with Calibration 1 reads "damage ×1.03", a Mk III one with Calibration 5 "damage ×2.10". Once the team has Long sight, a Crossbow turret's line also gives the range, "range 17" or "range 19" (also on one you set shorter yourself). Since 0.21.2 Gun and Fire Turrets show theirs once the team has [Long barrels](crystal.md#turret-upgrades): "range 18" or "range 20", and "range 9" or "range 10".
- **Marks and Calibration are separate:** a mark is for one turret, costs Turret Parts and is lost when the turret breaks. Calibration is for all of them, costs Team Emeralds and lasts the whole game.
- **A mark stays through restarts, but breaking the turret loses it.** A broken turret (by your pickaxe, a blast or a crowd) drops the plain turret, which goes back down as Mk I: the parts spent on its upgrades are gone. So upgrade turrets that stand where they're safe.
- **Upgrade or build another?** Upgrades are priced so a mark never gives more damage per part than another turret of the same kind, so your team's damage is about the same either way. An upgraded turret saves ammo, power and room.
- In our simulations, a team spending its parts on the best turret or upgrade it can afford after each night had about as much turret damage before each campaign wave as with the old bag kits (0.89 to 1.10 times as much, 1 or 4 players), and its first turret as early. The bench took about 6% of the team's Team Emeralds with 1 player and about 20% with 4. That was worked out before 0.22.0; prices and income have risen together since, so it should still be about right.

### One ammo per turret

**Since 0.19.8 every turret takes exactly one kind of ammo** (the Crossbow turret's is arrows since 0.20.1; it was crossbow bolts):

| Turret | Its ammo | Refused |
|---|---|---|
| **Crossbow turret** | Plain arrows in the base (since 0.20.1; crossbow bolts before) | Tipped and spectral arrows (their effect would be lost), potatoes and any other Open Modular Turrets ammo |
| **Cannon** | Cannonballs. **Gunpowder is still its charge**, in the other slot (how far it shoots) | TNT, bombs, blue bombs, potions, fire charges, arrows and anything else in the projectile slot |
| **Gun turret** | Casull cartridges | Armor-piercing, buckshot, high-explosive, silver, dragon's breath, flare and every other cartridge |
| **Fire Turret** | Ethanol | Biodiesel, creosote, plant oil, water, lava and every other fluid |

- **Wrong ammo doesn't go in**, whichever way you try: hoppers and pipes keep it, a bucket isn't emptied into the Fire Turret, and in the Cannon's menu a wrong item stays on your cursor. Put into a Gun turret's or Crossbow turret base's menu by hand, it goes straight back into your inventory, with a line above your hotbar: "Gun turret: Ammo: Casull cartridges only — 4 items handed back."
- **Your own weapons keep every ammo.** The revolver still fires every cartridge (a high-explosive shot right next to a turret flies as before), and the chemical thrower still burns biodiesel. So armor-piercing, buckshot, high-explosive and dragon's breath cartridges from bags are for your revolver now, and biodiesel for your chemical thrower; bombs are thrown and TNT placed.
- **Your bow and your Crossbow turrets share arrows** (since 0.20.1), so keep some for both. Tipped and spectral arrows are for your bow only.
- **Crossbow bolts are gone** (since 0.20.1): no bag, trader or kit gives them. Bolts you still have turn into arrows, one for one: in a turret's base or your inventory within about a second, in a chest or other container when you open it.
- **Turrets that already held other ammo** never fire it. Within a second it's taken out and kept for you inside the turret (a restart doesn't lose it), and **the next player who right-clicks the turret gets it back**, before its menu opens. A wrong fluid comes back as a barrel holding exactly that much ("3,000 mB of Biodiesel inside"). Potatoes left in a Crossbow turret's base come back when you open its menu. A base under an old Potato cannon still takes potatoes.
- **Where you see it:** the Turret Bench shows each turret's ammo, locked or open ("Ammo: Casull cartridges only", "Ammo: Arrows only", "Ammo: Cannonballs only (gunpowder is its charge)", "Ammo: Ethanol only"), so does the turret a bench build gives you, and looking at a placed turret ends the line above your hotbar with it ("Gun turret Mk I — damage ×1.00 · … · Ammo: Casull cartridges only"). A Cannon from the bench no longer says "Can shoot anything".

**What it costs you:** a turret's damage on its own ammo is unchanged (a Gun turret about 17 a second on Casull, a Fire Turret about 21 on ethanol), and so are our simulations, which always counted those. What's gone is the boost from feeding turrets better ammo. Measured on one target:

| Turret, ammo | Damage a second before 0.19.8 | Now |
|---|---|---|
| Gun turret, Casull | about 17 | the same |
| Gun turret, armor-piercing | about 20 | refused |
| Gun turret, high-explosive | about 25 | refused |
| Gun turret, buckshot or silver | about 16–17 | refused |
| Gun turret, dragon's breath | about 27 | refused |
| Fire Turret, ethanol | about 21–23 | the same |
| Fire Turret, biodiesel | about 46 (twice ethanol) | refused |

**Keep your Casull for the Gun turrets late in the game.** From Tier 9 bags give fewer Casull cartridges than the other cartridges together: by the loot plan, a team of 4 gets enough Casull from bags for about 45–65 seconds of one Gun turret's fire a night at Tiers 9–10 (a Gun turret uses about 2 cartridges a second), plus the 64 in every Gun turret kit and what traders sell. **Since 0.21.2 the team upgrade [Efficient loaders](crystal.md#turret-upgrades) stretches it:** with all five levels 30% of the shots use no ammo, so the same Casull lasts about 65–95 seconds. Ethanol is plentiful at every tier from 5, so Fire Turrets won't run dry. In our simulations, a team firing nothing but the best ammo of its tier (more than bags could ever give) had up to about 1.6 times the turret damage at Tiers 9–10; that upside is gone, the turret damage you could count on isn't.

## Turrets

Defenses that fire on their own (Open Modular Turrets), from the [Turret Bench](#turret-bench) only (bag kits before 0.19.0). They can't be crafted. The Arrow Tower and Frost Golem are gone: a placed Arrow Tower is now a plain dispenser, and placed Frost Golems disappear.

| | Potato cannon | Crossbow turret |
|---|---|---|
| Kit | None since 0.17.4 (was Tiers 1–2) | From the Turret Bench, 8 parts, from level 1 (since 0.19.0; before, bags at Tiers 1–2): base, turret, 64 arrows, a generator |
| Range | 15 blocks | 15 blocks; 17 or 19 with the team upgrade [Long sight](crystal.md#turret-upgrades) (since 0.20.2) |
| Attack | Fires potatoes | Fires arrows (since 0.20.1; bolts before, with the same damage and speed): 10 damage an arrow, a shot every 1.7 s (since 0.17.6; was 5 every 2.1 s). You can't pick its shots up |
| Damage per second (measured) | about 1.4 | about 4.5 with arrows (average of six tests, 4.0 to 4.9; one test with bolts gave 4.3). About 1.6 before 0.17.6. Up to 15% more with the team upgrade [Calibration](crystal.md#turret-upgrades) (since 0.20.2) |
| Ammo | Potatoes in the base (bags no longer give any) | Plain arrows in the base, its only ammo (no tipped or spectral arrows, potatoes or other ammo). Bags give arrows at Tiers 1–4, and you can craft them. The kit's 64 arrows last about 109 s of shooting, up to about 1.4 times as long with the team upgrade [Efficient loaders](crystal.md#turret-upgrades) (since 0.21.2) |
| Stopped by | Jammers (it cuts out about 25% of the time with one Jammer, more with several); a phantom creeper's blast (10 s, since 0.16.13) | Jammers (cut out); a phantom creeper's blast (10 s) |

For comparison, one player with a stone sword does about 4, so **since 0.17.6 a Crossbow turret is worth about one Tier 1 player** (it did about 1.6 before), and a Mk III one about 1.8 times that (see [Upgrading turrets](#upgrading-turrets)). Turrets placed before the update fire at the new rate too. **The Potato cannon is gone from bags and traders since 0.17.4**, and so are potatoes: one you already placed keeps working and still counts as a defense block, but it only fires potatoes you still have. The Disposable turret and Turret pair kits are gone (0.11.0).

**The generator** (Open Modular Turrets) burns furnace fuel and powers the turret bases and IE turrets next to it. It only comes in the turret kits from the bench and with the Railgun from bags; it can't be crafted.

**Where they work:** only between the crystal and the red spawn ring, and they only aim at siege mobs there, including mobs that other siege mobs make (siamese halves, phantom creeper copies, summons). They never hurt players: a turret shot that hits a player is used up and does no damage. So don't stand between a turret and its target: in a test, a player in the way of a Crossbow turret stopped every arrow, while standing a block or two to the side made no difference.

**No limit:** every turret between the crystal and the red spawn ring fires, however many you place (the old limit was 4 machines). The limit is how many Turret Parts your bags give you.

**Setting up an Open Modular Turret:** place the base, put the turret on top and the ammo in the base. A kit base is already set to shoot mobs only and is always on, but **since 0.16.1 it starts without power** (before, it came charged for about a night): put the kit's **generator** next to it and give it fuel before the night. On 8 coal the generator fills a base in about 10 seconds. Open Modular Turrets' own upgrade and addon items aren't available.

**Breaking:** a siege explosion right next to a turret destroys it and it drops. Since 0.17.7 so does a turret that melee mobs hit to pieces, with its ammo (see [Block health](#block-health)). Mobs digging through your walls can dig out a turret's base and turret (like iron blocks); use a pickaxe to move your own turret. **A broken turret loses its upgrade** (since 0.19.0): it places again as Mk I.

## Immersive Engineering

**Power basics:**

- **Getting them:** since 0.19.0 from the [Turret Bench](#turret-bench): the gun turret from **level 11** (11 Turret Parts + 40 Team Emeralds) and the Fire Turret from **level 21** (13 parts + 80 Team Emeralds), the levels where their kits first dropped from bags (Tiers 3 and 5 since 0.17.4). Casull cartridges drop from Tier 3 and barrels of ethanol from Tier 5, and since 0.19.8 they're these turrets' only ammo (see [One ammo per turret](#one-ammo-per-turret) and [Loot bags](loot-bags.md#whats-inside)). Both can be upgraded to Mk II and Mk III.
- **Power:** the Gun turret and Fire Turret kits come with a **generator**: place it next to the turret and give it furnace fuel. Bags no longer give wire coils or other IE parts.
- **Redstone:** IE turrets fire **only while they get a redstone signal**. Since 0.12.2 their kits have **no lever**: put a lever (cobblestone + stick), a redstone torch or a block of redstone next to the turret. Chat reminds you when you build one at the bench. Keep redstone dust away from the mobs' path: Defusers break dust they walk over.
- **Safe from IE blasts:** your high-explosive revolver shots never destroy an IE turret (gun turrets fired high-explosive rounds too before 0.19.8). Siege mobs' blasts still do.
- **Damage (measured on one target):** the gun turret does about **17 a second** with Casull rounds, its only ammo since 0.19.8 (about 8.5 a cartridge, so a kit's 64 last a while). The Fire Turret does about **21 a second** since 0.17.6 (about 4.7 before): a siege mob it sprays takes **4.5 times the fire damage** for the next 10 seconds, and its spray hits every mob in its cone. Its kit's barrel of ethanol (about 86 seconds of spray) does about 1,800 damage to one mob. Your own Chemical Thrower isn't boosted, and its fire gets nothing from [Sharpened](crystal.md#player-upgrades) either. The team upgrade [Calibration](crystal.md#turret-upgrades) (since 0.20.2) adds up to 15%: about 19 a second for the gun turret and 24 for the Fire Turret, both measured at level 5.
- **Range:** 16 blocks for the gun turret and 8 for the Fire Turret. Since 0.21.2 the team upgrade [Long barrels](crystal.md#turret-upgrades) makes that 18, then 20, and 9, then 10, for turrets you've already placed too. The real reach can be up to a block more or less, depending on the side of the turret the mob is on. The gun turret hits about as hard at 20 blocks as up close; the Fire Turret does about two thirds of its damage at 10. **Past 16 and 8 blocks the barrel may not turn towards the mob on your screen, but the shots still hit.**
- **Ammo:** since 0.21.2 the team upgrade [Efficient loaders](crystal.md#turret-upgrades) lets up to 30% of both turrets' shots use none.
- **Fire Turret:** one you place comes with **ignite already switched on**. Its kit has a barrel of ethanol and a fluid pipe for the fuel. **In rain its spray nearly goes out**, so on the [thunder moon](chud-nights.md#thunder-moon) (20-02, a storm all night) lean on your other turrets.
- **Spent cartridges:** empty casings from gun turrets near players or the crystal are deleted automatically.

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Gun Turret (`immersiveengineering:turret_gun`) | Fires Casull cartridges at hostile mobs it can see within 16 blocks (18 or 20 with [Long barrels](crystal.md#turret-upgrades), since 0.21.2; only Casull since 0.19.8; before, any IE cartridge) | 64 IF/t idle, +32 firing; redstone; Casull cartridges | Place (2 tall, you own it) → generator with fuel next to it → redstone signal (lever, redstone torch or block of redstone) → load Casull → targets in GUI | Animals, Players and Neutrals off: turn on **Neutrals** if a modded mob is ignored. Hits players in the line of fire (unverified). Fire rate (unverified). | Soul sand or cobwebs 8–16 blocks out |
| Fire Turret (`immersiveengineering:turret_chem`; the block-info box calls a placed one "Chemthrower Turret") | Sprays its fluid within 8 blocks (9 or 10 with [Long barrels](crystal.md#turret-upgrades), since 0.21.2); Ignite button lights flammables | As gun turret; 4,000 mB tank | As gun turret, fill with ethanol (the kit's barrel), its only fuel since 0.19.8 (before, biodiesel and creosote went in too); Ignite is already on | Short range; fire spreads to wood; blazes, ghasts and bosses are fire-immune; fluid per shot (unverified) | Magma floor; water moat for cleanup |

## Traps

**There are no trap kits any more** (since 0.12.2): traps come as loose **trap supplies** in bags (see [Loot bags](loot-bags.md#whats-inside)). **Defusers** (see [Mobs](mobs.md)) take apart traps within 2 blocks of their path to the crystal, one at a time, so traps set away from the mobs' route last longer.

| Trap supply | How to use it |
|---|---|
| Bamboo spikes (4–8 at Tier 1, up to 8–16 at Tier 10) | See [Bamboo spikes](#bamboo-spikes) |
| Cactus (Tiers 1–2, comes with sand) | Place the sand, then the cactus on it: it hurts anything that walks into it. Since 0.12.5 it only drops at Tiers 1–2. A cactus trap from before 0.17.5 counts as natural: defusers and blasts leave it be until you replace it |
| Big dripleaf (Tiers 1–3) | Tilts and drops whatever stands on it |
| Pointed dripstone, cobwebs, magma, soul sand, lava buckets | As in vanilla |

The Cactus and spike kits went in 0.12.2; the Dispenser trap, TNT trap, Slowing floor and Lava trap kits in 0.11.0. TNT now drops as ammo (Tiers 2–6).

Your own traps never damage the crystal (see [Crystal](crystal.md)). SecurityCraft (land mines, claymores, Bouncing Betties, Sentries, the IMS) is no longer in the game.

## Supplementaries

### Bamboo spikes

**Bamboo spikes** are a trap supply in bags at every tier, in three kinds since 0.13.0: plain, **poison** (from Tier 2) and **harming II** (from Tier 3), split evenly. Plain and poison spikes come 4–8 at Tiers 1–2, 5–10 at 3–4, 6–12 at 5–6, 7–14 at 7–8 and 8–16 at 9–10; harming spikes do about twice the damage and come in half the amount. (From 0.12.2 to 0.12.5 only plain spikes dropped.)

- They **slow and hurt anything that walks on them, players too**, unless you sneak (or are in creative).
- Tipped spikes (poison, harming) **never run out**.
- **Undead siege mobs** (zombies, skeletons…) take Poison and Harming damage like living mobs, from spikes, potions or arrows. Other undead (and players) work as in vanilla.
- **Measured** on a caged siege zombie: plain spikes about 5 damage per second, poison spikes 5 plus the poison, harming spikes about 10.
- **Defusers** can remove them.
- Combo ideas: a spike strip in front of a wall, where mobs stop; under a choke point covered by a turret.

### Other Supplementaries items


| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Cannon (`supplementaries:cannon`; kit with 16 cannonballs and 16 gunpowder from the [Turret Bench](#turret-bench), 8 parts + 40 Team Emeralds from level 11; before 0.19.0 from bags at Tiers 3–7) | Shoots cannonballs only since 0.19.8 (before: anything, TNT, bombs, potions too) | Gunpowder as its charge (1 per power level per shot) | Shift-click or Maneuver to aim with a trajectory preview; fire with flint and steel, a gunpowder trail or redstone (2 s fuse, 3 s cooldown) | Cannonballs damage your base | Turn Table to sweep; clock for fixed fire |
| Bomb / Blue Bomb (`bomb`, `bomb_blue`; ammo drops from Tier 4) | Contact blast, radius 2 / radius 3 + 5 fiery baby bombs | — | Throw (cannons don't fire them since 0.19.8) | Breaks only fragile blocks; blue bomb timing and dispenser use (unverified) | Into mobs held by soul sand |
| Spring Launcher (`spring_launcher`; 2 at a time, 1% of a supplies roll at every tier since 0.13.0; Defusers take it apart) | Powered: flings entities on it; also relaunches anything falling 5+ blocks onto it | Redstone | On a choke point, triggered by plate or tripwire | Moves entities only | Launch into lava or dripstone |

## Under water (flood moons)

On a [flood moon](chud-nights.md#flood-moon) (since 0.16.0; since 0.19.1 on level 30's 2nd night, 30-02) and in campaign wave 8 your whole base is under water while the sea is up. Every mob swims, so **walls, moats and pits don't hold anyone**. You can breathe and, since 0.17.3, see under water (Night Vision), so you can spot mobs coming from far off even if your shots don't reach them. Measured on a test server, the same thing in a test sea and in the air next to it:

**Shots fly much shorter.** Distance flown in 0.75 seconds at the same launch speed:

| Projectile | Under water | In air |
|---|---|---|
| Arrow | 5 blocks | 22 blocks |
| IE revolver shot | 5 | 28 |
| Supplementaries cannonball | 5 | 25 |
| Slingshot | 5 | 26 |
| IE railgun shot | 9 | 28 |
| IE chemical thrower | 9 | 24 |
| Snowball | 10 | 27 |
| Open Modular Turrets shots (potato, arrow, bullet, disposable, rocket, plasma) | 10 | 23 |
| Trident (thrown) | 16 | 28 |
| Small fireball | 14 | 26–30 |
| Wind charge | 30 | 30 |
| Open Modular Turrets grenade (a lob) | 3 | 4 |

- **The trident is the best ranged weapon under water**, and the wind charge isn't slowed at all. Tridents come in bag gear from Tier 5 (see [Gear in bags](loot-bags.md#gear-in-bags)).
- **Turrets still fire:** a potato cannon and a crossbow turret each did 40 damage in 20 seconds (2 per second) to a target 8 blocks away in the sea (measured before 0.17.6 made the crossbow turret hit harder; not measured again under water). But their shots fly about 2.4 times shorter, so their real reach is much less than the 15 blocks they have in air (17 or 19 with [Long sight](crystal.md#turret-upgrades), not tested under water). Since 0.16.7 flood moon mobs come up from the sea floor in the red spawn ring, like a normal night's, so turrets shoot them once they've crossed the ring's inner edge.
- **Torches and redstone dust stay in place** for the whole flood (since 0.21.7; before, the water often washed them away during the night), so put up lights and wire your turrets before the sea rises. A torch you put up under water washes away.

**Explosions break no blocks** under water: TNT broke 0 of 3 stone blocks in water against 2–3 in air, and a siege creeper 0 of 3 cobblestone against 3. They still hurt about as much (TNT: 34 damage in water, 30 in air). So bombers can't blow holes in your walls on a flood moon, and neither can your own TNT or cannons.

**Fire and lava don't work:** a burning mob is put out at once, and you can't set fire in water (flint and steel, fire charges, the chemical thrower's flame). Lava poured into the sea turns to obsidian, and lava already in your base turns to obsidian (flowing lava to cobblestone) when the sea rises, for good.

**Traps:**

- **Cactus** and **bamboo spikes** work as usual: 5 and 15 damage in 3 seconds to a mob standing on them, the same as in air.
- **Pointed dripstone** dropped on mobs does nothing: the water breaks its fall.
- Magma, sweet berry bushes and cobwebs weren't measured properly under water.

## Cross-mod gotchas

1. **Friendly fire:** bamboo spikes (unless you sneak), cactus, TNT, lava, cannonballs, IE HE and Dragon's Breath ammo and bare IE wire all hurt players.
2. **Owner settings:** IE turrets answer only to their owner.
3. **Self-griefing:** TNT, bombs, IE HE ammo and Supplementaries cannonballs break blocks; lava sets wood on fire.
4. **Modded mob classes:** IE turrets need **Neutrals** on for non-Enemy mobs. Check each wave mob before trusting automation.
