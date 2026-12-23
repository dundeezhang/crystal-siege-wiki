Every night is a Chud Night once the game has started. **Since 0.16.12 it runs from sunset to sunrise:** it starts once the whole sun has gone below the horizon and ends as soon as the first bit of it shows again, **495 seconds** (about 8:15; the day is 705 seconds). Before 0.16.12 it started about 2.5 seconds earlier and ended 2.5 seconds later (500 seconds, with a 700-second day). The horizon is the flat one at eye level: standing on the ground, the land's edge sits a little lower, so the last sliver of sun can still show over it a few seconds into the night, and the first one a few seconds before dawn. The first Chud Night comes **5 minutes** after `/start game`. Mobs come from the **spawn ring** in **cycles** (below) and walk at the crystal. Spawning stops **30 seconds before dawn**; at dawn every remaining chud vanishes.

## Difficulty

**Difficulty** reads **level-night**, from **1-01** to **10-10**: the first number is your level, the second the night, **N-01 to N-10** (since 0.15.0; before, it was N-00 to N-15 with 15 Chud Nights per level).

- **Every level starts at N-01.** Survive a Chud Night and you go one up (N-10 stays N-10); fail one and you go one down (N-01 stays N-01).
- **The campaign wave is forced on the night after you win N-10.** Beating N-10 means you're ready for it. Losing N-10 doesn't force it (you drop to N-09), so a team that keeps losing is never pushed into the wave. You can still start the wave yourself from the crystal menu at any time before that, except during a blood moon or a flood moon (since 0.16.0: survive it first).
- **Win the campaign wave:** the next level, at N-01. **Lose it:** back to N-01 of your level.
- **The sidebar** shows where you are, e.g. **2-03** (since 0.16.1; before, it also showed the level's top, "2-03 / 2-10"). When 3 or fewer wins are left, it adds **Wins to campaign** 3, 2, 1; once N-10 is won, **Next night: Campaign Wave N (forced)** with a countdown. The crystal menu's campaign button says "Forced after enough Chud Night wins", and from 3 wins left how many more it takes.
- **Games from before 0.15.0** were converted once: each step moved up one (1-02 became 1-03, never past N-10), and a team that had already played its 15 Chud Nights has the campaign wave due.

Every non-boss mob has fixed health and damage at every level and night (see [Mobs](mobs.md)). A harder night sends **more** mobs, faster, and the mix gets tougher with the level: tougher mobs replace early ones from level 5 to 7 ([Late-game replacements](mobs.md#late-game-replacements)), new kinds of mob first come on levels 2 to 6 (see [the level mixes](#levels-2-to-10)), more mobs wear better gear, and more mobs are smart.

## Cycles

Since 0.15.0 a night spawns in **cycles** (before, it spent a spawn budget over the night). Each night has one cycle, written **a/b/c/d/e**, that repeats until spawning stops. The tables on this page are the numbers for **4 players**; since 0.16.8 a smaller team gets fewer mobs (see [Team size](#team-size)):

| | |
|---|---|
| **a** | Goons in the first group (zombies, skeletons, spiders and the mobs that replace them; see the Goon class on [Mobs](mobs.md#every-mob)) |
| **b** | Other mobs in the second group: miners, bombers, builders, supports, hunters, lurkers |
| **c** | Seconds from the cycle's first mob to the second group. **0**: both groups at once. **Negative**: the other mobs come first and the goons that many seconds later, so wall breakers can open a hole for the goons |
| **d** | Seconds after the second group starts until the next cycle is due |
| **e** | The next cycle comes early once **e%** of this cycle's mobs are dead |

- **The idea:** the goons set off your traps and soak up your fire, then the stronger mobs come in to do the real damage.
- **Every mob is a fresh random pick** from the night's mix. A 20% skeleton chance can give no skeleton in a cycle, or ten.
- Mobs come a moment apart (to spare the server), each anywhere in the ring.
- **Alive cap:** a new cycle only starts while fewer mobs than the level's cap are alive (50 on level 1 for 4 players), and then it comes in full, even if that takes it over the cap. A mob that rolls a jockey brings its rider on top. Summons (maggots, siamese halves, Elite Goon copies…) count toward the cap.
- **The team size is set when the game starts** (since 0.16.8) and scales a, b and the alive cap; see [Team size](#team-size). Players joining or leaving later don't change it.

Example, **1-10** for 4 players (50/15/1/100/80): the night starts with nobody alive, so the full cycle of 65 comes (50 goons, then 15 others a second later). The next 65 come once 80% of those are dead, or after 100 seconds if fewer than 50 are alive then, whichever is first. For 1 player the same night is 20/6/1/100/80 with an alive cap of 20.

### Team size

**Since 0.16.8 the number of mobs in a Chud Night follows the size of your team.** (From 0.15.0 to 0.16.7 every team got the 4-player numbers, so a small team had a much harder night.)

- **The team size is set when an operator starts the game:** `/start game` and `/start game again` count the players online at that moment, and `/start game reset` counts them when the reset is confirmed and keeps the number for the fresh world. An operator can also pick the size: `/start game <n>`, `/start game again <n>` or `/start game reset <n>` (1 to 8), whoever is online. See [Commands](commands.md).
- **Players joining or leaving later don't change it.** The start message says it in a second line, for example "Mob counts set for 3 players (x2): the players online at the start." (or "chosen by an operator").
- **An operator can change it during a game** with `/cs players <n>`. It applies from the next cycle: a cycle already running keeps its numbers.
- **What scales:** only the goons (a), the other mobs (b) and the alive cap. Each becomes **40%** of the table for 1 player, **60%** for 2, **80%** for 3 and the full table for 4, rounded to the nearest whole mob, never below 1 (a 0 stays 0: 1-01 still has no other mobs). Teams of 5 or more get more than the table: 120% for 5 up to 180% for 8. The "x" in the chat message is the same rule written another way: x1 for 1 player, x1.5 for 2, x2 for 3, x2.5 for 4 (the table), going up by 0.5 per player.
- **What doesn't:** the timings (c, d, e), the mob mixes, the elite and jockey chances, the elite guarantees, mob gear, the pot and other rewards, gates, the spawn ring and the mobs' AI. It applies on every Chud Night: normal, blood moon and flood moon. **Since 0.17.0 campaign waves follow the same team size**, with their own rules (see [Campaign waves](waves.md#how-a-wave-works)).
- **The game already running on the server keeps the 4-player numbers** (a game started before 0.16.8 counts as 4 players) until an operator changes it with `/cs players` or starts a new game.

| Level | Alive cap for 1 / 2 / 3 / 4 players | N-01 a/b for 1 · 2 · 3 · 4 | N-05 a/b for 1 · 2 · 3 · 4 | N-10 a/b for 1 · 2 · 3 · 4 |
|---|---|---|---|---|
| 1 | 20 / 30 / 40 / 50 | 4/0 · 6/0 · 8/0 · 10/0 | 8/3 · 12/4 · 16/6 · 20/7 | 20/6 · 30/9 · 40/12 · 50/15 |
| 2 | 22 / 33 / 44 / 55 | 4/1 · 6/2 · 8/2 · 10/3 | 12/4 · 18/6 · 24/8 · 30/10 | 30/8 · 44/13 · 59/17 · 74/21 |
| 3 | 24 / 36 / 48 / 60 | 5/2 · 7/2 · 10/3 · 12/4 | 13/4 · 20/6 · 26/8 · 33/10 | 33/9 · 49/13 · 66/18 · 82/22 |
| 4 | 26 / 39 / 52 / 65 | 5/1 · 8/2 · 10/2 · 13/3 | 14/4 · 20/5 · 27/7 · 34/9 | 34/8 · 51/11 · 68/15 · 85/19 |
| 5 | 28 / 42 / 56 / 70 | 5/1 · 8/2 · 10/2 · 13/3 | 14/4 · 20/5 · 27/7 · 34/9 | 34/8 · 51/11 · 68/15 · 85/19 |
| 6 | 28 / 42 / 56 / 70 | 5/2 · 7/2 · 10/3 · 12/4 | 14/4 · 20/6 · 27/8 · 34/10 | 34/8 · 50/12 · 67/16 · 84/20 |
| 7 | 30 / 45 / 60 / 75 | 5/2 · 7/2 · 10/3 · 12/4 | 13/4 · 19/7 · 26/9 · 32/11 | 32/9 · 49/14 · 65/18 · 81/23 |
| 8 | 30 / 45 / 60 / 75 | 5/2 · 7/2 · 10/3 · 12/4 | 13/4 · 19/7 · 26/9 · 32/11 | 32/9 · 49/14 · 65/18 · 81/23 |
| 9 | 32 / 48 / 64 / 80 | 5/2 · 7/2 · 10/3 · 12/4 | 6/1 · 10/2 · 13/2 · 16/3 | 33/9 · 49/13 · 66/18 · 82/22 |
| 10 | 32 / 48 / 64 / 80 | 5/2 · 7/2 · 10/3 · 12/4 | 6/1 · 10/2 · 13/2 · 16/3 | 32/9 · 49/14 · 65/18 · 81/23 |

Level 1's other nights are in its table below. `/cs players` shows tonight's numbers for your team next to the table's.

**Download every night:** the nights sheet has all 100 Chud Nights: each level's goon, other-mob and flood moon mixes, mob gear and alive cap, and every night's cycle a/b/c/d/e with a and b for 1 to 4 players: [spreadsheet (.xlsx)](/downloads/crystalsiege-nights-0.17.0.xlsx), one tab per level plus a read-me tab, or [CSV](/downloads/crystalsiege-nights-0.17.0.csv) (opens in any spreadsheet app). Since 0.17.0 the spreadsheet also has the [campaign waves](waves.md), an overview tab and one tab per wave ([waves CSV](/downloads/crystalsiege-waves-0.17.0.csv)). They're the game's own tables, so their numbers are the game's (server build 0.17.0, with the level mixes of 0.16.13).

### Level 1

Goons: **50% zombie, 30% spider, 20% skeleton**. Alive cap **50** (20 / 30 / 40 for 1 / 2 / 3 players). Mob gear: 10% chance, quality 1 (see [Mob gear](#mob-gear)). New mobs join night by night (in bold):

| Night | Cycle a/b/c/d/e (4 players) | a/b for 1 · 2 · 3 players | Other mobs |
|---|---|---|---|
| 1-01 | 10/0/0/30/80 | 4/0 · 6/0 · 8/0 | none, goons only |
| 1-02 | 15/2/5/30/80 | 6/1 · 9/1 · 12/2 | **100% Digger** |
| 1-03 | 20/3/5/30/70 | 8/1 · 12/2 · 16/2 | 70% Digger, **30% creeper** |
| 1-04 | 20/5/5/30/70 | 8/2 · 12/3 · 16/4 | 30% Digger, 30% creeper, **40% Lumberjack** |
| 1-05 | 20/7/5/30/70 | 8/3 · 12/4 · 16/6 | 30% Digger, 30% creeper, 20% Lumberjack, **20% witch** |
| 1-06 | 25/7/5/30/70 | 10/3 · 15/4 · 20/6 | 30% Digger, 20% creeper, 20% Lumberjack, 10% witch, **20% Merchant** |
| 1-07 | 30/9/7/40/70 | 12/4 · 18/5 · 24/7 | 20% Digger, 20% creeper, 20% Lumberjack, 20% witch, 10% Merchant, **10% wolf** |
| 1-08 | 30/10/7/40/70 | 12/4 · 18/6 · 24/8 | 20% Digger, 20% creeper, 20% Lumberjack, 20% witch, 5% Merchant, 5% wolf, **10% sniper** |
| 1-09 | 10/2/2/10/50 | 4/1 · 6/1 · 8/2 | 20% Digger, 25% creeper, 20% Lumberjack, 20% witch, 5% Merchant, 5% wolf, 5% sniper |
| 1-10 | 50/15/1/100/80 | 20/6 · 30/9 · 40/12 | as 1-09 |

Since 0.16.4 creepers first come on 1-03 and Lumberjacks on 1-04 again, as in the original table (in 0.16.1 to 0.16.3 those two nights brought only Diggers, and both first came on 1-05). 1-09 is the odd one: small cycles that come every 10 seconds, or as soon as half are dead.

### Levels 2 to 10

Each level has **one goon mix and one mix of other mobs for all ten nights**, from the mobs that level has (see [Mobs](mobs.md#every-mob)); only the cycle changes from night to night. No maggots come from the ring. Nights come in kinds:

- **Standard:** goons first, then the others.
- **Together:** both groups at once (c = 0).
- **Rush:** the others first, the goons after them (negative c).
- **Goon flood, breach, swarm** and the **finale**, with the biggest cycles: up to 104 mobs in one cycle on the late levels.

Every level has a theme, for example level 8 **Sky siege**, level 9 **Iron wall** and level 10 **Everything at once**. A cycle on levels 2 to 10 holds about as much mob health, counted in the time a team needs to kill it, as level 1's cycle on the same night. About 70% of it is goons.

**The mixes** (since 0.16.13; also in the [nights sheet](#cycles)). Gates and jockeys draw from the same mobs a level has, so they follow. Water mobs on a flood moon come from the [flood mixes](#flood-moon) instead.

| Level | Theme | Goons | Other mobs |
|---|---|---|---|
| 2 | Tunnels and ladders: tunnelers, riggers and the first hunters | zombie 50%, spider 30%, skeleton 20% | Digger 18%, tunneler 13%, creeper 20%, Lumberjack 15%, witch 10%, rigger 8%, wolf 10%, sniper 4%, Merchant 2% |
| 3 | Teleporters and shells: endermen, shulkers and phantoms; defusers take your traps apart | zombie 46%, spider 30%, skeleton 16%, phantom 8% | Digger 14%, tunneler 8%, creeper 16%, Lumberjack 12%, witch 8%, Door Knight 8%, defuser 6%, rigger 6%, wolf 8%, enderman 7%, sniper 3%, shulker 3%, Merchant 1% |
| 4 | Brutes and runners: vindicators, koboletons and alchemists | zombie 40%, spider 25%, skeleton 15%, koboleton 12%, phantom 8% | Digger 12%, tunneler 7%, creeper 13%, Lumberjack 8%, vindicator 12%, witch 5%, Door Knight 5%, defuser 4%, medic 5%, rigger 4%, wolf 6%, enderman 4%, alchemist 7%, sniper 3%, blaze 2%, shulker 2%, Merchant 1% |
| 5 | Breach: the Wall Wrecker, demomen, plunderers and persecutors | zombie 38%, spider 22%, skeleton 15%, koboleton 10%, siamese 8%, phantom 7% | Digger 8%, tunneler 6%, Wall Wrecker 4%, creeper 10%, demoman 8%, ghast 4%, plunderer 8%, vindicator 7%, witch 5%, Door Knight 5%, defuser 4%, medic 4%, rigger 4%, wolf 6%, enderman 4%, alchemist 3%, persecutor 3%, sniper 2%, blaze 2%, shulker 2%, Merchant 1% |
| 6 | The late roster arrives: inquisitors, bulwarks, railgunners, engineers and jammers | zombie 38%, cave spider 22%, skeleton 15%, koboleton 10%, siamese 8%, phantom 7% | inquisitor 8%, tunneler 5%, Wall Wrecker 3%, creeper 8%, demoman 6%, ghast 3%, plunderer 5%, engineer 5%, vindicator 6%, provoker 4%, bulwark 4%, defuser 4%, medic 3%, roper 4%, dread hound 6%, enderman 4%, alchemist 3%, illusioner 3%, vex 4%, persecutor 3%, railgunner 2%, blaze 2%, firecaller 1%, Jammer 2%, shulker 1%, Merchant 1% |
| 7 | Husks and inquisitors: everything is tougher | husk 38%, cave spider 22%, stray 15%, koboleton 10%, siamese 8%, phantom 7% | inquisitor 8%, tunneler 5%, Wall Wrecker 3%, phantom creeper 8%, demoman 6%, ghast 3%, plunderer 5%, engineer 4%, wither skeleton 8%, provoker 5%, bulwark 5%, defuser 4%, medic 3%, roper 4%, dread hound 6%, enderman 4%, alchemist 3%, illusioner 3%, vex 3%, persecutor 2%, railgunner 2%, blaze 2%, firecaller 1%, Jammer 1%, shulker 1%, Merchant 1% |
| 8 | Sky siege: phantoms, ghasts, blazes and persecutors | husk 32%, cave spider 20%, stray 15%, koboleton 10%, siamese 8%, phantom 15% | inquisitor 6%, tunneler 5%, Wall Wrecker 3%, phantom creeper 8%, demoman 5%, ghast 8%, plunderer 5%, engineer 4%, wither skeleton 6%, provoker 4%, bulwark 3%, defuser 3%, medic 3%, roper 3%, dread hound 5%, enderman 4%, alchemist 2%, illusioner 2%, vex 4%, persecutor 6%, railgunner 2%, blaze 5%, firecaller 1%, Jammer 1%, shulker 1%, Merchant 1% |
| 9 | Iron wall: inquisitors, wreckers and phantom creepers in numbers | husk 40%, cave spider 20%, stray 18%, koboleton 8%, siamese 8%, phantom 6% | inquisitor 10%, tunneler 7%, Wall Wrecker 6%, phantom creeper 10%, demoman 7%, ghast 3%, plunderer 5%, engineer 5%, wither skeleton 8%, provoker 4%, bulwark 5%, defuser 4%, medic 3%, roper 3%, dread hound 3%, enderman 3%, alchemist 2%, illusioner 2%, vex 2%, persecutor 1%, railgunner 2%, blaze 1%, firecaller 1%, Jammer 1%, shulker 1%, Merchant 1% |
| 10 | Everything at once | husk 36%, cave spider 20%, stray 16%, koboleton 10%, siamese 10%, phantom 8% | inquisitor 8%, tunneler 5%, Wall Wrecker 4%, phantom creeper 8%, demoman 6%, ghast 4%, plunderer 4%, engineer 4%, wither skeleton 7%, provoker 5%, bulwark 4%, defuser 3%, medic 4%, roper 4%, dread hound 5%, enderman 4%, alchemist 3%, illusioner 3%, vex 3%, persecutor 3%, railgunner 3%, blaze 2%, firecaller 1%, Jammer 1%, shulker 1%, Merchant 1% |

**What changed in 0.16.13:** endermen and shulkers first come on level 3 (endermen were on level 2, shulkers from level 5); koboletons and alchemists on level 4 (they were on level 3); the Wall Wrecker, demomen and persecutors on level 5 (wreckers and demomen were on level 4, persecutors from level 6); engineers on level 6 (from 5) and illusioners, Jammers and vexes on level 6 (from 4). On level 6 the inquisitor, bulwark and railgunner take over from the Digger, Door Knight and sniper (a level earlier than before). The archivist is gone; its 2–3% on levels 6 to 10 went to other mobs of the level. Levels 3 to 6 have new themes: level 3 was "Fast feet", level 4 "Breach: the Wall Wrecker, demomen and brutes", level 5 "Siege engineers" and level 6 "cave spiders, provokers, ropers and dread hounds".

On a [flood moon](#flood-moon) the night keeps its cycle, alive cap (scaled for your team size) and mob gear, but the mobs come from the level's water-mob mixes instead.

## Mob gear

Since 0.15.0, in Chud Nights, mobs that can wear armour (the "gear" mobs on [Mobs](mobs.md#every-mob), never bosses) spawn bare and then roll the level's **gear chance** for armour and a weapon. **Vanilla items only**: no armour or weapons from other mods.

| Level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Gear chance | 10% | 15% | 20% | 25% | 30% | 35% | 40% | 45% | 50% | 60% |
| Armour | leather | leather | chainmail | chainmail | iron | iron | diamond | diamond | netherite | netherite |
| Sword or axe | stone | stone | stone | iron | iron | iron | diamond | diamond | netherite | netherite |

Each level also has a **gear quality** from 1 to 10 (1 on level 1). Quality picks the material, armour from leather through chainmail, iron and diamond to netherite, and a sword or axe from stone through iron and diamond to netherite, and the chance of an enchantment: none at quality 1, always at 10 (enchanted as at an enchanting table, level 5 to 40). Diggers and other miners keep their pickaxes and riggers their golden swords.

**Campaign waves** use the same gear as the level's Chud Nights since 0.17.0. Gate Pearls keep the gear they had before 0.15.0 (enchanted more often at higher levels: 5% a piece at level 1 up to 27.5% at level 10), but any armour or weapon from another mod is taken off them too.

**No gear better than the level's** (since 0.16.1): no siege mob, nor anything a siege mob leaves behind (maggots and other summons), wears armour or holds a sword, axe or tool better than that level's Chud Night gear, in Chud Nights, campaign waves and gates alike. Armour: leather on levels 1–2, chainmail or gold on 3–4, iron on 5–6, diamond on 7–8, netherite on 9–10. Swords, axes and tools: wood, stone or gold on levels 1–3, iron on 4–6, diamond on 7–8, netherite on 9–10. So there's **no iron before level 3 and no diamond before level 6**. Anything better is taken off at once, and gear is checked again every second. Bows, crossbows and tridents aren't limited, miners keep their pickaxes (iron, diamond on an Elite) and riggers their golden swords, and bosses keep their own gear. **Nothing modded or affixed**: armour from other mods and anything with Apotheosis affixes are taken off every siege mob and summon; a mob from another mod may still hold its own weapons (the engineer its revolver and shield). **Since 0.17.3 an archer whose bow or crossbow is taken off this way gets a plain vanilla one back** (skeletons and strays a bow, crossbow mobs a crossbow); before, some skeletons were left holding nothing and never shot.

## New mobs are announced

The first time a kind of mob comes in a Chud Night this game, everyone gets a line in chat, for example **"New Bomber: Creeper, blows up your walls."** (since 0.15.0). There's none for zombies, skeletons, spiders or maggots, and none in campaign waves or gates. A new game starts the list again.

## Other rules

| | |
|---|---|
| Spawn ring | 8 blocks wide: 28–36 blocks from the crystal on level 1, moving **4 blocks out** each time you win a campaign wave (32–40 at level 2, 48–56 at level 6, **64–72 at level 10**, 68–76 once wave 10 is won). Before 0.16.7 it moved 8 blocks a level (100–108 at level 10) |
| Stats | Fixed per mob (since 0.12.0): health and damage don't change with the level or night. Elites have 4× health and 2× damage |
| Elites | **1% per tier** (1% at tier 1, 10% at tier 10); ×4 on a blood moon (40% at tier 10), the normal chance on a flood moon. You hear an ominous trial-spawner sound where an elite appears, up to about 48 blocks away (once per group). |
| Elite guarantees | From **level 2**, every Chud Night has at least one Elite by 7:00. From **level 7**, the first miner and the first bomber to come after 5:00 come as **Elites**, if no Elite Miner or Elite Bomber has come yet (since 0.15.0 the night no longer forces a miner or bomber to spawn, so a night may have neither) |
| Jockeys | Same chance, rolled separately: the spawned mob gets a rider on top. **Since 0.16.4 the rider comes from tonight's mix**: half the time from tonight's goons, half from tonight's other mobs, each by tonight's percentages (all goons on a goons-only night like 1-01). Before, it could be anything this level had unlocked, so creepers and Lumberjacks rode in on 1-02. Each rolls its own elite chance. Never a boss or lurker, and the rider never flies; since 0.14.0 bombers can be in one again. The rider comes on top of the cycle and counts toward the alive cap. Killing one leaves the other. **No jockeys on a flood moon.** See [Jockeys](mobs.md#intelligence) |
| Gear you need | Level 1: stone sword, leather to chainmail, bamboo spikes, cactus, crossbow turrets. Level 2: iron sword, chainmail. Level 3: gun turrets (with a lever). Level 5: diamond, Rare/Epic affixes, cannons, a revolver, chemical turrets. Level 10: netherite, Legendary/Mythic, gun and chemical turrets |
| Empty server | The clock stops while nobody is online, so nights don't pass unattended. |

## How hard

**Since 0.15.0 nights are much busier and harder.** The next cycle comes as fast as you kill (the e%), so you never get ahead of a night. In our simulations of a team fighting at the crystal:

- A night brings about 1.5 to 3 times as many mobs as before: on level 1 about 370 mobs at 1-01 and 520 at 1-10 (before: about 110 on the first night).
- **Build walls** (they don't help on a [flood moon](#flood-moon), where every mob swims). With no walls, levels 1 to 3 were lost on every night from N-02 on (levels 1 and 2 even on N-01), and N-10 was lost on every level.
- With walls, N-01 held on every level and N-05 on every level from 4 up (lost on levels 1 to 3). N-10 was lost on levels 1 to 9 and held only on level 10.
- **Since 0.16.7 nights are harder from level 2 on**, because the spawn ring is closer (see [Other rules](#other-rules)): mobs walk 4 blocks less at level 2 and 36 less at level 10 (about 66 blocks instead of 102), so they reach the crystal sooner. In our simulations open nights N-05 to N-10 did about 1.3 to 2 times the damage of 0.16.6 on most levels, and walled N-10 on levels 8 and 9 went from holding to falling. Level 1 and N-01 nights are unchanged.
- **Since 0.16.8 a smaller team gets fewer mobs** (see [Team size](#team-size)). In our simulations, which give each player the same damage, 2 and 3 players came out close to 4 players on most nights. **1 player is still clearly harder than 4**, though much easier than the full 4-player night would be alone: one player has a quarter of a team's damage but faces 40% of its mobs. Where 4 players held, 1 player often didn't (for example a walled 4-05). The simulations have no turrets, traps or repairs, so they probably make one player look worse off than they are.
- **Since 0.16.11 the server plays on Normal instead of Hard**, so every mob hit on the crystal does two thirds of what it did (the numbers above were on Hard). Nights themselves weren't changed. In our simulations, counting the nights where the crystal lost less than its recommended max HP (levels 1 to 10, nights N-01, N-05 and N-10, 30 in all): with no walls 1 player went from 4 to 8, 2 and 3 players from 9 to 10, 4 players from 10 to 11; with walls 1 to 3 players held as many as before (11, 17, 18) and 4 players one more (18 to 19). For example a 4-player open 3-01 went from 79% of the recommended HP to 53%, and an 8-05 from 141% to 94%. The simulations still leave skeletons shooting as often as on Hard, so real nights should go a little better.
- **Since 0.16.12 nights are about 5 seconds shorter**, so they spawn for about 465 seconds instead of 470 (mobs come just as fast). In our simulations about 1% fewer mobs spawned and the crystal lost about 1% less, for every team size, open or walled; no night went from lost to held or the other way.
- **Since 0.16.13 levels 3 and 4 are easier, level 5 a little harder and level 6 harder** (see [the mixes](#levels-2-to-10)). In our simulations most level-3 and level-4 nights did about 5–20% less damage to the crystal, and 4-01 and a walled 4-05 far less (a walled 4-05 for 3 or 4 players went to almost nothing), but 3-01 did more for 2 to 4 players, now that endermen and shulkers come. Level 5 did about 2–5% more and level 6 about 5–15% more: the inquisitor has 2.5 times the Digger's health and the bulwark 1.5 times the Door Knight's. Levels 7 to 10 moved by less than 4%. The simulations don't model walls being broken, jamming or flying beyond how long walls hold, so the Wall Wrecker and Jammer moves are only partly in these numbers.
- **Since 0.17.7 melee crowds hit walls down** (see [Mobs hitting walls](mobs.md#mobs-hitting-walls)), so the walled numbers above are now on the kind side. In our simulations with 4 players and walls of one material, a cobblestone wall first opened after about 3.5 minutes on 1-05, about a minute on 5-10 and about 3 minutes on 10-10; bricks opened only on 5-10, and white concrete and deepslate held on all three. On 5-10 the crystal took about 2.4 times its old damage behind cobblestone (still about half of what it takes with no walls), about a quarter more behind bricks and the same behind concrete. Behind cobblestone, 1-05 with 4 players took about 30% more and 10-10 with 1 player about 17% more; 10-10 with 4 players, which a cobblestone wall used to hold with almost no damage, now cost about 2.6 times the recommended HP. Behind bricks or better, levels 1 and 10 barely changed. A wall of your level's material still buys real time, and a better one buys more.
- These are simulations, not real games (they leave out jockeys, summons and splitting mobs); the numbers will be tuned after playtests.

## Dawn

**If the crystal survived:**

1. **The pot pays out.** Each player who was within 100 blocks of the crystal for at least half the night is a participant. **Each participant gets as many Wave Bags as the night's number** (since 0.15.0): 1 for N-01, 5 for N-05, 10 for N-10, so 2-06 gives six Tier 2 bags each. A level won straight through, 1 to 10, is 55 Wave Bags each. **Goon Bags**, one per 12 kill points (a kill is 1 point, an elite 3; the remainder carries to the next night), are split by kill points (since 0.9.3): each participant gets bags × (their points + 2) ÷ everyone's (points + 2), rounded down, and any leftover bags go to whoever was closest to the next one (exact ties at random). Example: 5 Goon Bags at 35 vs 28 kills is always 3 and 2. Only last hits count as your points; turret and trap kills help the team pot but nobody's own points.
2. **Team Emeralds:** 10 + 4 × level (doubled on a blood moon or a flood moon).
3. Traders restock.

Bags from the pot are the current **tier** (level 1 = Tier 1, after the first campaign wave Tier 2, …). Kill credit goes to whoever lands the **finishing blow**. Turret, trap and lava kills still add to the pot (more Goon Bags), but not to anyone's share.

**If the crystal breaks,** the night fails at once and it becomes the next morning: the chuds retreat, the pot is lost (Goon and Elite Bags that dropped during the fight are yours to keep), the crystal loses 20% of its max HP and reforms at 30% of the new max (see [Crystal](crystal.md)), and difficulty drops a step (never below N-01). **A failed blood moon doesn't cost max HP** (since 0.12.5), and neither does a failed flood moon (since 0.16.0): the crystal reforms at 30% of the same max; everything else is the same.

## Blood moon

Each Chud Night has a **5%** chance to be a blood moon: a large BLOOD MOON title, a chat announcement (with the Elite chance for your tier) and a sidebar line. **Elite and jockey chances are ×4** (4% each at tier 1, 40% at tier 10), so expect Elite Bags from kills. Surviving pays the normal pot plus **double Team Emeralds**. Losing one doesn't lower the crystal's max HP (since 0.12.5), unlike an ordinary failed night. The moon itself stays white (see Known limits).

A night is never both a blood moon and a flood moon. **Since 0.16.0 a blood or flood moon stays one after a server restart** in the middle of the night (before, a restart forgot the blood moon). You can't start a campaign wave from the crystal menu during either: the button and the vote say "Not during a blood moon: survive it first." (or flood moon).

## Flood moon

**Since 0.16.0.** From **level 2**, each Chud Night has a **5%** chance to be a flood moon, and from **level 6** one of every level's Chud Nights is a flood moon for sure: one of its 2nd to 8th nights, picked at random when the level starts. There's no warning beforehand: you find out at nightfall.

**The night:** a blue **FLOOD MOON** title, an aqua chat line explaining it, an eerie underwater sound and a blue **FLOOD MOON** line on the sidebar. Then **the sea rises**: over about **30 seconds** (since 0.16.2; 10 seconds before) water fills every open block from the crystal's bedrock pad up to **75 blocks above the pad**, out to **the red spawn ring's outer edge**: 36 blocks from the crystal on level 1 and 4 blocks further each level (40 blocks out on level 2, 56 on level 6, 72 on level 10). Since 0.16.7 the sea and the ring line up again, so the whole ring is under water, and after you win wave 10 the sea follows the ring out to 76 (it stopped at 72 before). (In 0.16.2 to 0.16.6 the sea was the same size but the ring was further out from level 2; in 0.16.0 and 0.16.1 the sea went out to the old ring's edge, 108 blocks at level 10, and 100 blocks above the crystal.) Everything under the pad stays as it was.

- **You can breathe and see under water all night:** Water Breathing and, since 0.17.3, **Night Vision**, both topped up every second so they never blink. Under water you see the sea floor and the mobs instead of dark murk, and above it the night sea is lit. Night Vision only changes what you see. When the water drains, when you log out or when you go to another dimension, only these effects go; a Water Breathing or Night Vision potion you drank yourself keeps running. The same goes for campaign wave 8.
- **Your blocks stay.** Only air, flowing water and things like grass, snow layers and fire become water. Torches, rails, redstone and other blocks you placed stay put (as dry pockets in the water), and the sea stands still: it doesn't flow or wash anything away.
- **Lava turns to stone for good:** lava sources become obsidian and flowing lava cobblestone, and lava you pour into the sea during the night turns to obsidian too. So no lava traps or moats on a flood moon.
- **Corpses stay put:** a player's corpse in the water doesn't float or sink, and drops to the ground when the water is gone.
- **At dawn the water drains**, top down, in about 6 seconds on level 1 and about 18 on level 10 (also when the night fails or is stopped). Water that was there before the flood (your water sources, waterlogged slabs and stairs) comes back. Blocks you placed during the night stay.

**The mobs: only water mobs, and they swim.** No builders, no jockeys. Walls and moats don't hold a flood moon: every mob swims over them. **Since 0.16.7 mobs come up from the sea floor in the red spawn ring**, the same ring as on a normal night (48–56 blocks from the crystal on level 6, 64–72 on level 10), and the night's chat line says "Chuds come up from the sea floor in the red ring". (In 0.16.2 to 0.16.6 they came from a band 2 to 8 blocks inside the water's edge, 64–70 blocks out on level 10.) Like on a normal night, your turrets shoot them once they've crossed the ring's inner edge. They come in the night's usual cycles (same cycle, alive cap and mob gear as a normal night at that difficulty), drawn from the level's flood mixes. The mobs and what they do are on [Mobs](mobs.md#flood-moon-mobs).

| Level | Goons | Other mobs |
|---|---|---|
| 1 | none: level 1 has no flood moons | none |
| 2 | drowned 80%, lionfish 20% | guardian 70%, deepling angler 30% |
| 3 | drowned 70%, lionfish 30% | guardian 55%, deepling angler 45% |
| 4 | drowned 55%, lionfish 25%, deepling 20% | guardian 45%, deepling angler 35%, deepling brute 20% |
| 5 | drowned 50%, lionfish 20%, deepling 30% | guardian 35%, deepling angler 25%, deepling brute 30%, deepling priest 10% |
| 6 | drowned 45%, lionfish 20%, deepling 35% | guardian 30%, deepling angler 22%, deepling brute 25%, deepling priest 15%, deepling warlock 5%, elder guardian 3% |
| 7 | drowned 45%, lionfish 20%, deepling 35% | guardian 25%, deepling angler 18%, deepling brute 22%, deepling priest 12%, deepling warlock 10%, coral golem 10%, elder guardian 3% |
| 8 | drowned 40%, lionfish 20%, deepling 40% | guardian 22%, deepling angler 16%, deepling brute 22%, deepling priest 12%, deepling warlock 12%, coral golem 12%, elder guardian 4% |
| 9 | drowned 35%, lionfish 20%, deepling 45% | guardian 20%, deepling angler 15%, deepling brute 20%, deepling priest 12%, deepling warlock 12%, coral golem 12%, coralssus 5%, elder guardian 4% |
| 10 | drowned 30%, lionfish 20%, deepling 50% | guardian 18%, deepling angler 14%, deepling brute 20%, deepling priest 12%, deepling warlock 13%, coral golem 13%, coralssus 6%, elder guardian 4% |

**Your defenses under water:** arrows, guns and turret shots fly much shorter, explosions break no blocks, fire goes out and lava turns to obsidian. Turrets still fire. Melee, spikes and cactus work as usual. Details on [Defenses](defenses.md#under-water-flood-moons).

**Rewards:** the normal pot, plus **double Team Emeralds** at dawn (52 instead of 26 on level 4), and siege mobs killed during a flood moon drop **double experience** (summons still drop none). Elites come at the normal chance (not ×4 like a blood moon). **Losing one costs no max HP**, like a blood moon: the crystal reforms at 30% of the same max.

**How hard:** in our simulations a flood moon is much harder than a night behind walls, since walls hold nobody, and harder than a night with no walls on most levels and nights (on level 10's N-10 they came out about the same). Since 0.16.7 its mobs start in the ring, 1 block further out than 0.16.2's band, so it came out 1–3% easier than in 0.16.2 to 0.16.6; normal nights got harder at the same time (see [How hard](#how-hard)). The simulations leave out the weaker weapons under water, so the real night is probably harder still. Nobody has played one in a real game yet.

**Kill the guardians first** (since 0.16.13): a guardian no longer attacks; its beam makes the strongest mob it can see very hard to kill (see [Guardian](mobs.md#flood-moon-mobs)). In our simulations a flood moon where the guardians were left alive did 1.5 to 4 times the crystal damage of 0.16.12, while a team that killed each guardian first (30 health, and it doesn't fight back) took 0–15% more than in 0.16.12.

**Lag:** since 0.16.2 the sea is about a third of its old size at level 10 (about 1.2 million blocks of water instead of 3.7 million) and rises more slowly and evenly, so the rise and drain cost the server much less. On a test server with nobody on there was still the odd hitch of up to a third of a second. See [Known limits](known-limits.md).
