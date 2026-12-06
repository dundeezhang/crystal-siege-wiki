## Classes

| Class | Goes for | Role | Elite ability |
|---|---|---|---|
| **Goon** | Crystal | Standard grunt | Every 10 s summons four normal copies around it (they earn nothing), at most **8** alive. After 10 s at the cap it stores a charge: when the count drops below 8, four more arrive a second later (at most 11) |
| **Miner** | Crystal | Digs through walls toward the crystal, about 1.5 s per point of **siege hardness** (cobblestone ≈ 4.5 s, stone bricks ≈ 7 s, deepslate bricks ≈ 10.5 s, concrete ≈ 16.5 s; see [Defenses](defenses.md#siege-hardness)); never obsidian. **Tunnelers** go under walls instead | Digs twice as fast and **can dig obsidian** |
| **Bomber** | Crystal | Explosions that break blocks: creepers blow up on walls that block them and on players beside them | Bigger blasts (creeper radius 5, ghast power 3) that **break obsidian** |
| **Builder** | Crystal | Every builder bridges gaps and pillars up walls (32 cobblestone each), and each type has one extra trick (below) | Starts building almost as soon as it's stuck (normal builders wait 0.5 s), up to 64 blocks, and digs through any non-obsidian block |
| **Brute** | Crystal | Stronger, faster, tougher goons: the stat check | No knockback, immune to Slowness, walks through wood and softer blocks, soul sand and soil, cobwebs, honey and slime blocks and weak traps; fire-immune, full speed in water and pushes through water and lava |
| **Support** | Crystal | Buffs, heals, taunts, water, trap clearing (by mob, below) | Strong thorns: hitting it in melee hurts you for 2 + 40% of your hit |
| **Hunter** | Players, Traders and Crystal Keepers within 32 blocks, else the crystal (Vexes: see below) | Fast or flying attackers that pick off players | Hunts the nearest player at any distance, 60% faster, hits slow (II) and weaken you |
| **Lurker** | Never the crystal | Backline: snipers, casters, disablers and Merchants **stay in the spawn ring** | Cloaked: invisible 3 s, visible 2 s, and **dashes 4–6 blocks along the ring** every 1–2 s while invisible (straggler glow still shows them) |
| **Boss** | Crystal | One per campaign wave, health bar under the crystal's; hits the crystal **5× harder** | — |

Every siege mob shows only its class as its name when you look at it: "Goon", "Elite Miner", "Lurker" (Merchants, Jammers and Hexers too), "Miner" (Wall Wreckers too). Bosses keep their names. Elites are 25% bigger, have **4× health and 2× damage**, and a gold name.

**Smarter mobs:** siege mobs react almost instantly: no more standing still for seconds after hitting a wall or losing a target.

**Planned digging:** miners, wall wreckers and tunnelers pick the cheapest route to the crystal (by siege hardness) when they spawn and dig straight through without hesitating. They work the route out in small pieces over a few moments, so planning never slows the server. They only change plan if a player or villager distracts them, a block on their route changes (for example you swap in obsidian), or they're completely blocked. Tunnelers walk through gaps and go under walls.

**Aggro rules** (melee / ranged mobs): a mob turns on you if you hit it from within **5 / 16** blocks, or walk within **2 / 6** blocks. It stays on you until **5 seconds** pass without either of you hitting the other, or you get **8 / 24** blocks away. Hitting it again, or it hitting you, refreshes the 5 seconds. A mob that has hit the crystal in the last 3 seconds is **locked on**: every one of those numbers is halved (2.5 / 8 hit range, 1 / 3 proximity, 2.5 s, 4 / 12 leash). **Bosses** stay on you 3× longer, follow you twice as far, and are never halved by locking on. Mobs treat **Traders and Crystal Keepers** like players for the proximity rule (they never hit back, so the hit rule doesn't apply). Wall Wreckers, Merchants, Jammers and Hexers ignore players entirely. Siege mobs never hurt each other.

**Jockeys:** some mobs arrive with a rider: a second mob from anything this level has unlocked, even mobs tonight's roster hasn't reached yet (never a boss, sniper or lurker). Each rolls its own elite chance, and killing one leaves the other fighting. The chance is the same as the elite chance (1% per tier, so 10% at tier 10; ×4 on a blood moon).

**Lurkers stay in the ring:** a lurker that strays more than 2 blocks outside the ring band drops its target and walks back, and one more than 8 blocks out is moved back. Lurkers that deal damage (snipers, blazes, firecallers, railgunners) first go for players within 16 blocks of a Jammer, Hexer or Merchant, which deal no damage themselves.

**Gear on mobs:** goons never throw potions (only the support witch does); about 1 in 20 skeleton bows is enchanted, and mob armour isn't enchanted; archers carry nothing in their off hand, so they always shoot; ridden archers (a skeleton with a rider, say) shoot too. Mobs never carry Iron's Spells items.

**Drops:** none. Each kill except bosses has a 2.5% chance of a Goon Bag, and each Elite a 20% chance of an Elite Bag, straight into the killer's inventory (on the ground if a turret or trap got it). Experience still drops.

## Every mob

"Level" is where it joins the Chud Night roster (level 1 entries show which of its Chud Nights, in brackets). Cost is the spawn budget it uses. HP is the mod's default before difficulty and elite scaling (see [Chud Nights](chud-nights.md) for the difficulty curve).

| Mob (`/cs spawn` name) | Entity | Class | Level | Cost | Notes |
|---|---|---|---|---|---|
| zombie | minecraft:zombie | Goon | 1 (night 1) | 1 | 15% babies |
| skeleton | minecraft:skeleton | Goon (ranged) | 1 (1) | 1.5 | Shoots the crystal |
| spider | minecraft:spider | Goon | 1 (1) | 1.5 | Climbs walls |
| maggot | born_in_chaos_v1:maggot | Goon | 1 (3) | 0.5 | Tiny swarm filler |
| husk | minecraft:husk | Goon | 1 (3) | 1 | Hunger on hit |
| stray | minecraft:stray | Goon (ranged) | 1 (3) | 1.5 | Slowing arrows |
| decaying_zombie | born_in_chaos_v1:decaying_zombie | Goon | 2 | 1.5 | |
| decrepit_skeleton | born_in_chaos_v1:decrepit_skeleton | Goon | 2 | 1.5 | |
| zombie_clown | born_in_chaos_v1:zombie_clown | Goon | 3 | 2 | |
| pumpkin_dunce | born_in_chaos_v1:pumpkin_dunce | Goon | 3 | 2 | |
| armoured_zombie | minecraft:zombie, iron helmet + chainmail chestplate | Goon | 4 | 2 | Armoured; never a baby |
| draugr | cataclysm:draugr | Goon | 4 | 2.5 | |
| siamese | born_in_chaos_v1:siamese_skeletons | Goon | 5 | 3 | Splits in two when killed |
| koboleton | cataclysm:koboleton | Goon | 5 | 2.5 | Fast |
| deepling | cataclysm:deepling | Goon | 6 | 3 | Trident |
| undead_pillager | immersive_pillagers:undead_pillager | Goon (ranged) | 6 | 3 | Crossbow |
| miner | minecraft:zombie + pickaxe | Miner | 1 (2) | 2 | |
| tunneler | minecraft:zombie + shovel | Miner | 2 | 3 | Digs down 3 blocks before a wall, tunnels under it (a covered tunnel, not an open trench) and pillars up beside the crystal: an attack from below |
| lumberjack | born_in_chaos_v1:zombie_lumberjack | Miner | 2 | 2.5 | |
| termite | born_in_chaos_v1:diamond_termite | Miner | 3 | 3 | Armoured borer |
| inquisitor | illagerinvasion:inquisitor | Miner | 5 | 6 | Shield |
| wall_wrecker | minecraft:ravager (150 HP) | Miner | 4 | 12 | **Wall Wrecker**: a stuck wrecker smashes a 3-wide, 3-high hole every 1.5 s; ignores players |
| kobolediator | cataclysm:kobolediator | Miner | 7 | 18 | Wall wrecker too |
| creeper | minecraft:creeper | Bomber | 1 (2) | 3 | |
| phantom_creeper | born_in_chaos_v1:phantom_creeper | Bomber | 3 | 4 | |
| demoman | born_in_chaos_v1:skeleton_demoman | Bomber (ranged) | 4 | 4 | Throws bombs at players; blasts walls that block it every 6 s |
| ghast | minecraft:ghast | Bomber (flying, ranged) | 5 | 8 | Fireballs break walls |
| builder | minecraft:zombie + cobblestone | Builder | 1 (4) | 2 | The only one with **bridge eggs**: when stuck, every 15 s a red wool ramp up and over the wall, gone after 30 s |
| rigger | minecraft:zombie_villager | Builder | 2 | 2.5 | **Ladders**: lines the wall in front with ladders other mobs climb (60 s) |
| plunderer | supplementaries:plunderer | Builder | 3 | 3 | **Stairs**: when stuck, builds a cobblestone staircase up the wall that other mobs use (60 s) |
| engineer | immersiveengineering:commando | Builder (ranged) | 5 | 5 | Revolver. **Cover**: when a player within 24 blocks can see it, raises a 3-wide, 2-high cobblestone cover facing them (20 s, every 15 s) |
| vindicator | minecraft:vindicator | Brute | 2 | 4 | |
| bruiser | born_in_chaos_v1:zombie_bruiser | Brute | 2 | 4 | |
| barrel_zombie | born_in_chaos_v1:barrel_zombie | Brute | 3 | 4 | |
| thrasher | born_in_chaos_v1:skeleton_thrasher | Brute | 3 | 5 | |
| piglin_brute | minecraft:piglin_brute | Brute | 4 | 6 | Doesn't zombify |
| ravager | minecraft:ravager | Brute | 5 | 10 | 100 HP |
| wither_skeleton | minecraft:wither_skeleton | Brute | 6 | 6 | Wither |
| deepling_brute | cataclysm:deepling_brute | Brute | 6 | 10 | |
| chaos_knight | born_in_chaos_v1:fallen_chaos_knight | Brute | 7 | 12 | Armour 20 |
| berserker | cataclysm:ignited_berserker | Brute | 7 | 14 | |
| aptrgangr | cataclysm:aptrgangr | Brute | 8 | 18 | Giant axe draugr |
| witch | minecraft:witch | Support (ranged) | 1 (5) | 4 | Every 8 s gives mobs within 8 blocks Strength and Speed for 10 s |
| aquifer | minecraft:drowned | Support | 2 | 3 | Puts out fire within 8, turns lava within 5 into cobblestone, unlits campfires; when stuck at a wall, a 10 s water column to swim up |
| door_knight | born_in_chaos_v1:door_knight (2× HP) | Support | 3 | 5 | **Taunt**: takes half the damage aimed at any non-Support mob within 6 blocks (witches, medics and other taunters aren't covered) |
| defuser | born_in_chaos_v1:zombie_fisherman | Support | 3 | 4 | Removes **2** traps, mines, spikes, cobwebs, cactus, magma or TNT within **8** blocks every **1 s** (an Elite removes 4) |
| roper | minecraft:pillager | Support (ranged) | 3 | 4 | **Rope**: once, when a wall 4–20 blocks ahead stands between it and the crystal, fires a rope to the top; mobs within 12 blocks still outside walk to it and climb over (rope lasts 2 min or until broken), then it shoots ordinary bolts. Not in campaign waves (except as a jockey rider); Chud Nights and Gate Pearl waves |
| provoker | illagerinvasion:provoker | Support (ranged) | 4 | 5 | Buffs like the witch |
| medic | raided:necromancer | Support (ranged) | 4 | 5 | Every 5 s heals mobs within 8 for 4 + 5% |
| bulwark | immersiveengineering:bulwark (2× HP) | Support | 6 | 7 | Taunt |
| archivist | illagerinvasion:archivist | Support (ranged) | 6 | 6 | Its own enchant and levitation magic |
| enderman | minecraft:enderman | Hunter | 2 | 4 | Hostile, doesn't steal blocks |
| dread_hound | born_in_chaos_v1:dread_hound | Hunter | 2 | 3 | Fast |
| phantom | minecraft:phantom | Hunter (flying) | 3 | 3 | |
| savager | raided:savager | Hunter | 4 | 4 | Leaps |
| illusioner | minecraft:illusioner | Hunter (ranged) | 4 | 6 | Blinds, decoys |
| vex | minecraft:vex | Hunter (flying) | 5 | 4 | **Trader killer**: flies through walls to the nearest Trader or Crystal Keeper at any distance; goes for players when no villager is left (or when a player hits it or gets close) |
| persecutor | born_in_chaos_v1:scarlet_persecutor | Hunter (flying) | 6 | 6 | |
| endermaptera | cataclysm:endermaptera | Hunter | 7 | 5 | |
| sniper | minecraft:skeleton | Lurker | 1 (6) | 4 | On an 8-high pillar in the ring, 96-block range, 1 s audible draw; waits when nobody is in sight |
| merchant | minecraft:wandering_trader | Lurker | 1 (8) | 4 | Deals no damage. **Drains 1 Team Emerald every 5 s**; killing it pays a fixed **10 + 4 × level**, however much it drained (kill it within about 70 s on level 1 to come out ahead, longer later: 5 s per emerald of the payout). The balance never goes below 0 |
| crossbow_sniper | minecraft:pillager | Lurker | 2 | 4 | Pillar sniper |
| blaze | minecraft:blaze | Lurker (flying) | 4 | 5 | Fires at players within 32 |
| jammer | raided:electromancer | Lurker | 4 | 8 | Deals no damage. **Jams machines** (below) |
| hexer | illagerinvasion:sorcerer | Lurker | 5 | 8 | Deals no damage. **Frost Golems' snowballs fizzle** (below) |
| firecaller | illagerinvasion:firecaller | Lurker | 6 | 7 | Fire on players |
| railgunner | immersiveengineering:fusilier | Lurker | 7 | 7 | Pillar railgun sniper |

**Jammer:** while any Jammer is alive, IE gun and chemical turrets, SecurityCraft sentries, Arrow Towers, Open Modular Turrets, pistons, dispensers and droppers **cut out at random**, anywhere in the world: off 1–4 s at a time, 25% of the time with one Jammer, 40% with two, 49% with three, never more than 62.5%. Nothing marks it; find it in the ring.
**Hexer:** while any Hexer is alive, Frost Golems' snowballs fizzle at random by the same shares (25% with one Hexer, 40% with two, 49% with three). It has no effect on players. Nothing marks it either.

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

Boss HP scales with the wave's difficulty on the same curve as other mobs, from its own base HP: wave 1 (1-05) ×1.025, wave 10 (10-05) ×1.925.

**Testing mobs:** spawn eggs make ordinary mobs that ignore the crystal. Use the debug book or `/cs spawn` (see [Commands](commands.md)).
