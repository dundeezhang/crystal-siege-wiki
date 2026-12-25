**Defenses last until something breaks them.** Spikes and traps don't wear out, and turrets have no upkeep except fuel and ammo: only mobs and explosions destroy them. A nearby blast wrecks them (see [Explosions and defenses](#explosions-and-defenses)), a crowd of melee mobs can hit them to pieces (see [Block health](#block-health)), and **Defusers** (see [Mobs](mobs.md)) take traps apart.

Walls, traps and ammo come from loot bags (see [Loot bags](loot-bags.md)). **Turrets come from your [Turret Bench](#turret-bench):** bags give **Turret Parts**, and the bench turns them, with a few Team Emeralds, into a **turret kit** with everything needed to use it at once: its ammo and a generator. **You bring two things:** fuel for the generator (coal from bags or other furnace fuel), and for a Gun or Fire Turret a **redstone signal** (a lever, a redstone torch or a block of redstone; see [Immersive Engineering](#immersive-engineering)). Each turret takes only one ammo (see [One ammo per turret](#one-ammo-per-turret)).

**Watch for Jammers** (see [Mobs](mobs.md)): while one is alive, turrets, tesla coils, pistons, dispensers and droppers cut out at random (25% of the time with one, more with several). A machine that's cut out **glows light blue** through walls while it's off. **Phantom creepers** that blow up knock out **every turret for 10 seconds** (they glow orange); hit one first, and it splits into two creepers whose blasts don't (see [Splitting mobs](mobs.md#splitting-mobs)). **Defusers** head for the crystal and take apart any trap or input device that comes within 2 blocks of them on the way (one a second; they give up on one they can't reach in 5 s), and break any **redstone dust** they walk over.

## Siege hardness

Each wall material has a **siege hardness**: how long miners take to dig it, how long a Wall Wrecker rams it, how well it stands up to explosions and how much **health** it has when melee mobs hit it (see [Block health](#block-health)). Your own mining speed is unchanged. **Siege mobs only break built blocks:** the world's own ground is off limits to them (see [Natural and built blocks](#natural-and-built-blocks)). There is one block per tier, and the tiers are letters, from **F** (dirt) up to **S** (obsidian), so they don't get mixed up with bag tiers. Blueprints and Fill Balls show the letter in their tooltip, and `/tiers` lists them in game.

| Tier | Block | Siege hardness | Health | Miner dig time | Wall Wrecker ram time | Survives an explosion |
|---|---|---|---|---|---|---|
| **F** | Dirt | 0.5 | 15 | under 1 s | under 1 s | never |
| **E** | Oak (planks and logs) | 2 | 60 | ≈ 3 s | 1.5 s | never |
| **D** | Cobblestone | 3 | 90 | ≈ 4.5 s | 2 s | never |
| **C** | **Bricks** (the red ones) | 4.5 | 135 | ≈ 7 s | 2.75 s | 20% |
| **B** | **White concrete** | 7 | 210 | ≈ 10.5 s | 4 s | 50% |
| **A** | **Deepslate** (and deepslate bricks) | 11 | 330 | ≈ 16.5 s | 6 s | 75% |
| **S** | Obsidian | 50 | 1,500 (Elites only) | Elite miners only | 10 s (Elite Wreckers only) | always, except the 2-block core of an elite bomber's blast (3 blocks for the elite phantom creeper, whose blast also breaks every tiered block it reaches) |

**With the team upgrade [Rebar](crystal.md#wall-upgrades)** miners need longer for every block players built. Seconds a Digger or an inquisitor needs for one block at each level:

| Block | None | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Dirt | 0.8 | 0.8 | 0.8 | 0.9 | 0.9 |
| Oak | 3.0 | 3.2 | 3.3 | 3.5 | 3.6 |
| Cobblestone | 4.5 | 4.7 | 5.0 | 5.2 | 5.4 |
| Bricks | 6.8 | 7.1 | 7.4 | 7.8 | 8.1 |
| White concrete | 10.5 | 11.0 | 11.6 | 12.1 | 12.6 |
| Deepslate | 16.5 | 17.3 | 18.2 | 19.0 | 19.8 |

Tunnelers dig 1.5 times as fast as that and Elite Diggers and inquisitors twice as fast (obsidian: 37.5 seconds, 45 with Rebar 4). Rebar does nothing against Wall Wreckers and explosions, or for natural ground and blocks that mobs placed.

**The first time you get bricks or better** (from a bag, a trader or anywhere), chat tells you how strong it is, once per material: "White Concrete: B-tier material, stronger than bricks, half of all blasts leave it standing."

Other blocks:

- Stairs, slabs and walls count as their material wherever they're placed.
- **A block made from a wall block is at least as strong as what it is made of:** stone bricks and smooth stone count as bricks, polished deepslate and deepslate tiles as deepslate, mossy cobblestone, andesite, diorite and granite as cobblestone. No Blueprint uses them.
- Oak doors, fences, logs and ladders count as oak. But **any wooden door** is no barrier to melee mobs that fit through a 1×2 doorway: they break it the moment they walk into it (see [Mobs](mobs.md#intelligence)). Use iron doors; a crowd can still hit one down like any block (90 health, the same as cobblestone).
- Stone counts as C, like bricks, and deepslate deep underground as A. That only matters for stone you placed, for tunnelers (the only mobs that dig natural ground) and for your own explosives.
- Any other block uses its normal hardness.

**Explosions:** most broken blocks are deleted and some drop as items, **each with a chance of 1 in the blast's power**: about a third for a creeper (3), 38% for a demoman (2.6), a quarter for TNT (4) and a fifth for an elite creeper (5). A siege mob's blast only breaks built blocks, so it leaves no crater in the ground, and under water no blast breaks any (see [Under water](#under-water-flood-moons)). Fire goes out like normal fire after a few seconds. **Defense blocks always drop** when a blast or a crowd destroys them, with what's inside: turrets, bamboo spikes, cactus and big dripleaf. Pick them up quickly: items on the ground are destroyed by the next explosion, fire or lava. **IE turrets are safe from IE cartridge blasts:** your high-explosive revolver shots never destroy one. **Loot bags on the ground can't be destroyed and never despawn.**

**Builders cover your hazards:** Lumberjacks (with oak planks), plunderers and engineers (with cobblestone) cover lava, fire, lit campfires and 3+ block drops on their path while their 32 blocks (64 for an Elite) last, so a lava moat or pit only stops a builder that has used up its blocks. In tests they crossed a 4-wide lava moat and a 4-wide, 3-deep pit. **An engineer that already has a clear shot at the crystal within 12 blocks stops and shoots instead** (see [Engineers](mobs.md#engineers)), so a moat close to the crystal doesn't keep it out of range: walls that block its shot do.

**Repairs:** during the fight a [Repair Trowel](#repair-trowel) mends blocks mobs have cracked. By day the same trowel puts back what they broke ([Dawn rebuild](#dawn-rebuild)), Fill Balls patch holes, tunnels and craters, and Blueprints drop a finished wall or tower in one click (see [Loot bags](loot-bags.md#building-items)).

### Block health

**Melee mobs break walls by hitting them.** When a wall holds up a zombie, spider, vindicator or other melee mob for 1.5 seconds, it starts hitting the wall, and every built block has **health**: 30 for each point of siege hardness (the table above). Which mobs do it, and how they choose a block, is on [Mobs hitting walls](mobs.md#mobs-hitting-walls). The team upgrade [Masonry](crystal.md#wall-upgrades) gives every built block up to 40% more; the numbers here are without it unless they say so.

- **Weak blocks have 15**, whatever they're made of: glass and panes, fences and fence gates, wooden doors and trapdoors, wool, carpets, leaves, ladders and scaffolding. **Iron doors, iron trapdoors and iron bars have 90.**
- **Other blocks** (machines, turrets, mod blocks): 30 for each point of their normal hardness, at most 1,500. An [Emerald Farm](#emerald-farm) has 150.
- **Never:** bedrock and other unbreakable blocks, anything in the 5×5×3 space around the crystal, and natural blocks (see [Natural and built blocks](#natural-and-built-blocks)).
- **A hit** does half the mob's attack damage, once a second. Elites hit twice as hard, and a mob's weapon and Strength count. A plain zombie (3 damage) does 1.5 a hit, so 60 hits, a minute, for one cobblestone block.
- **Healing:** a block no mob has hit for **15 seconds** is whole again (12, then 10 with the team upgrade [Quick set](crystal.md#wall-upgrades)). Every damaged block heals at dawn and at the end of a campaign wave, and a server restart heals every wall.
- **You can see it:** a damaged block shows growing cracks to everyone within 32 blocks, and looking at it from within 6 blocks shows its health above your hotbar ("Cobblestone 61/90"). Each hit plays the block's hit sound (wood bangs, iron clangs).
- **A block hit to pieces doesn't drop.** Defense blocks do, with whatever was inside.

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

**With [Masonry](crystal.md#wall-upgrades)**, a block's health at each level:

| Block | None | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Dirt and weak blocks (glass, fences, wooden doors …) | 15 | 16 | 17 | 19 | 20 | 21 |
| Oak | 60 | 65 | 70 | 74 | 79 | 84 |
| Cobblestone, iron doors and bars | 90 | 97 | 104 | 112 | 119 | 126 |
| Bricks | 135 | 146 | 157 | 167 | 178 | 189 |
| White concrete | 210 | 227 | 244 | 260 | 277 | 294 |
| Deepslate | 330 | 356 | 383 | 409 | 436 | 462 |
| Obsidian (Elites only) | 1,500 | 1,620 | 1,740 | 1,860 | 1,980 | 2,100 |

A wall lasts longer by the same share: at Masonry 5 a 1×2 cobblestone hole takes 4 zombies 42 seconds instead of 30. That makes a wall almost as strong as the next material up. **It does nothing against miners, tunnelers, Wall Wreckers and blasts.** [Rebar](crystal.md#wall-upgrades) slows miners and tunnelers down.

**What it means for your base:** a crowd gathers on the weakest, most damaged spot of a wall, so a wall is as strong as its weakest stretch. Kill the crowd at the wall or patch the damaged spot. In our simulations of late Chud Nights with 4 players (no traps, turrets, repairs or upgrades), a cobblestone wall opened after 1 to 3.5 minutes, bricks only on the hardest night, and white concrete and deepslate held. In campaign wave 10 everything except deepslate opened within about a minute. Miners, tunnelers, Wall Wreckers and bombers are still faster through a wall than a crowd.

### Repair Trowel

**Everyone has a Repair Trowel** to mend wall blocks mobs have cracked, during the fight.

- **Getting one:** everyone gets one at the start of a game, or the first time they join a running one. Every trader sells another for **160 Team Emeralds**, and **3% of Wave Bags** and **6% of Elite Bags** hold one. A plain iron shovel doesn't repair.
- **Using it:** right-click, or hold right-click, on a **block you built that mobs have damaged** (one with cracks). Each use gives back **2.5% of the block's full health** (cobblestone: +2.25 of 90; deepslate: +8.25 of 330), never past whole. It mends an [Emerald Farm](#emerald-farm) too. The team upgrade [Steady hands](crystal.md#wall-upgrades) makes that **3%, then 3.5%**, for every trowel you already have too. **One use every half second** per player; holding right-click gives one about every 0.6 seconds.
- **You see it:** above your hotbar the block's new health shows in **green** ("Cobblestone 58/90 +2.3", and "(repaired)" when it's whole), with a few green sparkles.
- **Uses:** a trowel has **250**; each repair costs one, and the last one breaks it. **It does nothing and costs nothing** on a block that isn't damaged (by day it puts back broken blocks instead). It hits like a fist; hitting a mob with it costs 2 uses.
- **A repair isn't a hit:** the block still heals completely 15 seconds (less with [Quick set](crystal.md#wall-upgrades)) after the last **mob** hit. A crowd may move to another block once you've repaired theirs.

**How much it helps** (from our simulations, without team upgrades): one player repairing gives back 4.5 health a second on cobblestone, about what **3 zombies** take off it. So a repairer slows a crowd down but doesn't stop it on cobblestone. On better blocks the repair is bigger (it's a share of the block's health), and one repairer keeps a bricks or white concrete hole closed against 4 zombies, until the trowel's uses run out. One crowd of 4 on a 1×2 hole, one player repairing it full time:

| Wall | Repair a second | 4 zombies | 4 husks | 4 wither skeletons | 4 Elite husks |
|---|---|---|---|---|---|
| Cobblestone (90) | 4.5 | 120 s (30 s without) | 24 s (15 s) | 16 s (11 s) | 9 s (8 s) |
| Bricks (135) | 6.75 | holds (45 s) | 51 s (23 s) | 29 s (17 s) | 16 s (11 s) |
| White concrete (210) | 10.5 | holds (70 s) | 280 s (35 s) | 76 s (26 s) | 31 s (18 s) |

**With the [wall upgrades](crystal.md#wall-upgrades)** a repairer can hold a cobblestone hole against 4 zombies. Masonry helps here too, because a use gives back a share of a bigger block. The same hole in cobblestone, one player repairing it full time:

| Upgrades (Team Emeralds in all) | Health | Repair a second | 4 zombies | 4 husks | 4 wither skeletons | 4 Elite husks |
|---|---|---|---|---|---|---|
| None | 90 | 4.5 | 120 s | 24 s | 16 s | 9 s |
| Steady hands 1 and Masonry 1 (2,800) | 97 | 5.8 | about 18 min | 31 s | 19 s | 11 s |
| Steady hands 2 (4,800) | 90 | 6.3 | holds | 32 s | 19 s | 10 s |
| Masonry 5 (20,000) | 126 | 6.3 | holds | 44 s | 26 s | 14 s |
| Steady hands 2 and Masonry 5 (24,800) | 126 | 8.8 | holds | 79 s | 35 s | 17 s |

- **Both tables count a use every half second,** the fastest there is. Just holding right-click is about a sixth slower. On cobblestone, 4 zombies then still get through in the end with Steady hands 2 or Masonry 5 alone, but not with both.
- **"Holds" lasts as long as the trowel does:** repairing full time uses one up in about 2.5 to 3.5 minutes.

**Don't stop shooting to repair.** On a simulated level 25 night with 4 players behind cobblestone, the crystal took no damage with all four fighting, and nearly 3 times its health over the night with one of them repairing instead. A **spare** player repairing did help: a wall that opened 6 times that night with nobody repairing didn't open at all, though it took more than one trowel.

### Dawn rebuild

Mobs break your walls at night. By day, **hold your Repair Trowel** and the missing blocks show as small glowing blocks (the nearest 64 within 24 blocks): **green** if you carry the block, **red** if you don't.

- **Right-click** puts the nearest 4 back (within 12 blocks) for one use of the trowel. **Sneak + right-click** puts back everything you can pay for, wherever it is, for one use per 4 blocks.
- Every block comes out of your inventory, turned the way it stood. A turret or dispenser that a blast or a crowd broke lies there as an item, so pick it up first.
- It doesn't work during a Chud Night or a campaign wave, and never in the red ring or around the crystal.
- The game remembers up to 4,096 blocks for 3 nights. A spot is forgotten once a block stands there. Emerald Farms and blocks that burned aren't remembered.

### Natural and built blocks

Siege mobs only break what was **built**; the world's own blocks are **natural** and off limits to them, like bedrock. Tunnelers are the one exception: they still dig through natural ground. The full lists are on [What mobs can break](mobs.md#what-mobs-can-break).

- **Everything you place is built**, whatever it is (dirt and stone too), and so are Blueprint and Fill Ball blocks, every block a mob places, sand and gravel you placed, also after they fall, and stone, cobblestone and obsidian made from lava and water. Crafted blocks (planks, cobblestone, bricks, concrete, glass and so on) are always built.
- **Bombers leave no craters** in natural ground, and Diggers, inquisitors and Wall Wreckers walk round or climb natural hills instead of digging through them.
- In a world from before the game kept track of who placed what, an old dirt, stone or cactus block can count as natural, so mobs leave it alone. Break it and place it again to make it count as built.

### Explosions and defenses

A creeper, demoman or ghast blast **wrecks every defense within its reach**, and any defense standing on or attached to a block the blast blows away. Wrecked defenses drop (an [Emerald Farm](#emerald-farm) doesn't: a blast takes a third of its HP, and once broken it's gone).

| Blast | Wrecks defenses within |
|---|---|
| Creeper | about 2 blocks |
| Elite creeper | about 4 blocks |
| Phantom creeper | about 4 blocks |
| Elite phantom creeper | about 5 blocks |
| Phantom creeper copy (after a hit) | about 2 blocks (an Elite's copies about 4) |
| Demoman | about 2 blocks |
| Elite demoman | about 2.5 blocks |
| Ghast fireball | under 1 block (a direct hit) |
| Elite ghast fireball | about 2 blocks |

## Emerald Farm

**Emerald Farms earn your team Team Emeralds every Chud Night, and some mobs go for them.** A farm is a planter whose crystals grow until the next payment; it looks torn when it's hurt. Without the server resource pack it's a glowing green block with a small emerald block floating over it.

- **Getting one:** every trader sells it for **320 Team Emeralds**, in the bottom row left of the [Repair Trowel](#repair-trowel). It never sells out. The offer shows how many your team has placed and at which level the next one opens. An ordinary froglight doesn't work as one.
- **What it earns:** **80 Team Emeralds a Chud Night** for the whole team, so it has paid for itself after 4 nights. The first 40 come once it has stood 3:45 of the night, the other 40 after another 3:45, which is 45 seconds before dawn. They go straight into your team's balance, with one chat line for all your farms, and what's paid stays yours if you lose the night afterwards. The label over the farm counts down to the next payment. In a short game a farm pays 1.67 times as much a night.
- **It earns nothing by day or in a campaign wave,** and moons don't double it. Time that's skipped or paused doesn't count, and the count starts over each night. You can place a farm during the night, but to get both payments it has to stand within the night's first 45 seconds.

**How many your whole team can have:**

| Level | 1–10 | 11–20 | 21–30 | 31–40 | 41–50 |
|---|---|---|---|---|---|
| Emerald Farms | 1 | 2 | 3 | 4 | 5 |

**Where it can stand:** **6 to 16 blocks from the crystal**, at most 3 blocks above or below the crystal's level, with **open sky above it** (water over it is fine, so a flood moon doesn't stop it). If the spot is wrong or your team has all its farms, chat says why and you keep the item. Build a roof over a farm later and it stops earning; its label says "Needs open sky".

**Mobs attack it:**

- **About 1 in 5 of the melee goons on foot** (zombies, husks, spiders and the like) goes for a farm instead of the crystal, **at most 3 at each farm**. Green sparks over a mob's head show that it's after one.
- They hit it once a second, like a wall, and break through walls in their way as usual. When the farm breaks they go on to another farm or to the crystal. One that hasn't managed to hit a farm for 45 seconds gives up and goes for the crystal. If you or a trader come close they turn on you, like any mob.
- **Every hit on a farm also hurts the crystal, half as much as the same hit on the crystal would.** That is as much HP as the farm itself loses: a farm that mobs hit from full to broken costs the crystal about 150 HP too (less with [Plating](crystal.md#crystal-upgrades)). So a farm is no decoy. The crystal counts as under attack while it happens, so it stops regenerating.
- Chat warns you when mobs start on a farm, and says on which side of the crystal it is.
- **Mobs don't go for farms in campaign waves.**

**Its health:** **150 HP**, a little more than a brick block. Three zombies need about 34 seconds. It works like [block health](#block-health): cracks, "Emerald Farm 95/150" above your hotbar when you look at it, whole again 15 seconds after the last hit (sooner with [Quick set](crystal.md#wall-upgrades)), and the [Repair Trowel](#repair-trowel) mends it.

| [Masonry](crystal.md#wall-upgrades) level | None | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Emerald Farm HP | 150 | 162 | 174 | 186 | 198 | 210 |

- **A mob that digs can dig it out** like any block you built: a Digger needs about 7.5 seconds, or 9 with [Rebar](crystal.md#wall-upgrades) 4.
- **A blast takes a third of its HP** instead of breaking it at once. Pistons can't move it.
- **If mobs or blasts break it, it's gone:** no item and no emeralds back. Chat says what destroyed it.
- **To move it, break it by day:** you get the item back. During a Chud Night or a campaign wave you can't take it down.
- **A new game removes every farm** you've placed.

**Is it worth it?** If you defend it, yes. A team that wins every night and always has all its farms standing earns 11 to 20% more, about 36,000 Team Emeralds more before wave 10 (five farms cost 1,600). In our simulations of Chud Nights (not real games), a team that shot the mobs at its farms like any others lost about as much crystal HP as without farms, and hardly ever lost a farm. A team that left them alone lost more, up to 1.4 times the crystal's HP in a late night, which loses the night. So place farms where you can see and shoot at them, inside your walls but not under a roof.

## Turret Bench

**Turrets come only from the Turret Bench:** no bag or trader gives a finished one.

- **Your bench:** everyone gets a **Turret Bench** at the start of a game, or the first time they join a running one. **Any fletching table works as one** (with the server resource pack it looks like one too), and every trader sells another for **400 Team Emeralds** in its bottom row; it never sells out. You also start with the parts and Team Emeralds for your first Crossbow turret.
- **Turret Parts** come from bags: 2 parts in 30% of Goon Bags, 4 in 25% of Wave Bags, 6 in 50% of Elite Bags and 16 in 90% of Boss Bags (see [Loot bags](loot-bags.md#turret-parts)). They're gold-named "Turret Parts"; a plain Iron Mechanical Component doesn't count.
- **Building:** place the bench and right-click it. Each of the three turrets shows its price; point at one to see what's in its kit, its ammo and what its upgrades cost, and click to build it. The parts come out of your inventory, the Team Emeralds out of the team's balance, and the kit goes into your inventory. Chat tells everyone what was built and how many Team Emeralds are left. Short of parts or emeralds, nothing is taken. A click or a shift-click builds one turret, a double-click two.
- **How many turrets your ammo feeds:** each turret's text also says what the team carries: "Your team carries 1,395 Casull cartridges: that feeds 3 of these for a night (465 each, at any mark)." It counts what online players have on them, not chests. **Look at it before you build another turret:** one without ammo does nothing.
- **Team upgrades from the bench:** the button "Team upgrades: Turrets" shows the team's level in Calibration, Long range and Efficient loaders and opens the [Team upgrades](crystal.md#turret-upgrades) page. During a campaign wave it doesn't open and says why.

| Turret | Cost | Opens at | Upgrade to Mk II, Mk III | What the kit holds |
|---|---|---|---|---|
| **Crossbow turret** | 8 Turret Parts + 10 Team Emeralds | level 1 | 3, then 4 parts | A base, the turret, 64 arrows, a generator |
| **Gun turret** | 11 Turret Parts + 40 Team Emeralds | level 11 | 4, then 6 parts | The turret, 64 Casull cartridges, a generator |
| **Fire Turret** | 13 Turret Parts + 80 Team Emeralds | level 21 | 5, then 7 parts | The turret, a barrel of ethanol, a fluid pipe, a generator |

Until its level a turret shows as a chalk drawing with a lock: "Unlocks at level 11 (the team is on level 4)". Gun and Fire Turrets have **no lever** in their kit: chat reminds you when you build one.

**Two names:** the block-info box at the top of the screen calls a placed Fire Turret "Chemthrower Turret"; the line above your hotbar says Fire Turret. Your handheld **Chemical Thrower** is a different item.

**The Cannon can't be built any more.** One you still have works as before: cannonballs only, gunpowder as its charge, no marks. Traders sell cannonballs from Tier 3 to 10.

### Upgrading turrets

**Hold Turret Parts and sneak + right-click (shift + right-click) a placed turret** to upgrade it: **Mk I → Mk II → Mk III**, each step **+35% damage** on siege mobs (Mk II ×1.35, Mk III about ×1.82). It takes only parts, as many as the table above says. The bench's button "Upgrading placed turrets" lists them too.

- **Look at a turret** to see its mark, damage, next upgrade, ammo and power above the hotbar: "Gun turret Mk II · damage ×1.35 · Mk III: 6 Parts · 48 cartridges · power 74%".
- **If it can't shoot, the same line says why and what to do:** "NO AMMO: it needs Casull cartridges", "NO POWER", "NEEDS A REDSTONE SIGNAL", "NOT LIT", "JAMMED: kill the Jammer", "OUTSIDE THE RED RING", "TOO HIGH" and so on.
- **The damage shown counts the team upgrade [Calibration](crystal.md#turret-upgrades) too:** a Mk I turret with Calibration 1 reads "damage ×1.03", a Mk III one with Calibration 5 "damage ×2.10". Once the team has [Long range](crystal.md#turret-upgrades), the line also gives the turret's range.
- **A mark stays with the turret.** Break it with a pickaxe, or let a blast or a crowd knock it loose, and the item keeps its mark for the next place you put it. But mobs that dig, Wall Wreckers and Elite brutes destroy a turret without a drop, and its mark with it.
- **Upgrade or build another?** For damage it's about the same: a mark never gives more damage per part than another turret of the same kind. An upgraded turret saves ammo, power and room.

### Focus

From level 26 a **Mk III** turret can take a **focus**, one at a time. Sneak + right-click it with Turret Parts and pick one:

| Focus | From level | What it does |
|---|---|---|
| **Hunter** | 26 | ×1.5 damage to elites and bosses, ×0.9 to the rest |
| **Sweeper** | 31 | ×1.2 damage to normal mobs, ×0.8 to elites and bosses |
| **Saver** | 36 | 35% of its shots use no ammo |

It costs 6 parts for a Crossbow turret, 8 for a Gun turret and 10 for a Fire Turret, and the same again to change it. Like a mark, it stays with the turret when you move it.

### One ammo per turret

**Every turret takes exactly one kind of ammo:**

| Turret | Its ammo | Refused |
|---|---|---|
| **Crossbow turret** | Plain arrows in the base | Tipped and spectral arrows (their effect would be lost) and anything else |
| **Gun turret** | Casull cartridges | Armor-piercing, buckshot, high-explosive, silver, dragon's breath, flare and every other cartridge |
| **Fire Turret** | Ethanol | Biodiesel, creosote, plant oil, water, lava and every other fluid |

- **Wrong ammo doesn't go in**, whichever way you try: hoppers and pipes keep it, and a bucket isn't emptied into the Fire Turret. Put in by hand, it goes straight back into your inventory, with a line above your hotbar that says which ammo the turret takes.
- **Turrets that already hold other ammo** never fire it. It's taken out and kept for you inside the turret, and **the next player who right-clicks the turret gets it back**. A wrong fluid comes back as a barrel holding exactly that much.
- **Your own weapons keep every ammo.** The revolver fires every cartridge and the Chemical Thrower burns biodiesel too, so armor-piercing, buckshot, high-explosive and dragon's breath cartridges and biodiesel from bags are for you; bombs are thrown and TNT placed.
- **Your bow and your Crossbow turrets share arrows, your revolver and your Gun turrets share Casull,** so keep some for both. Tipped and spectral arrows are for your bow only.
- **Crossbow bolts** from an older game turn into arrows, one for one.

**How far your ammo goes:** a turret that shoots for half of a night uses 137 arrows, 465 Casull cartridges or 2.7 barrels of ethanol. By the loot plan a night's bags for a team of 4 feed about 8 Crossbow turrets, 2 Gun turrets and 6 Fire Turrets at Tier 5, and about 13, 3 and 11 at Tier 10. So Casull runs out first. With all five levels of the team upgrade [Efficient loaders](crystal.md#turret-upgrades) it goes 1.4 times as far. Bags give arrows at every tier, Casull from Tier 3 and ethanol from Tier 5, and [traders](loot-bags.md#team-emeralds-and-traders) sell them too.

## Turrets

Defenses that fire on their own, from the [Turret Bench](#turret-bench) only. They can't be crafted. The Gun and Fire Turrets have their own section, [Immersive Engineering](#immersive-engineering).

| | Crossbow turret |
|---|---|
| Range | 15 blocks; 17, then 19 with the team upgrade [Long range](crystal.md#turret-upgrades) |
| Attack | 10 damage an arrow, a shot every 1.7 s. You can't pick its shots up |
| Damage per second (measured) | about 4.5; up to 15% more with the team upgrade [Calibration](crystal.md#turret-upgrades) |
| Ammo | Plain arrows in the base; you can craft them too. The kit's 64 last about 109 s of shooting |
| Stopped by | Jammers (it cuts out about 25% of the time with one Jammer, more with several); a phantom creeper's blast (10 s) |

For comparison, one player with a stone sword does about 4, so **a Crossbow turret is worth about one Tier 1 player**, and a Mk III one about 1.8 times that.

**The generator** burns furnace fuel and powers the turret bases and turrets next to it. It only comes in the turret kits from the bench and with the Railgun from bags; it can't be crafted.

**Where they work:** only between the crystal and the red spawn ring, and they only aim at siege mobs there, including mobs that other siege mobs make (siamese halves, phantom creeper copies, summons). They never hurt players: a turret shot that hits a player is used up and does no damage. So don't stand between a turret and its target: in a test, a player in the way of a Crossbow turret stopped every arrow, while standing a block or two to the side made no difference.

**No limit:** every turret between the crystal and the red spawn ring fires, however many you place. The limits are your Turret Parts and your ammo.

**Setting up a Crossbow turret:** place the base, put the turret on top and the arrows in the base. The base is already set to shoot mobs only and is always on, but it starts without power: put the kit's **generator** next to it and give it fuel before the night. On 8 coal the generator fills a base in about 10 seconds. The mod's own upgrade and addon items aren't available.

**Breaking:** a siege explosion right next to a turret destroys it and it drops, and so does a turret that melee mobs hit to pieces, with its ammo (see [Block health](#block-health)). Mobs digging through your walls can dig out a turret and its base, and then nothing drops. Use a pickaxe to move your own turret; [its mark stays](#upgrading-turrets).

An old **Potato cannon** or Cannon you still have keeps working; the Potato cannon only fires potatoes you have.

## Immersive Engineering

**Power basics:**

- **Getting them:** the Gun turret and the Fire Turret come from the [Turret Bench](#turret-bench), from levels 11 and 21.
- **Power:** place the kit's **generator** next to the turret and give it furnace fuel.
- **Redstone:** they fire **only while they get a redstone signal**, and their kits have **no lever**: put a lever (cobblestone + stick), a redstone torch or a block of redstone next to the turret. Keep redstone dust away from the mobs' path: Defusers break dust they walk over.
- **Height:** they only aim at mobs from their own floor to 3 blocks up, so put them on the ground the mobs walk on: one on top of a wall never sees the mobs at its foot.
- **Safe from IE blasts:** your high-explosive revolver shots never destroy an IE turret. Siege mobs' blasts still do.
- **Damage (measured on one target):** the Gun turret does about **17 a second** (about 8.5 a cartridge). The Fire Turret does about **21 a second**: a siege mob it sprays takes **4.5 times the fire damage** for the next 10 seconds, and its spray hits every mob in its cone. A barrel of ethanol (about 86 seconds of spray) does about 1,800 damage to one mob. Your own Chemical Thrower isn't boosted, and its fire gets nothing from [Sharpened](crystal.md#player-upgrades) either. The team upgrade [Calibration](crystal.md#turret-upgrades) adds up to 15%: about 19 a second for the Gun turret and 24 for the Fire Turret, both measured at level 5.
- **Range:** 16 blocks for the Gun turret and 8 for the Fire Turret. The team upgrade [Long range](crystal.md#turret-upgrades) makes that 18, then 20, and 9, then 10, for turrets you've already placed too. The real reach can be up to a block more or less, depending on the side of the turret the mob is on. The Gun turret hits about as hard at 20 blocks as up close; the Fire Turret does about two thirds of its damage at 10. **Past 16 and 8 blocks the barrel may not turn towards the mob on your screen, but the shots still hit.**
- **Fire Turret:** one you place comes with **ignite already switched on**. **In rain its spray nearly goes out**, so on the [thunder moons](chud-nights.md#thunder-moon) (20-02 and 35-02, a storm all night) lean on your other turrets.
- **Spent cartridges:** empty casings from Gun turrets near players or the crystal are deleted automatically.

| Item (id) | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|
| Gun turret (`immersiveengineering:turret_gun`) | 64 IF/t idle, +32 firing; redstone; Casull cartridges | Place (2 tall, you own it) → generator with fuel next to it → redstone signal → load Casull → targets in its menu | Animals, Players and Neutrals off: turn on **Neutrals** if a modded mob is ignored | Soul sand or cobwebs 8–16 blocks out |
| Fire Turret (`immersiveengineering:turret_chem`) | Power and redstone as above; ethanol, 4,000 mB tank | Place → generator with fuel → redstone signal → fill with ethanol from the kit's barrel through the fluid pipe | Short range; fire spreads to wood; blazes, ghasts and bosses are fire-immune | Magma floor; water moat for cleanup |

## Traps

Traps come as loose **trap supplies** in bags (see [Loot bags](loot-bags.md#whats-inside)). **Defusers** (see [Mobs](mobs.md)) take apart traps within 2 blocks of their path to the crystal, one at a time, so traps set away from the mobs' route last longer.

| Trap supply | How to use it |
|---|---|
| Bamboo spikes (every tier) | See [Bamboo spikes](#bamboo-spikes) |
| Cactus (Tiers 1–2, comes with sand) | Place the sand, then the cactus on it: it hurts anything that walks into it |
| Big dripleaf (every tier) | Tilts and drops whatever stands on it |
| Pointed dripstone (every tier), lava buckets, magma and soul sand (from Tier 2), cobwebs (from Tier 4) | As in vanilla |

Your own traps never damage the crystal (see [Crystal](crystal.md)).

## Supplementaries

### Bamboo spikes

**Bamboo spikes** are a trap supply in bags at every tier, in three kinds: plain, **poison** (from Tier 2) and **harming II** (from Tier 3). A Goon or Wave Bag gives 6–12 plain or poison spikes at Tier 1, up to 12–25 at Tier 10; harming spikes do about twice the damage and come in about half the amount.

- They **slow and hurt anything that walks on them, players too**, unless you sneak (or are in creative).
- Tipped spikes (poison, harming) **never run out**.
- **Undead siege mobs** (zombies, skeletons…) take Poison and Harming damage like living mobs, from spikes, potions or arrows. Other undead (and players) work as in vanilla.
- **Measured** on a caged siege zombie: plain spikes about 5 damage per second, poison spikes 5 plus the poison, harming spikes about 10.
- **Defusers** can remove them.
- Combo ideas: a spike strip in front of a wall, where mobs stop; under a choke point covered by a turret.

### Other Supplementaries items

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Bomb / Blue Bomb (`bomb`, `bomb_blue`; ammo from Tier 4) | Contact blast, radius 2 / radius 3 + 5 fiery baby bombs | Nothing | Throw | Breaks only fragile blocks | Into mobs held by soul sand |
| Spring Launcher (`spring_launcher`; rare, 3 at a time in a Goon or Wave Bag; Defusers take it apart) | Powered: flings entities on it; also relaunches anything falling 5+ blocks onto it | Redstone | On a choke point, triggered by plate or tripwire | Moves entities only | Launch into lava or dripstone |
| Cannon (only one you still have) | Shoots cannonballs | Gunpowder as its charge (1 per power level per shot) | Shift-click or Maneuver to aim with a trajectory preview; fire with flint and steel, a gunpowder trail or redstone (2 s fuse, 3 s cooldown) | Cannonballs damage your base | Turn Table to sweep; clock for fixed fire |

## Under water (flood moons)

On a [flood moon](chud-nights.md#flood-moon) (30-02 and 45-02) and in campaign wave 8 your whole base is under water while the sea is up. Every mob swims, so **walls, moats and pits don't hold anyone**. You can breathe and see under water (Night Vision), so you can spot mobs coming from far off even if your shots don't reach them. Measured on a test server, the same thing in a test sea and in the air next to it:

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
| Crossbow turret shot | 10 | 23 |
| Trident (thrown) | 16 | 28 |
| Small fireball | 14 | 26–30 |
| Wind charge | 30 | 30 |

- **The trident is the best ranged weapon under water**, and the wind charge isn't slowed at all. Tridents come in bag gear from Tier 5 (see [Gear in bags](loot-bags.md#gear-in-bags)).
- **Turrets still fire,** but their shots fly about 2.4 times shorter, so their real reach is much less than in air. The mobs come up from the sea floor in the red spawn ring, so turrets shoot them once they've crossed the ring's inner edge.
- **Torches and redstone dust stay in place** for the whole flood, so put up lights and wire your turrets before the sea rises. A torch you put up under water washes away.

**Explosions break no blocks** under water: TNT broke 0 of 3 stone blocks in water against 2–3 in air, and a siege creeper 0 of 3 cobblestone against 3. They still hurt about as much (TNT: 34 damage in water, 30 in air). So bombers can't blow holes in your walls on a flood moon, and neither can your own TNT.

**Fire and lava don't work:** a burning mob is put out at once, and you can't set fire in water (flint and steel, fire charges, the Chemical Thrower's flame). Lava poured into the sea turns to obsidian, and lava already in your base turns to obsidian (flowing lava to cobblestone) when the sea rises, for good.

**Traps:**

- **Cactus** and **bamboo spikes** work as usual: 5 and 15 damage in 3 seconds to a mob standing on them, the same as in air.
- **Pointed dripstone** dropped on mobs does nothing: the water breaks its fall.
- Magma, sweet berry bushes and cobwebs weren't measured properly under water.

## Cross-mod gotchas

1. **Friendly fire:** bamboo spikes (unless you sneak), cactus, TNT, lava, IE HE and Dragon's Breath ammo and bare IE wire all hurt players.
2. **Owner settings:** IE turrets answer only to their owner.
3. **Self-griefing:** TNT, bombs and IE HE ammo break blocks; lava sets wood on fire.
4. **Modded mob classes:** IE turrets need **Neutrals** on for non-Enemy mobs. Check each wave mob before trusting automation.
