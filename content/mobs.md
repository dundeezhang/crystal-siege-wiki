## Classes

| Class | Goes for | Role | Elite ability |
|---|---|---|---|
| **Goon** | Crystal | Standard grunt | Summons up to 8 normal copies of itself around it, 5 s after it appears and then every 10 s. The copies have no armour and no weapon, and give no drops and no experience |
| **Miner** | Crystal | Holds a pickaxe and digs through walls toward the crystal, about 1.5 s per point of **siege hardness** (cobblestone ≈ 4.5 s, bricks ≈ 7 s, deepslate bricks ≈ 10.5 s, white concrete less than that; see [Defenses](defenses.md#siege-hardness)); never obsidian. **Tunnelers** go under walls instead | Digs twice as fast and **can dig obsidian** |
| **Bomber** | Crystal | Explosions that break blocks: creepers go only for walls and the crystal (never players) and blow up on the wall that blocks them; ghasts and demomen fire at the crystal even when a wall is in the way. Creeper blast 3, phantom creeper 5; damage to players grows with blast power | Bigger blasts (creeper 5, phantom creeper 7) that **break obsidian** within 2 blocks (the elite phantom creeper within 3, and every tiered block in its blast) |
| **Builder** | Crystal | Every builder bridges gaps and pillars up walls (32 cobblestone each), covers lava, fire, lit campfires and drops of 3+ blocks on its path with cobblestone, and each type has one extra trick (below) | Starts building almost as soon as it's stuck (normal builders wait 0.5 s), up to 64 blocks, and digs through any non-obsidian block |
| **Brute** | Crystal | Stronger, faster, tougher goons: the stat check | No knockback or slowness, fire immune, full speed in water, and **breaks doors, gates and any block weaker than bricks** in its path (bricks and anything harder by [siege hardness](defenses.md#siege-hardness) stop it; since 0.12.2 stone bricks are an ordinary block it breaks) |
| **Support** | Crystal | Buffs, heals, taunts, water, trap clearing (by mob, below) | Strong thorns: hitting it in melee hurts you for 2 + 40% of your hit |
| **Hunter** | Players, Traders and Crystal Keepers within 32 blocks, else the crystal (Vexes: see below) | Fast or flying attackers that pick off players | Hunts the nearest player at any distance, 60% faster, hits slow (II) and weaken you |
| **Lurker** | Never the crystal | Backline: snipers, casters, disablers, shulkers and Merchants **stay in the spawn ring** | Cloaked: invisible 3 s, visible 2 s, and **dashes 4–6 blocks along the ring** every 1–2 s while invisible (straggler glow still shows them) |
| **Boss** | Crystal | One per campaign wave, health bar under the crystal's; hits the crystal **5× harder** | — |

Every siege mob shows only its class as its name when you look at it: "Goon", "Elite Miner", "Lurker" (Merchants and Jammers too), "Miner" (Wall Wreckers too). Bosses keep their names. Elites have **4× health and 2× damage** and a gold name. They're 25% bigger (1.25×), except that ground elites are never taller than 2.9 blocks (so the elite wither skeleton, at 1.21×, fits 3-high gaps) and the elite enderman isn't bigger at all. Since 0.12.0 an Elite gets **only its class's elite ability** from the table above.

**Fixed stats:** every non-boss mob has its own fixed health and damage. They don't change with the level or the Chud Night steps; a higher difficulty sends **more** mobs instead (see [Chud Nights](chud-nights.md)). Whether bosses have fixed stats too is unverified (see [Bosses](#bosses)).

**One look per role:** each role has a single model, so you can tell what a mob does from how it looks. Mobs have no random sizes: only Elites and baby zombies (zombies are the only babies) differ. Mobs wear armour only if their model can visibly show it.

**No siege mob burns in daylight** (since 0.12.1; before, only gate mobs were sun-proof). Your fire, lava and campfires still work on them.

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

**Planned digging:** normal and smart miners and wall wreckers pick the cheapest route to the crystal (by siege hardness) when they spawn and dig straight through without hesitating. They work the route out in small pieces over a few moments, so planning never slows the server. They only change plan if a player or villager distracts them, a block on their route changes (for example you swap in obsidian), or they're completely blocked. Tunnelers go under walls instead (see [Tunnelers](#tunnelers)).

**Aggro rules** (melee / ranged mobs): a mob turns on you if you hit it from within **5 / 16** blocks, or walk within **2 / 6** blocks. It stays on you until **5 seconds** pass without either of you hitting the other, or you get **8 / 24** blocks away. Hitting it again, or it hitting you, refreshes the 5 seconds. A mob that has hit the crystal in the last 3 seconds is **locked on**: every one of those numbers is halved (2.5 / 8 hit range, 1 / 3 proximity, 2.5 s, 4 / 12 leash). **Bosses** stay on you 3× longer, follow you twice as far, and are never halved by locking on. Mobs treat **Traders and Crystal Keepers** like players for the proximity rule (they never hit back, so the hit rule doesn't apply). Wall Wreckers, Merchants and Jammers ignore players entirely, and creepers never go for players. Siege mobs never hurt each other.

**Jockeys:** some mobs arrive with a rider: a second mob from anything this level has unlocked, even mobs tonight's roster hasn't reached yet (neither the mount nor the rider is ever a boss, lurker or bomber, so no snipers either). Each rolls its own elite chance, and killing one leaves the other fighting. The chance is the same as the elite chance (1% per tier, so 10% at tier 10; ×4 on a blood moon). These jockey rules and chances are as of 0.11.0; that they're unchanged since is unverified.

**Lurkers stay in the ring:** a lurker that strays more than 2 blocks outside the ring band drops its target and walks back, and one more than 8 blocks out is moved back. Shulkers never leave the ring. Lurkers that deal damage (snipers, blazes, firecallers, railgunners) first go for players within 16 blocks of a Jammer or Merchant, which deal no damage themselves.

**Gear on mobs:** melee mobs never carry bows or crossbows, every miner-class mob holds a pickaxe (iron; diamond on elites), and witches and provokers hold nothing. No mob carries snowballs, eggs, ender pearls, TNT, fire charges or flint and steel, and no siege mob throws snowballs (the only snowballs are your Fill Balls). Only the alchemist throws potions; witches neither throw nor drink them. Gear is re-checked every second, so other mods can't hand mobs helmets or weapons later. The chance that a mob's gear is enchanted **rises with the level** (see [Chud Nights](chud-nights.md)). Armour only goes on mobs whose model can visibly wear it. Archers carry nothing in their off hand, so they always shoot; ridden archers (a skeleton with a rider, say) shoot too. Mobs never carry Iron's Spells items.

**Drops:** none: no gear (helmets, shields…) and no mod loot, bosses included, and mobs can't pick items up. Blocks a blast breaks still drop as usual, even when the same blast kills a siege mob. Each kill except bosses and mobs made by other mobs (Elite Goon summons, maggots, split skeletons and the like) has a 2.5% chance of a Goon Bag, and each Elite a 20% chance of an Elite Bag, straight into the killer's inventory (on the ground if a turret or trap got it). Experience drops from every siege mob except the ones other mobs make.

**Mobs that siege mobs make** (Elite Goon summons, maggots a zombie leaves, the two skeletons a siamese splits into and the like) are **summons**: since 0.12.1 they're real siege mobs that go for the crystal (they used to stand frozen). They have no armour and hold nothing, give no drops, no experience, no emeralds, no bags, kill points or pot, and don't count toward a wave's or gate's enemy count. Mod items they would drop (like the maggot item) are removed; vanilla items, block drops, player drops and loot bags are never touched. They belong to the night or wave: every clear removes them too. Turrets shoot them like any siege mob.

**Blocks mobs place stay until you break them:** ladders, stairs, ropes, cover, cobblestone and water columns no longer vanish after a while or at dawn.

**Mining cracks** on your blocks clear as soon as a miner stops digging, the block changes or the miner dies.

**You can hear mobs digging** (since 0.12.2): every mob that digs (miners, inquisitors, tunnelers, Wall Wreckers, Elite Builders) plays the block's normal hit sound while it works, heard up to about 16 blocks away. An **Elite Miner breaking obsidian-class blocks** is much louder and lower, heard up to about 64 blocks away.

## Every mob

Every mob has a **level range**: the level it joins the Chud Night roster and the last level it appears (level 1 entries show which of its Chud Nights, in brackets). From level 5 to 7, twelve early mobs hand over to a tougher one (see [Late-game replacements](#late-game-replacements)). Each of these mobs has fixed health and damage; an Elite has 4× health and 2× damage. `/cs mobs` lists the exact spawn names.

| Mob | Looks like | Class | Levels | HP | Damage | Notes |
|---|---|---|---|---|---|---|
| `zombie` | Zombie | Goon | 1 (night 1)–6 | 20 | 3 | Grunt. 15% are babies (the only babies, never Elite) |
| `husk` | Husk | Goon | 7–10 | 40 | 6 | Replaces the zombie. Hunger on hit |
| `skeleton` | Skeleton | Goon (ranged) | 1 (1)–6 | 20 | 2 | Archer, shoots the crystal |
| `stray` | Stray | Goon (ranged) | 7–10 | 30 | 3 | Replaces the skeleton. Slowing arrows |
| `spider` | Spider | Goon | 1 (1)–5 | 16 | 2 | Climbs walls |
| `cave_spider` | Cave spider | Goon | 6–10 | 28 | 4 | Replaces the spider. Poison; fits 1-block gaps |
| `maggot` | Maggot | Goon | 1 (3)–4 | 8 | 2 | Tiny, fast swarm. Maggots a mob leaves behind are summons (no drops) |
| `koboleton` | Koboleton | Goon | 3–10 | 24 | 4 | The fastest mob on foot |
| `siamese` | Siamese | Goon | 5–10 | 30 | 4 | Splits into two skeletons when killed (summons, no drops) |
| `phantom` | Phantom | Goon (flying) | 3–10 | 20 | 4 | Flying grunt, dives at the crystal |
| `miner` | Zombie villager | Miner | 1 (2)–6 | 20 | 3 | Pickaxe; digs through walls toward the crystal |
| `inquisitor` | Inquisitor | Miner | 7–10 | 50 | 6 | Replaces the miner. Pickaxe and shield; noticeably faster on its feet than the miner |
| `tunneler` | Zombified piglin | Miner | 2–10 | 20 | 5 | Pickaxe. **An attack from below** (see [Tunnelers](#tunnelers)) |
| `wall_wrecker` | Ravager | Miner | 4–10 | 150 | 12 | **Wall Wrecker**: a stuck wrecker smashes a 3-wide, 3-high hole every 1.5 s; ignores players. The only ravager in the roster |
| `creeper` | Creeper | Bomber | 1 (2)–6 | 20 | — | Blast 3 (elite 5). Only walls and the crystal, never players; one stuck on a roof right over the crystal blows up on the roof |
| `phantom_creeper` | Phantom creeper | Bomber | 7–10 | 30 | — | Replaces the creeper. Blast 5 (elite 7, breaks obsidian within 3 blocks) |
| `demoman` | Demoman | Bomber (ranged) | 4–10 | 24 | 3 | Throws bombs at players and charges walls |
| `ghast` | Ghast | Bomber (flying, ranged) | 5–10 | 20 | — | Flying artillery: fires at the crystal even behind walls. A fireball that hits the crystal directly damages it (large 6, small 5, others 4, times the level multiplier) |
| `builder` | Zombie lumberjack | Builder | 1 (4)–4 | | | Pillars up walls and bridges gaps |
| `plunderer` | Plunderer | Builder | 5–10 | | | Replaces the builder. **Stairs**: at a wall h blocks high it steps back h+1 blocks and builds a 45° oak plank staircase, 1 wide, to the top, which other mobs use (if it can't step back within 5 s it builds from where it is) |
| `rigger` | Piglin | Support | 2–5 | | | **Ladders**: places ladders on any wall next to it (the side facing the crystal first) that it and other mobs climb, at most 2 ladder columns; stuck again, it walks to another wall within 6 blocks for the second. It doesn't bridge or pillar |
| `roper` | Pillager | Support (ranged) | 6–10 | | | Replaces the rigger. **Rope**: when a wall 4–20 blocks ahead stands between it and the crystal, fires a rope to the top (from an overhang up to 3 blocks above the wall top, the rope hangs from the furthest-out block); a second rope goes 2 columns to the side. Mobs within 12 blocks still outside walk to it and climb over (a mob on the rope climbs to the top unless it's knocked off or the rope above it is cut; one stuck under the top lets go after 20 s and looks for another way in; the rope stays until broken), then it shoots ordinary bolts |
| `vindicator` | Vindicator | Brute | 2–6 | | | |
| `wither_skeleton` | Wither skeleton | Brute | 7–10 | | | Replaces the vindicator. Wither. The Elite is 1.21× (2.9 blocks tall), so it fits 3-high gaps |
| `witch` | Witch | Support (ranged) | 1 (5)–5 | | | Holds nothing and throws or drinks no potions. **Aura**: every 8 s gives itself and mobs within 8 blocks Strength I, Speed I and Fire Resistance for 10 s |
| `provoker` | Provoker | Support (ranged) | 6–10 | | | Replaces the witch. Holds nothing. Aura like the witch's, plus Resistance I |
| `door_knight` | Door Knight | Support | 3–6 | | | **Taunt**: takes half the damage aimed at any non-Support mob within 6 blocks (witches, medics and other taunters aren't covered) |
| `bulwark` | Bulwark | Support | 7–10 | | | Replaces the Door Knight. Taunt |
| `defuser` | Zombie fisherman | Support | from 3 | | | Walks to the crystal; any **trap or input device within 2 blocks** of it makes it walk over and take it apart (one a second, including the block over its head), then carry on. It gives up on one it can't reach in 5 s. It also breaks any **redstone dust** it walks over (since 0.12.2; it doesn't go looking for it) |
| `dread_hound` | Dread hound | Hunter | 2–5 | | | Fast |
| `savager` | Savager | Hunter | 6–10 | | | Replaces the dread hound. Leaps |
| alchemist | Alchemist | Hunter (ranged) | 3–10 | | | **New in 0.12.0.** Throws harmful splash potions; moves at witch speed |
| `sniper` | Undead pillager | Lurker | 1 (6)–6 | | | On an 8-high pillar in the ring, 128-block range, 1 s audible draw; waits when nobody is in sight. Bolt: 7 damage (elite 14) |
| `railgunner` | Fusilier | Lurker | 7–10 | | | Replaces the sniper. Pillar railgun sniper, 128-block range. Shot: 20 damage (elite 40), enough to one-shot an unarmoured player at full health on any difficulty; armour reduces it |
| shulker | Shulker | Lurker | 5–10 | | | **New in 0.12.0.** Never leaves the spawn ring |

"From N" is the level where the mob joins; it stays to level 10 unless a replacement is listed. A blank HP or damage cell isn't on this page yet. Mobs without a name in backticks (alchemist, shulker) have a spawn name that isn't on this page yet; `/cs mobs` lists it.

**Snipers and railgunners aim properly** (since 0.12.1): they allow for arrow drop, lead a moving target and correct their aim after each miss. Both raise their weapon while they have a target.

### Tunnelers

Each tunneler picks a spot between the spawn ring and the crystal, digs **4 blocks straight down** there and tunnels toward the crystal: 1 wide and 2 high (Elites 1×3), a covered tunnel, not an open trench. It digs up and **pillars to the surface** when it reaches the bedrock pyramid, comes within 5 blocks of the crystal or hits a block it can't dig; after 2 minutes underground it pillars up wherever it is. Once up, it walks and fights like any mob and only tunnels again if a wall stops it (30 s later).

### Other mobs

These Builder, Brute, Support, Hunter and Lurker mobs are listed as they were in 0.11.0, with the level where they joined; their 0.12.1 level ranges aren't on this page yet (unverified).

| Mob | Class | From level | Notes |
|---|---|---|---|
| `engineer` | Builder (ranged) | 5 | Revolver; walks in until it's within 12 blocks of its target with a clear shot. **Cover**: when a player within 24 blocks can see it, raises a 3-wide, 2-high cobblestone cover facing them (every 15 s). Covers hazards on its path like every builder |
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
| `vex` | Hunter (flying) | 5 | 8.4 health, 5.4 damage (since 0.12.1; was 14 and 9). **Trader killer**: flies through walls to the nearest Trader or Crystal Keeper at any distance; goes for players when no villager is left (or when a player hits it or gets close) |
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
- **Goons no longer in the pool:** `decaying_zombie`, `decrepit_skeleton`, `zombie_clown`, `pumpkin_dunce`, `armoured_zombie`, `draugr` and `deepling`.
- **Miners no longer in the pool:** `termite` and `kobolediator`.
- **Bridge egg:** removed in 0.12.1. Builders only pillar and bridge now.

The pool is what Chud Nights and gates send at each level. Campaign waves are handcrafted, and whether their lineups follow the same pool is unverified ([Waves](waves.md) still lists a Kobolediator in wave 7).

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

**Testing mobs:** spawn eggs make ordinary mobs that ignore the crystal. Use the debug book or `/cs spawn <mob> [count] [elite]` (see [Commands](commands.md)).
