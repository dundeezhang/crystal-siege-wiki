## Classes

| Class | Goes for | Role | Elite ability |
|---|---|---|---|
| **Goon** | Crystal | Standard grunt | Summons normal copies of itself around it, with plain gear (they earn nothing) |
| **Miner** | Crystal | Digs through walls toward the crystal, about 1.5 s per point of **siege hardness** (cobblestone ≈ 4.5 s, stone bricks ≈ 7 s, deepslate bricks ≈ 10.5 s, white concrete less than that; see [Defenses](defenses.md#siege-hardness)); never obsidian. **Tunnelers** go under walls instead | Digs twice as fast and **can dig obsidian** |
| **Bomber** | Crystal | Explosions that break blocks: creepers go only for walls and the crystal (never players) and blow up on the wall that blocks them; ghasts and demomen fire at the crystal even when a wall is in the way | Bigger blasts (creeper radius 5, ghast power 3) that **break obsidian** |
| **Builder** | Crystal | Every builder bridges gaps and pillars up walls (32 cobblestone each), and each type has one extra trick (below) | Starts building almost as soon as it's stuck (normal builders wait 0.5 s), up to 64 blocks, and digs through any non-obsidian block |
| **Brute** | Crystal | Stronger, faster, tougher goons: the stat check | **Breaks doors, gates and any block weaker than stone bricks** in its path (stone bricks and anything harder by [siege hardness](defenses.md#siege-hardness) stop it) |
| **Support** | Crystal | Buffs, heals, taunts, water, trap clearing (by mob, below) | Strong thorns: hitting it in melee hurts you for 2 + 40% of your hit |
| **Hunter** | Players, Traders and Crystal Keepers within 32 blocks, else the crystal (Vexes: see below) | Fast or flying attackers that pick off players | Hunts the nearest player at any distance, 60% faster, hits slow (II) and weaken you |
| **Lurker** | Never the crystal | Backline: snipers, casters, disablers, shulkers and Merchants **stay in the spawn ring** | Cloaked: invisible 3 s, visible 2 s, and **dashes 4–6 blocks along the ring** every 1–2 s while invisible (straggler glow still shows them) |
| **Boss** | Crystal | One per campaign wave, health bar under the crystal's; hits the crystal **5× harder** | — |

Every siege mob shows only its class as its name when you look at it: "Goon", "Elite Miner", "Lurker" (Merchants and Jammers too), "Miner" (Wall Wreckers too). Bosses keep their names. Elites are 25% bigger (1.25×), have **4× health and 2× damage**, and a gold name. Since 0.12.0 an Elite gets **only its class's elite ability** from the table above.

**Fixed stats:** every non-boss mob has its own fixed health and damage. They don't change with the level or the Chud Night steps; a higher difficulty sends **more** mobs instead (see [Chud Nights](chud-nights.md)). Whether bosses have fixed stats too is unverified (see [Bosses](#bosses)).

**One look per role:** each role has a single model, so you can tell what a mob does from how it looks. Mobs have no random sizes: only Elites (1.25×) and baby zombies (zombies are the only babies) differ. Mobs wear armour only if their model can visibly show it.

**Smarter mobs:** siege mobs react almost instantly: no more standing still for seconds after hitting a wall or losing a target.

## Intelligence

Every siege mob is **dumb**, **normal** or **smart**, rolled when it spawns. The higher your level, the more smart mobs. **Elites are always smart**; bosses are always normal.

- **Dumb:** walks straight at the crystal and deals with the first thing in its way. A dumb creeper blows up on the first wall it reaches; dumb miners and wreckers dig straight ahead with no plan; spiders still climb.
- **Normal:** works as described on this page.
- **Smart:** works out the cheapest way in. A smart creeper walks around your base to a gap, or to the weakest spot nearest the crystal (dirt and wood before stone), and blows up there. It won't waste itself on obsidian, except an elite creeper (always smart), whose bigger blast breaks obsidian, so it blows that open too.

| Level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Dumb | 50% | 45% | 40% | 35% | 30% | 25% | 20% | 15% | 10% | 5% |
| Normal | 40% | 40% | 40% | 40% | 40% | 40% | 40% | 40% | 40% | 40% |
| Smart | 10% | 15% | 20% | 25% | 30% | 35% | 40% | 45% | 50% | 55% |

In a test with the crystal inside an obsidian ring with one weak spot on the far side, a dumb creeper blew up on the obsidian 7 blocks out; a smart one walked round and blew up beside the crystal.

**Planned digging:** normal and smart miners, wall wreckers and tunnelers pick the cheapest route to the crystal (by siege hardness) when they spawn and dig straight through without hesitating. They work the route out in small pieces over a few moments, so planning never slows the server. They only change plan if a player or villager distracts them, a block on their route changes (for example you swap in obsidian), or they're completely blocked. Tunnelers walk through gaps and go under walls.

**Aggro rules** (melee / ranged mobs): a mob turns on you if you hit it from within **5 / 16** blocks, or walk within **2 / 6** blocks. It stays on you until **5 seconds** pass without either of you hitting the other, or you get **8 / 24** blocks away. Hitting it again, or it hitting you, refreshes the 5 seconds. A mob that has hit the crystal in the last 3 seconds is **locked on**: every one of those numbers is halved (2.5 / 8 hit range, 1 / 3 proximity, 2.5 s, 4 / 12 leash). **Bosses** stay on you 3× longer, follow you twice as far, and are never halved by locking on. Mobs treat **Traders and Crystal Keepers** like players for the proximity rule (they never hit back, so the hit rule doesn't apply). Wall Wreckers, Merchants and Jammers ignore players entirely, and creepers never go for players. Siege mobs never hurt each other.

**Jockeys:** some mobs arrive with a rider: a second mob from anything this level has unlocked, even mobs tonight's roster hasn't reached yet (neither the mount nor the rider is ever a boss, lurker or bomber, so no snipers either). Each rolls its own elite chance, and killing one leaves the other fighting. The chance is the same as the elite chance (1% per tier, so 10% at tier 10; ×4 on a blood moon). These jockey rules and chances are as of 0.11.0; that they're unchanged in 0.12.0 is unverified.

**Lurkers stay in the ring:** a lurker that strays more than 2 blocks outside the ring band drops its target and walks back, and one more than 8 blocks out is moved back. Shulkers never leave the ring. Lurkers that deal damage (snipers, blazes, firecallers, railgunners) first go for players within 16 blocks of a Jammer or Merchant, which deal no damage themselves.

**Gear on mobs:** melee mobs never carry bows or crossbows, and no mob carries snowballs, eggs, ender pearls, TNT, fire charges or flint and steel. Only the witch and the alchemist throw potions. The chance that a mob's gear is enchanted **rises with the level** (see [Chud Nights](chud-nights.md)). Armour only goes on mobs whose model can visibly wear it. Archers carry nothing in their off hand, so they always shoot; ridden archers (a skeleton with a rider, say) shoot too. Mobs never carry Iron's Spells items.

**Drops:** none: no gear (helmets, shields…) and no mod loot, bosses included, and mobs can't pick items up. Blocks a blast breaks still drop as usual, even when the same blast kills a siege mob. Each kill except bosses and mobs made by other mobs (Elite Goon summons, maggots, split skeletons and the like) has a 2.5% chance of a Goon Bag, and each Elite a 20% chance of an Elite Bag, straight into the killer's inventory (on the ground if a turret or trap got it). Experience still drops, from every mob. Mobs that siege mobs make belong to the night or wave: every clear removes them too, and they give no bags, kill points or pot. Turrets shoot them like any siege mob.

**Blocks mobs place stay until you break them:** bridge-egg wool, ladders, stairs, ropes, cover and water columns no longer vanish after a while or at dawn.

## Every mob

Every mob has a **level range**: the level it joins the Chud Night roster and the last level it appears (level 1 entries show which of its Chud Nights, in brackets). From level 5 to 7, twelve early mobs hand over to a tougher one (see [Late-game replacements](#late-game-replacements)). Each of these mobs has fixed health and damage; an Elite has 4× health and 2× damage. `/cs mobs` lists the exact spawn names.

| Mob | Looks like | Class | Levels | Notes |
|---|---|---|---|---|
| `zombie` | Zombie | Goon | 1 (night 1)–6 | The only mob that can be a baby |
| `husk` | Husk | Goon | 7–10 | Replaces the zombie. Hunger on hit |
| `skeleton` | Skeleton | Goon (ranged) | 1 (1)–6 | Shoots the crystal |
| `stray` | Stray | Goon (ranged) | 7–10 | Replaces the skeleton. Slowing arrows |
| `spider` | Spider | Goon | 1 (1)–5 | Climbs walls |
| cave spider | Cave spider | Goon | 6–10 | Replaces the spider |
| `phantom` | Phantom | Goon (flying) | from 3 (as in 0.11.0; unverified for 0.12.0) | A Goon since 0.12.0 (it was a Hunter) |
| `miner` | Zombie villager | Miner | 1 (2)–6 | Digs toward the crystal |
| `inquisitor` | Inquisitor | Miner | 7–10 | Replaces the miner. Shield |
| `tunneler` | Zombified piglin | Miner | from 2 | Digs down 3 blocks before a wall, tunnels under it (a covered tunnel, not an open trench) and pillars up beside the crystal: an attack from below |
| `wall_wrecker` | Ravager | Miner | from 4 | **Wall Wrecker**: a stuck wrecker smashes a 3-wide, 3-high hole every 1.5 s; ignores players. The only ravager in the roster |
| `creeper` | Creeper | Bomber | 1 (2)–6 | Only walls and the crystal; one stuck on a roof right over the crystal blows up on the roof |
| `phantom_creeper` | Phantom creeper | Bomber | 7–10 | Replaces the creeper |
| `builder` | Zombie lumberjack | Builder | 1 (4)–4 | The only one with **bridge eggs**: when stuck, every 15 s a red wool ramp up and over the wall |
| `plunderer` | Plunderer | Builder | 5–10 | Replaces the builder. **Stairs**: when stuck, builds a staircase up the wall that other mobs use, one oak plank per step |
| `rigger` | Piglin | Support | 2–5 | **Ladders**: lines the wall in front with ladders that it and other mobs climb; it doesn't bridge or pillar |
| `roper` | Pillager | Support (ranged) | 6–10 | Replaces the rigger. **Rope**: once, when a wall 4–20 blocks ahead stands between it and the crystal, fires a rope to the top; mobs within 12 blocks still outside walk to it and climb over (a mob on the rope climbs to the top unless it's knocked off or the rope above it is cut; one stuck under the top lets go after 20 s and looks for another way in; the rope stays until broken), then it shoots ordinary bolts |
| `vindicator` | Vindicator | Brute | 2–6 | |
| `wither_skeleton` | Wither skeleton | Brute | 7–10 | Replaces the vindicator. Wither |
| `witch` | Witch | Support (ranged) | 1 (5)–5 | Every 8 s gives mobs within 8 blocks Strength and Speed for 10 s |
| `provoker` | Provoker | Support (ranged) | 6–10 | Replaces the witch. Buffs like the witch |
| `door_knight` | Door Knight | Support | 3–6 | **Taunt**: takes half the damage aimed at any non-Support mob within 6 blocks (witches, medics and other taunters aren't covered) |
| `bulwark` | Bulwark | Support | 7–10 | Replaces the Door Knight. Taunt |
| `defuser` | Zombie fisherman | Support | from 3 | Walks to the **nearest trap or input device within 8 blocks** and, once it's right next to it, takes one apart every second |
| `dread_hound` | Dread hound | Hunter | 2–5 | Fast |
| `savager` | Savager | Hunter | 6–10 | Replaces the dread hound. Leaps |
| alchemist | Alchemist | Hunter (ranged) | 3–10 | **New in 0.12.0.** Throws harmful splash potions |
| `sniper` | Undead pillager | Lurker | 1 (6)–6 | On an 8-high pillar in the ring, 96-block range, 1 s audible draw; waits when nobody is in sight |
| `railgunner` | Fusilier | Lurker | 7–10 | Replaces the sniper. Pillar railgun sniper |
| shulker | Shulker | Lurker | 5–10 | **New in 0.12.0.** Never leaves the spawn ring |

"From N" is the level where the mob joins; it stays to level 10 unless a replacement is listed. Mobs without a name in backticks (cave spider, alchemist, shulker) have a spawn name that isn't on this page yet; `/cs mobs` lists it.

### Other mobs

These mobs are listed as they were in 0.11.0, with the level where they joined; their 0.12.0 level ranges aren't on this page yet (unverified).

| Mob | Class | From level | Notes |
|---|---|---|---|
| `maggot` | Goon | 1 (3) | Tiny swarm filler |
| `decaying_zombie` | Goon | 2 | |
| `decrepit_skeleton` | Goon | 2 | |
| `zombie_clown` | Goon | 3 | |
| `pumpkin_dunce` | Goon | 3 | |
| `armoured_zombie` | Goon | 4 | Iron helmet and chainmail chestplate; never a baby |
| `draugr` | Goon | 4 | |
| `siamese` | Goon | 5 | Splits in two when killed |
| `koboleton` | Goon | 5 | Fast |
| `deepling` | Goon | 6 | Trident |
| `termite` | Miner | 3 | Armoured borer |
| `kobolediator` | Miner | 7 | Wall wrecker too |
| `demoman` | Bomber (ranged) | 4 | Throws bombs at players; within 20 blocks of the crystal it bombs toward it every 6 s, wall or not |
| `ghast` | Bomber (flying, ranged) | 5 | Within 48 blocks it fires at the crystal every 3 s even behind walls; fireballs break wood and dirt |
| `engineer` | Builder (ranged) | 5 | Revolver; walks in until it's within 12 blocks of its target with a clear shot. **Cover**: when a player within 24 blocks can see it, raises a 3-wide, 2-high cobblestone cover facing them (every 15 s) |
| `bruiser` | Brute | 2 | |
| `barrel_zombie` | Brute | 3 | |
| `thrasher` | Brute | 3 | |
| `piglin_brute` | Brute | 4 | Doesn't zombify |
| `deepling_brute` | Brute | 6 | |
| `chaos_knight` | Brute | 7 | Heavily armoured |
| `berserker` | Brute | 7 | |
| `aptrgangr` | Brute | 8 | Giant axe draugr |
| `aquifer` | Support | 2 | Puts out fire within 8, turns lava within 5 into cobblestone, unlits campfires; when stuck at a wall, a water column to swim up |
| `medic` | Support (ranged) | 4 | Every 5 s heals mobs within 8 for 4 + 5% |
| `archivist` | Support (ranged) | 6 | Its own enchant and levitation magic |
| `enderman` | Hunter | 2 | Hostile, doesn't steal blocks |
| `illusioner` | Hunter (ranged) | 4 | Blinds, decoys |
| `vex` | Hunter (flying) | 5 | **Trader killer**: flies through walls to the nearest Trader or Crystal Keeper at any distance; goes for players when no villager is left (or when a player hits it or gets close) |
| `persecutor` | Hunter (flying) | 6 | |
| `endermaptera` | Hunter | 7 | |
| `merchant` | Lurker | 1 (8) | Deals no damage and never drinks potions (it doesn't turn invisible at night). **Drains 1 Team Emerald every 5 s**; killing it pays a fixed **10 + 4 × level**, however much it drained (kill it within about 70 s on level 1 to come out ahead, longer later: 5 s per emerald of the payout). The balance never goes below 0 |
| `blaze` | Lurker (flying) | 4 | Fires at players within 32 |
| `jammer` | Lurker | 4 | Deals no damage. **Jams machines** (below) |
| `firecaller` | Lurker | 6 | Fire on players |

**Jammer:** while any Jammer is alive, IE gun and chemical turrets, Open Modular Turrets, pistons, dispensers and droppers **cut out at random**, anywhere in the world: off 1–4 s at a time, 25% of the time with one Jammer, 40% with two, 49% with three, never more than 62.5%. Nothing marks it; find it in the ring.

## Late-game replacements

From the level shown, the new mob takes the old one's place in the roster: the old one stops spawning.

| From level | Out | In |
|---|---|---|
| 5 | Builder | Plunderer |
| 6 | Spider | Cave spider |
| 6 | Witch | Provoker |
| 6 | Rigger | Roper |
| 6 | Dread hound | Savager |
| 7 | Zombie | Husk |
| 7 | Skeleton | Stray |
| 7 | Miner | Inquisitor |
| 7 | Creeper | Phantom creeper |
| 7 | Vindicator | Wither skeleton |
| 7 | Door Knight | Bulwark |
| 7 | Sniper | Railgunner |

## Out of the roster

- **Hexer:** removed in 0.12.0.
- **Ravager (Brute):** removed in 0.12.0. Ravagers now appear only as the **Wall Wrecker** (and the Siege Ram boss).

## Bosses

| Boss (`/cs spawn` name) | Entity | Wave | HP |
|---|---|---|---|
| sir_pumpkinhead | born_in_chaos_v1:sir_pumpkinhead | 1 | 160 |
| siege_ram | minecraft:ravager ×3 HP, wall wrecker | 2 | 300 |
| krampus | born_in_chaos_v1:krampus | 3 | 250 |
| invoker | illagerinvasion:invoker | 4 | 250 |
| monstrosity | cataclysm:netherite_monstrosity (our fair AI) | 5 | 600 |
| lord_pumpkinhead | born_in_chaos_v1:lord_pumpkinhead | 6 | 666 |
| ignis | cataclysm:ignis | 7 | 450 |
| harbinger | cataclysm:the_harbinger (flies) | 8 | 390 |
| maledictus | cataclysm:maledictus | 9 | 420 |
| dead_king | irons_spellbooks:dead_king (drops no Iron's Spells items) | 10 | 1000 |

The HP column is each boss's base HP. In 0.11.0 boss HP grew with the wave's difficulty (wave 1 ×1.025, wave 10 ×1.925); whether bosses also have fixed stats since 0.12.0 is unverified.

**Testing mobs:** spawn eggs make ordinary mobs that ignore the crystal. Use the debug book or `/cs spawn` (see [Commands](commands.md)).
