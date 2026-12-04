---
title: Mob roster
nav_order: 6
---

# Mob roster
{: .no_toc }

## Classes

| Class | Goes for | Role | Elite ability |
|---|---|---|---|
| **Goon** | Crystal | Standard grunt | Every 10 s summons four normal copies around it (they earn nothing) |
| **Miner** | Crystal | Digs through walls toward the crystal, about 1.5 s per point of hardness (stone ≈ 2 s, cobblestone 3 s); never obsidian | Digs twice as fast and **can dig obsidian** |
| **Bomber** | Crystal | Explosions that break blocks: creepers blow up on walls that block them and on players beside them | Bigger blasts (creeper radius 5, ghast power 3) that **break obsidian** |
| **Builder** | Crystal | Bridges gaps and pillars up walls (32 cobblestone each); a stuck builder throws a **bridge egg** every 15 s: a red wool ramp up and over the wall, gone after 30 s | Also digs through any non-obsidian block |
| **Brute** | Crystal | Stronger, faster, tougher goons: the stat check | No knockback, immune to Slowness, walks through wood and softer blocks |
| **Support** | Crystal | Buffs, heals, taunts, water, trap clearing (by mob, below) | Strong thorns: hitting it in melee hurts you for 2 + 40% of your hit |
| **Hunter** | Players and Traders within 32 blocks, else the crystal | Fast or flying attackers that pick off players | Hunts the nearest player at any distance, 60% faster, hits slow (II) and weaken you |
| **Lurker** | Never the crystal | Backline: snipers, casters, disablers and Merchants hold the ring | Cloaked: invisible 3 s, visible 2 s (particles stay visible; straggler glow shows them) |
| **Boss** | Crystal | One per campaign wave, health bar under the crystal's | — |

Every siege mob shows its class as its name when you look at it ("Goon", "Elite Miner", "Wall Wrecker", "Merchant"). Elites are 25% bigger, have **4× health and 2× damage**, and a gold name.

**Aggro rules** (melee / ranged mobs): a mob turns on you if you hit it from within **5 / 16** blocks, or walk within **2 / 6** blocks. It stays on you until **5 seconds** pass without either of you hitting the other, or you get **8 / 24** blocks away. Hitting it again, or it hitting you, refreshes the 5 seconds. A mob that has hit the crystal in the last 3 seconds is **locked on**: every one of those numbers is halved (2.5 / 8 hit range, 1 / 3 proximity, 2.5 s, 4 / 12 leash). Wall Wreckers, Merchants, Jammers and Hexers ignore players entirely. Siege mobs never hurt each other.

**Drops:** none. Each kill has a 2.5% chance of a Goon Bag, and each Elite a 20% chance of an Elite Bag, straight into the killer's inventory (on the ground if a turret or trap got it). Experience still drops.

## Every mob

"Stage" is where it joins the Chud Night roster (stage 1 entries show the night). Cost is the spawn budget it uses. HP is the mod's default before difficulty and elite scaling.

| Mob (`/cs spawn` name) | Entity | Class | Stage | Cost | Notes |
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
| catacombs_zombie | irons_spellbooks:catacombs_zombie | Goon | 4 | 2 | Armoured |
| draugr | cataclysm:draugr | Goon | 4 | 2.5 | |
| siamese | born_in_chaos_v1:siamese_skeletons | Goon | 5 | 3 | Splits in two when killed |
| koboleton | cataclysm:koboleton | Goon | 5 | 2.5 | Fast |
| deepling | cataclysm:deepling | Goon | 6 | 3 | Trident |
| undead_pillager | immersive_pillagers:undead_pillager | Goon (ranged) | 6 | 3 | Crossbow |
| miner | minecraft:zombie + pickaxe | Miner | 1 (2) | 2 | |
| lumberjack | born_in_chaos_v1:zombie_lumberjack | Miner | 2 | 2.5 | |
| termite | born_in_chaos_v1:diamond_termite | Miner | 3 | 3 | Armoured borer |
| inquisitor | illagerinvasion:inquisitor | Miner | 5 | 6 | Shield |
| wall_wrecker | minecraft:ravager (150 HP) | Miner | 4 | 12 | **Wall Wrecker**: a stuck wrecker smashes a 3-wide, 3-high hole every 1.5 s; ignores players |
| kobolediator | cataclysm:kobolediator | Miner | 7 | 18 | Wall wrecker too |
| creeper | minecraft:creeper | Bomber | 1 (2) | 3 | |
| phantom_creeper | born_in_chaos_v1:phantom_creeper | Bomber | 3 | 4 | |
| demoman | born_in_chaos_v1:skeleton_demoman | Bomber (ranged) | 4 | 4 | Throws bombs at players; blasts walls that block it every 6 s |
| ghast | minecraft:ghast | Bomber (flying, ranged) | 5 | 8 | Fireballs break walls |
| builder | minecraft:zombie + cobblestone | Builder | 1 (4) | 2 | |
| plunderer | supplementaries:plunderer | Builder | 3 | 3 | |
| engineer | immersiveengineering:commando | Builder (ranged) | 5 | 5 | Revolver |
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
| door_knight | born_in_chaos_v1:door_knight (2× HP) | Support | 3 | 5 | **Taunt**: takes half the damage aimed at any mob within 6 blocks |
| defuser | born_in_chaos_v1:zombie_fisherman | Support | 3 | 4 | Removes a trap, mine, wire, spike, cobweb, cactus, magma or TNT within 5 blocks every 2 s |
| provoker | illagerinvasion:provoker | Support (ranged) | 4 | 5 | Buffs like the witch |
| medic | raided:necromancer | Support (ranged) | 4 | 5 | Every 5 s heals mobs within 8 for 4 + 5% |
| bulwark | immersiveengineering:bulwark (2× HP) | Support | 6 | 7 | Taunt |
| archivist | illagerinvasion:archivist | Support (ranged) | 6 | 6 | Its own enchant and levitation magic |
| enderman | minecraft:enderman | Hunter | 2 | 4 | Hostile, doesn't steal blocks |
| dread_hound | born_in_chaos_v1:dread_hound | Hunter | 2 | 3 | Fast |
| phantom | minecraft:phantom | Hunter (flying) | 3 | 3 | |
| savager | raided:savager | Hunter | 4 | 4 | Leaps |
| illusioner | minecraft:illusioner | Hunter (ranged) | 4 | 6 | Blinds, decoys |
| vex | minecraft:vex | Hunter (flying) | 5 | 4 | Through walls |
| persecutor | born_in_chaos_v1:scarlet_persecutor | Hunter (flying) | 6 | 6 | |
| endermaptera | cataclysm:endermaptera | Hunter | 7 | 5 | |
| sniper | minecraft:skeleton | Lurker | 1 (6) | 4 | On an 8-high pillar in the ring, 96-block range, 1 s audible draw; waits when nobody is in sight |
| merchant | minecraft:wandering_trader | Lurker | 1 (8) | 4 | **Drains 1 Team Emerald every 2 s**; killing it returns them plus 5 × stage |
| crossbow_sniper | minecraft:pillager | Lurker | 2 | 4 | Pillar sniper |
| blaze | minecraft:blaze | Lurker (flying) | 4 | 5 | Fires at players within 32 |
| jammer | raided:electromancer | Lurker | 4 | 8 | **Jams machines** (below) |
| hexer | illagerinvasion:sorcerer | Lurker | 5 | 8 | **Silences magic** (below) |
| firecaller | illagerinvasion:firecaller | Lurker | 6 | 7 | Fire on players |
| railgunner | immersiveengineering:fusilier | Lurker | 7 | 7 | Pillar railgun sniper |

**Jammer:** while any Jammer is alive, IE gun and chemical turrets and tesla coils, SecurityCraft sentries, pistons, dispensers and droppers stop working, anywhere in the world. Electric sparks mark it.
**Hexer:** while any Hexer is alive, no player can cast Iron's Spells. Enchantment particles mark it.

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
| dead_king | irons_spellbooks:dead_king | 10 | 1000 |

Boss HP also scales with the wave's difficulty (+15% per 1.0 above 1: wave 1 ×1.08, wave 10 ×1.75).

**Testing mobs:** spawn eggs make ordinary mobs that ignore the crystal. Use the debug book or `/cs spawn` (section 9).
