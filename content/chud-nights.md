Every night is a Chud Night once the game has started. **Since 0.16.12 it runs from sunset to sunrise:** it starts once the whole sun has gone below the horizon and ends as soon as the first bit of it shows again, **495 seconds** (about 8:15; the day is 705 seconds). Before 0.16.12 it started about 2.5 seconds earlier and ended 2.5 seconds later (500 seconds, with a 700-second day). The horizon is the flat one at eye level: standing on the ground, the land's edge sits a little lower, so the last sliver of sun can still show over it a few seconds into the night, and the first one a few seconds before dawn. The first Chud Night comes **5 minutes** after `/start game`. Mobs come from the **spawn ring** in **cycles** (below) and walk at the crystal. Spawning stops **30 seconds before dawn**; at dawn every remaining chud vanishes. Since 0.19.2 the last 5 or fewer glow green in those 30 seconds and the sidebar points at them (see [The last mobs](#the-last-mobs)).

## Difficulty

**Since 0.18.0 the game has 50 levels of 3 Chud Nights each** (before, 10 levels of 10 nights). **Difficulty** reads **level-night**, from **1-01** to **50-03**: the first number is your level, the second the night of the level, **L-01, L-02 or L-03**. The sidebar shows, for example, **Level 23** and **Difficulty 23-02**.

- **Every level starts at L-01.** Survive a Chud Night and you go one step up; **win L-03 and the next level starts** at L-01. Fail a night and you go one step down (L-01 stays L-01).
- **Every 5th level ends in a campaign wave:** on levels 5, 10 … 50, winning L-03 forces the next campaign wave on the following night, **wave n after level 5 × n** (wave 1 after level 5, wave 10 after level 50). Losing L-03 doesn't force it (you drop to L-02), so a team that keeps losing is never pushed into the wave.
- **Win the campaign wave:** the level after it starts, at L-01 (level 6 after wave 1 … level 46 after wave 9). **Lose it:** back to L-01 of your level.
- **Start the wave early and skip ahead:** you can start your next campaign wave from the crystal menu at any time, except during a [moon](#moons) (since 0.16.0: survive it first). **Win it and you go straight to the level after that wave**: win Wave 1 at level 3 and you're on level 6, with wave 2 next. Lose it and you're back at L-01 of the level you were on.
- **Beating wave 10 wins the game**, also when you start it early, before level 50. The game then stays at level 50, and Chud Nights carry on at Tier 10.
- **The sidebar** shows where you are, e.g. **23-02** (since 0.16.1 without the level's top). When 3 or fewer wins are left before the forced wave (from L-01 of a wave's level), it adds **Wins to campaign** 3, 2, 1; once that level's L-03 is won, **Next night: Campaign Wave N (forced)** with a countdown. The crystal menu's campaign button says "Forced after enough Chud Night wins", from 3 wins left how many more it takes, and "Forced tonight." once it's due.
- **Your bag tier is the campaign wave you're heading for:** Tier 1 on levels 1–5, Tier 2 on 6–10 … Tier 10 on 46–50 (see [Loot bags](loot-bags.md#tiers)).
- **Games from before 0.18.0** were moved once to the matching point of the new levels, with the same campaign wave next, the same bag tier and ring, at about the same share of the way to that wave: the old 2-01 became 6-01, 2-03 became 7-01, 2-10 became 10-02, and the old level 3 became levels 11–15. A campaign wave that was due stays due. (Games from before 0.15.0, with 15 nights a level, had already been converted once.)

Every non-boss mob has fixed health and damage at every level and night (see [Mobs](mobs.md)). A harder night sends **more** mobs, faster, and the mix gets tougher with the [mob level](#levels-and-the-night-tables): tougher mobs replace early ones from mob level 5 to 7 ([Late-game replacements](mobs.md#late-game-replacements)), new kinds of mob first come on mob levels 2 to 6 (see [the mixes](#mob-levels-2-to-10)), more mobs wear better gear, and more mobs are smart.

## Levels and the night tables

**Each level is a bigger step up than the one before** (since 0.18.0). The first levels are very easy, and level 50's last night is as hard as the old last night, 10-10. Every night is placed on the **night tables**: the 100 nights of the old ten levels, 1-01 to 10-10, which are unchanged (they're on this page below, and in the [nights sheet](#cycles)).

- **Levels 1 to 12 are a smaller 1-01:** goons only, with fewer of them. For 4 players: **5 goons a cycle** and an alive cap of **25** at level 1 (2 goons and a cap of 10 for one player), growing slowly to the full 1-01 (10 goons, cap 50) at level 12. The mob gear chance is smaller too: 5% at level 1, 10% at level 12.
- **From level 13** each night falls between two nights of the tables and gets numbers in between: the goons (a), the other mobs (b), the wait for the next cycle (d), the alive cap and the gear chance. The rest (the mixes, c, e, gear quality, the theme) comes from the nearer of the two. The first other mob, the Digger, comes on level 13 (the old 1-02), creepers on 14 and Lumberjacks on 15.
- **Mob level:** the table level (1 to 10) a night's nearest table night belongs to. It sets the night's mob mixes and flood moon mixes, which mobs have been replaced, how many mobs are smart, the mob gear, the Elite and jockey chance (1% per mob level) and the guaranteed Elites. Wherever this wiki gives a mob or a rule "from level N" of the tables, it means mob level N.
- [Team size](#team-size) scales the goons, other mobs and alive cap of every night as before.
- **Your bag tier, the spawn ring and the Team Emeralds** go by the campaign wave you're heading for, not by the mob level (see [Dawn](#dawn) and [Other rules](#other-rules)).

| Levels | Wave after | Bag tier | Spawn ring | Nights play like (table nights) | Mob level |
|---|---|---|---|---|---|
| 1–5 | 1 (after 5-03) | 1 | 28–36 | 0.50 to 0.58 × 1-01 | 1 |
| 6–10 | 2 (after 10-03) | 2 | 32–40 | 0.60 to 0.86 × 1-01 | 1 |
| 11–15 | 3 (after 15-03) | 3 | 36–44 | 0.89 × 1-01 to 1-05 | 1 |
| 16–20 | 4 (after 20-03) | 4 | 40–48 | 1-05 to 2-02 | 1; 2 on level 20 |
| 21–25 | 5 (after 25-03) | 5 | 44–52 | 2-02 to 3-01 | 2; 3 from 25-02 |
| 26–30 | 6 (after 30-03) | 6 | 48–56 | 3-02 to 4-03 | 3; 4 on level 30 |
| 31–35 | 7 (after 35-03) | 7 | 52–60 | 4-04 to 5-06 | 4; 5 from 33-03 |
| 36–40 | 8 (after 40-03) | 8 | 56–64 | 5-07 to 7-02 | 5; 6 from 37-02; 7 from 40-02 |
| 41–45 | 9 (after 45-03) | 9 | 60–68 | 7-03 to 8-10 | 7; 8 from 43-02 |
| 46–50 | 10 (after 50-03) | 10 | 64–72 | 9-01 to 10-10 | 9; 10 from 48-03 |

**Level by level** (the first and last night of each level on the tables; "× 1-01" is a smaller 1-01):

| Level | L-01 to L-03 | Level | L-01 to L-03 | Level | L-01 to L-03 | Level | L-01 to L-03 | Level | L-01 to L-03 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0.50 × 1-01 | 11 | 0.89–0.94 × 1-01 | 21 | 2-02 to 2-04 | 31 | 4-04 to 4-05 | 41 | 7-03 to 7-06 |
| 2 | 0.50–0.51 × 1-01 | 12 | 0.97 × 1-01 to 1-01 | 22 | 2-04 to 2-05 | 32 | 4-06 to 4-08 | 42 | 7-07 to 7-09 |
| 3 | 0.52–0.53 × 1-01 | 13 | 1-02 | 23 | 2-06 to 2-07 | 33 | 4-09 to 5-01 | 43 | 7-10 to 8-03 |
| 4 | 0.53–0.55 × 1-01 | 14 | 1-03 | 24 | 2-08 to 2-09 | 34 | 5-02 to 5-04 | 44 | 8-04 to 8-06 |
| 5 | 0.56–0.58 × 1-01 | 15 | 1-04 to 1-05 | 25 | 2-10 to 3-01 | 35 | 5-04 to 5-06 | 45 | 8-08 to 8-10 |
| 6 | 0.60–0.62 × 1-01 | 16 | 1-05 to 1-06 | 26 | 3-02 to 3-03 | 36 | 5-07 to 5-09 | 46 | 9-01 to 9-04 |
| 7 | 0.64–0.67 × 1-01 | 17 | 1-06 to 1-07 | 27 | 3-04 to 3-06 | 37 | 5-10 to 6-02 | 47 | 9-05 to 9-08 |
| 8 | 0.69–0.73 × 1-01 | 18 | 1-08 to 1-09 | 28 | 3-06 to 3-08 | 38 | 6-03 to 6-06 | 48 | 9-09 to 10-02 |
| 9 | 0.75–0.79 × 1-01 | 19 | 1-09 to 1-10 | 29 | 3-09 to 3-10 | 39 | 6-07 to 6-09 | 49 | 10-03 to 10-06 |
| 10 | 0.81–0.86 × 1-01 | 20 | 2-01 to 2-02 | 30 | 4-01 to 4-03 | 40 | 6-10 to 7-02 | 50 | 10-07 to 10-10 |

Operators see tonight's table night in `/cs status` ("today's 2-06"). The nights after each campaign wave don't restart gently the way the old N-01 nights did: the curve keeps rising, so from wave 5 on the first nights after a wave can be harder than the old game's at the same point (see [How hard](#how-hard)).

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
- **Alive cap:** a new cycle only starts while fewer mobs than the night's cap are alive (25 on level 1 and 50 at table night 1-01, for 4 players), and then it comes in full, even if that takes it over the cap. A mob that rolls a jockey brings its rider on top. Summons (maggots, siamese halves, Elite Goon copies…) count toward the cap.
- **The team size is set when the game starts** (since 0.16.8) and scales a, b and the alive cap; see [Team size](#team-size). Players joining or leaving later don't change it.

Example, table night **1-10** (level 19's last night) for 4 players (50/15/1/100/80): the night starts with nobody alive, so the full cycle of 65 comes (50 goons, then 15 others a second later). The next 65 come once 80% of those are dead, or after 100 seconds if fewer than 50 are alive then, whichever is first. For 1 player the same night is 20/6/1/100/80 with an alive cap of 20.

### Team size

**Since 0.16.8 the number of mobs in a Chud Night follows the size of your team.** (From 0.15.0 to 0.16.7 every team got the 4-player numbers, so a small team had a much harder night.)

- **The team size is set when an operator starts the game:** `/start game` and `/start game again` count the players online at that moment, and `/start game reset` counts them when the reset is confirmed and keeps the number for the fresh world. An operator can also pick the size: `/start game <n>`, `/start game again <n>` or `/start game reset <n>` (1 to 8), whoever is online. See [Commands](commands.md).
- **Players joining or leaving later don't change it.** The start message says it in a second line, for example "Mob counts set for 3 players (x2): the players online at the start." (or "chosen by an operator").
- **An operator can change it during a game** with `/cs players <n>`. It applies from the next cycle: a cycle already running keeps its numbers.
- **What scales:** only the goons (a), the other mobs (b) and the alive cap. Each becomes **40%** of the table for 1 player, **60%** for 2, **80%** for 3 and the full table for 4, rounded to the nearest whole mob, never below 1 (a 0 stays 0: goons-only nights still have no other mobs). Teams of 5 or more get more than the table: 120% for 5 up to 180% for 8. The "x" in the chat message is the same rule written another way: x1 for 1 player, x1.5 for 2, x2 for 3, x2.5 for 4 (the table), going up by 0.5 per player.
- **What doesn't:** the timings (c, d, e), the mob mixes, the elite and jockey chances, the elite guarantees, mob gear, the pot and other rewards, gates, the spawn ring and the mobs' AI. It applies on every Chud Night: normal nights and every [moon](#moons) (on a swarm moon the doubled cycles and cap are doubled from these numbers). **Since 0.17.0 campaign waves follow the same team size**, with their own rules (see [Campaign waves](waves.md#how-a-wave-works)).
- **The game already running on the server keeps the 4-player numbers** (a game started before 0.16.8 counts as 4 players) until an operator changes it with `/cs players` or starts a new game.

| Table level | Alive cap for 1 / 2 / 3 / 4 players | N-01 a/b for 1 · 2 · 3 · 4 | N-05 a/b for 1 · 2 · 3 · 4 | N-10 a/b for 1 · 2 · 3 · 4 |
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

These are the night tables' numbers (N-01, N-05 and N-10 of each table level); a night between two table nights gets numbers in between (see [Levels and the night tables](#levels-and-the-night-tables)). Table level 1's other nights are in its table below. `/cs players` shows tonight's numbers for your team next to the table's.

**Download the night tables:** the nights sheet has all 100 table nights (since 0.18.0 the levels are placed on them, see [Levels and the night tables](#levels-and-the-night-tables)): each level's goon, other-mob and flood moon mixes, mob gear and alive cap, and every night's cycle a/b/c/d/e with a and b for 1 to 4 players: [spreadsheet (.xlsx)](/downloads/crystalsiege-nights-0.17.0.xlsx), one tab per level plus a read-me tab, or [CSV](/downloads/crystalsiege-nights-0.17.0.csv) (opens in any spreadsheet app). Since 0.17.0 the spreadsheet also has the [campaign waves](waves.md), an overview tab and one tab per wave ([waves CSV](/downloads/crystalsiege-waves-0.17.0.csv)). They're the game's own tables, so their numbers are the game's (server build 0.17.0, updated for 0.20.3, which took the Merchant out).

### Table level 1

Played on levels 1 to 19 (levels 1 to 12 as a smaller 1-01, see above). Goons: **50% zombie, 30% spider, 20% skeleton**. Alive cap **50** (20 / 30 / 40 for 1 / 2 / 3 players). Mob gear: 10% chance, quality 1 (see [Mob gear](#mob-gear)). New mobs join night by night (in bold):

| Night | Cycle a/b/c/d/e (4 players) | a/b for 1 · 2 · 3 players | Other mobs |
|---|---|---|---|
| 1-01 | 10/0/0/30/80 | 4/0 · 6/0 · 8/0 | none, goons only |
| 1-02 | 15/2/5/30/80 | 6/1 · 9/1 · 12/2 | **100% Digger** |
| 1-03 | 20/3/5/30/70 | 8/1 · 12/2 · 16/2 | 70% Digger, **30% creeper** |
| 1-04 | 20/5/5/30/70 | 8/2 · 12/3 · 16/4 | 30% Digger, 30% creeper, **40% Lumberjack** |
| 1-05 | 20/7/5/30/70 | 8/3 · 12/4 · 16/6 | 30% Digger, 30% creeper, 20% Lumberjack, **20% witch** |
| 1-06 | 25/7/5/30/70 | 10/3 · 15/4 · 20/6 | 38% Digger, 25% creeper, 25% Lumberjack, 12% witch |
| 1-07 | 30/9/7/40/70 | 12/4 · 18/5 · 24/7 | 23% Digger, 22% creeper, 22% Lumberjack, 22% witch, **11% wolf** |
| 1-08 | 30/10/7/40/70 | 12/4 · 18/6 · 24/8 | 21% Digger, 21% creeper, 21% Lumberjack, 21% witch, 5% wolf, **11% sniper** |
| 1-09 | 10/2/2/10/50 | 4/1 · 6/1 · 8/2 | 21% Digger, 27% creeper, 21% Lumberjack, 21% witch, 5% wolf, 5% sniper |
| 1-10 | 50/15/1/100/80 | 20/6 · 30/9 · 40/12 | as 1-09 |

**Since 0.20.3 there are no Merchants.** They were 20% of 1-06's other mobs, 10% of 1-07's, 5% from 1-08 to 1-10, 2% on mob level 2 and 1% on mob levels 3 to 10; other mobs of the same mix took their share.

Since 0.16.4 creepers first come on 1-03 and Lumberjacks on 1-04 again, as in the original table (in 0.16.1 to 0.16.3 those two nights brought only Diggers, and both first came on 1-05). 1-09 is the odd one: small cycles that come every 10 seconds, or as soon as half are dead.

### Mob levels 2 to 10

Each table level has **one goon mix and one mix of other mobs for all ten of its nights**, from the mobs that level has (see [Mobs](mobs.md#every-mob)); only the cycle changes from night to night. No maggots come from the ring. Nights come in kinds:

- **Standard:** goons first, then the others.
- **Together:** both groups at once (c = 0).
- **Rush:** the others first, the goons after them (negative c).
- **Goon flood, breach, swarm** and the **finale**, with the biggest cycles: up to 104 mobs in one cycle on the late levels.

Every table level has a theme, for example 8 **Sky siege**, 9 **Iron wall** and 10 **Everything at once**. A cycle on table levels 2 to 10 holds about as much mob health, counted in the time a team needs to kill it, as table level 1's cycle on the same night. About 70% of it is goons.

**The mixes** (since 0.16.13, without the Merchant since 0.20.3; also in the [nights sheet](#cycles)). Gates and jockeys draw from the same mobs a level has, so they follow. Water mobs on a flood moon come from the [flood mixes](#flood-moon) instead.

| Mob level (levels) | Theme | Goons | Other mobs |
|---|---|---|---|
| 2 (20–25-01) | Tunnels and ladders: tunnelers, riggers and the first hunters | zombie 50%, spider 30%, skeleton 20% | Digger 19%, tunneler 13%, creeper 21%, Lumberjack 15%, witch 10%, rigger 8%, wolf 10%, sniper 4% |
| 3 (25-02–29) | Teleporters and shells: endermen, shulkers and phantoms; defusers take your traps apart | zombie 46%, spider 30%, skeleton 16%, phantom 8% | Digger 14%, tunneler 8%, creeper 17%, Lumberjack 12%, witch 8%, Door Knight 8%, defuser 6%, rigger 6%, wolf 8%, enderman 7%, sniper 3%, shulker 3% |
| 4 (30–33-02) | Brutes and runners: vindicators, koboletons and alchemists | zombie 40%, spider 25%, skeleton 15%, koboleton 12%, phantom 8% | Digger 12%, tunneler 7%, creeper 14%, Lumberjack 8%, vindicator 12%, witch 5%, Door Knight 5%, defuser 4%, medic 5%, rigger 4%, wolf 6%, enderman 4%, alchemist 7%, sniper 3%, blaze 2%, shulker 2% |
| 5 (33-03–37-01) | Breach: the Wall Wrecker, demomen, plunderers and persecutors | zombie 38%, spider 22%, skeleton 15%, koboleton 10%, siamese 8%, phantom 7% | Digger 8%, tunneler 6%, Wall Wrecker 4%, creeper 11%, demoman 8%, ghast 4%, plunderer 8%, vindicator 7%, witch 5%, Door Knight 5%, defuser 4%, medic 4%, rigger 4%, wolf 6%, enderman 4%, alchemist 3%, persecutor 3%, sniper 2%, blaze 2%, shulker 2% |
| 6 (37-02–40-01) | The late roster arrives: inquisitors, bulwarks, railgunners, engineers and jammers | zombie 38%, cave spider 22%, skeleton 15%, koboleton 10%, siamese 8%, phantom 7% | inquisitor 9%, tunneler 5%, Wall Wrecker 3%, creeper 8%, demoman 6%, ghast 3%, plunderer 5%, engineer 5%, vindicator 6%, provoker 4%, bulwark 4%, defuser 4%, medic 3%, roper 4%, dread hound 6%, enderman 4%, alchemist 3%, illusioner 3%, vex 4%, persecutor 3%, railgunner 2%, blaze 2%, firecaller 1%, Jammer 2%, shulker 1% |
| 7 (40-02–43-01) | Husks and inquisitors: everything is tougher | husk 38%, cave spider 22%, stray 15%, koboleton 10%, siamese 8%, phantom 7% | inquisitor 9%, tunneler 5%, Wall Wrecker 3%, phantom creeper 8%, demoman 6%, ghast 3%, plunderer 5%, engineer 4%, wither skeleton 8%, provoker 5%, bulwark 5%, defuser 4%, medic 3%, roper 4%, dread hound 6%, enderman 4%, alchemist 3%, illusioner 3%, vex 3%, persecutor 2%, railgunner 2%, blaze 2%, firecaller 1%, Jammer 1%, shulker 1% |
| 8 (43-02–45) | Sky siege: phantoms, ghasts, blazes and persecutors | husk 32%, cave spider 20%, stray 15%, koboleton 10%, siamese 8%, phantom 15% | inquisitor 6%, tunneler 5%, Wall Wrecker 3%, phantom creeper 9%, demoman 5%, ghast 8%, plunderer 5%, engineer 4%, wither skeleton 6%, provoker 4%, bulwark 3%, defuser 3%, medic 3%, roper 3%, dread hound 5%, enderman 4%, alchemist 2%, illusioner 2%, vex 4%, persecutor 6%, railgunner 2%, blaze 5%, firecaller 1%, Jammer 1%, shulker 1% |
| 9 (46–48-02) | Iron wall: inquisitors, wreckers and phantom creepers in numbers | husk 40%, cave spider 20%, stray 18%, koboleton 8%, siamese 8%, phantom 6% | inquisitor 11%, tunneler 7%, Wall Wrecker 6%, phantom creeper 10%, demoman 7%, ghast 3%, plunderer 5%, engineer 5%, wither skeleton 8%, provoker 4%, bulwark 5%, defuser 4%, medic 3%, roper 3%, dread hound 3%, enderman 3%, alchemist 2%, illusioner 2%, vex 2%, persecutor 1%, railgunner 2%, blaze 1%, firecaller 1%, Jammer 1%, shulker 1% |
| 10 (48-03–50) | Everything at once | husk 36%, cave spider 20%, stray 16%, koboleton 10%, siamese 10%, phantom 8% | inquisitor 9%, tunneler 5%, Wall Wrecker 4%, phantom creeper 8%, demoman 6%, ghast 4%, plunderer 4%, engineer 4%, wither skeleton 7%, provoker 5%, bulwark 4%, defuser 3%, medic 4%, roper 4%, dread hound 5%, enderman 4%, alchemist 3%, illusioner 3%, vex 3%, persecutor 3%, railgunner 3%, blaze 2%, firecaller 1%, Jammer 1%, shulker 1% |

**What changed in 0.16.13:** endermen and shulkers first come on level 3 (endermen were on level 2, shulkers from level 5); koboletons and alchemists on level 4 (they were on level 3); the Wall Wrecker, demomen and persecutors on level 5 (wreckers and demomen were on level 4, persecutors from level 6); engineers on level 6 (from 5) and illusioners, Jammers and vexes on level 6 (from 4). On level 6 the inquisitor, bulwark and railgunner take over from the Digger, Door Knight and sniper (a level earlier than before). The archivist is gone; its 2–3% on levels 6 to 10 went to other mobs of the level. Levels 3 to 6 have new themes: level 3 was "Fast feet", level 4 "Breach: the Wall Wrecker, demomen and brutes", level 5 "Siege engineers" and level 6 "cave spiders, provokers, ropers and dread hounds".

On a [flood moon](#flood-moon) the night keeps its cycle, alive cap (scaled for your team size) and mob gear, but the mobs come from the level's water-mob mixes instead.

## Mob gear

Since 0.15.0, in Chud Nights, mobs that can wear armour (the "gear" mobs on [Mobs](mobs.md#every-mob), never bosses) spawn bare and then roll the night's **gear chance** for armour and a weapon, by its [mob level](#levels-and-the-night-tables) (on levels 1 to 12 a smaller chance: 5% at level 1 up to 10% at level 12; between table nights, a chance in between). **Vanilla items only**: no armour or weapons from other mods.

| Mob level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Gear chance | 10% | 15% | 20% | 25% | 30% | 35% | 40% | 45% | 50% | 60% |
| Armour | leather | leather | chainmail | chainmail | iron | iron | diamond | diamond | netherite | netherite |
| Sword or axe | stone | stone | stone | iron | iron | iron | diamond | diamond | netherite | netherite |

Each mob level also has a **gear quality** from 1 to 10 (1 on mob level 1). Quality picks the material, armour from leather through chainmail, iron and diamond to netherite, and a sword or axe from stone through iron and diamond to netherite, and the chance of an enchantment: none at quality 1, always at 10 (enchanted as at an enchanting table, level 5 to 40). Diggers and other miners keep their pickaxes and riggers their golden swords.

**On the [gold moon](#gold-moon)** (40-02, since 0.19.1) every mob that can wear armour wears a full gold set instead of its rolled armour.

**Campaign waves** use the same gear as the Chud Nights of their table level since 0.17.0 (wave 1 table level 1 … wave 10 table level 10). Gate Pearls keep the gear they had before 0.15.0 (enchanted more often at higher mob levels: 5% a piece at mob level 1 up to 27.5% at mob level 10), but any armour or weapon from another mod is taken off them too.

**No gear better than the mob level's** (since 0.16.1): no siege mob, nor anything a siege mob leaves behind (maggots and other summons), wears armour or holds a sword, axe or tool better than that mob level's Chud Night gear, in Chud Nights, campaign waves and gates alike. Armour: leather on mob levels 1–2, chainmail or gold on 3–4, iron on 5–6, diamond on 7–8, netherite on 9–10. Swords, axes and tools: wood, stone or gold on mob levels 1–3, iron on 4–6, diamond on 7–8, netherite on 9–10. So there's **no iron before mob level 3 (level 25-02) and no diamond before mob level 6 (level 37-02)**. Anything better is taken off at once, and gear is checked again every second. Bows, crossbows and tridents aren't limited, miners keep their pickaxes (iron, diamond on an Elite) and riggers their golden swords, and bosses keep their own gear. **Nothing modded or affixed**: armour from other mods and anything with Apotheosis affixes are taken off every siege mob and summon; a mob from another mod may still hold its own weapons (the engineer its revolver and shield). **Since 0.17.3 an archer whose bow or crossbow is taken off this way gets a plain vanilla one back** (skeletons and strays a bow, crossbow mobs a crossbow); before, some skeletons were left holding nothing and never shot.

## New mobs are announced

The first time a kind of mob comes in a Chud Night this game, everyone gets a line in chat, for example **"New Bomber: Creeper, blows up your walls."** (since 0.15.0). There's none for zombies, skeletons, spiders or maggots, and none in campaign waves or gates. A new game starts the list again.

## Other rules

| | |
|---|---|
| Spawn ring | 8 blocks wide: 28–36 blocks from the crystal on levels 1–5, moving **4 blocks out** each time you win a campaign wave, so it stays put for 5 levels (32–40 on levels 6–10, 48–56 on 26–30, **64–72 on 46–50**, and it stays there after wave 10 is won). Before 0.16.7 it moved 8 blocks a level (100–108 at the old level 10) |
| Stats | Fixed per mob (since 0.12.0): health and damage don't change with the level or night. Elites have 4× health and 2× damage |
| Elites | **1% per [mob level](#levels-and-the-night-tables)** (1% on levels 1–19, 10% from 48-03; before 0.18.0, 1% per level); ×4 on a blood moon (50-02 since 0.19.3: 40% at mob level 10), the normal chance on every other moon. You hear an ominous trial-spawner sound where an elite appears, up to about 48 blocks away (once per group). |
| Elite guarantees | From **mob level 2** (level 20), every Chud Night has at least one Elite by 7:00. From **mob level 7** (level 40-02), the first miner and the first bomber to come after 5:00 come as **Elites**, if no Elite Miner or Elite Bomber has come yet (since 0.15.0 the night no longer forces a miner or bomber to spawn, so a night may have neither) |
| Jockeys | Same chance, rolled separately: the spawned mob gets a rider on top. **Since 0.16.4 the rider comes from tonight's mix**: half the time from tonight's goons, half from tonight's other mobs, each by tonight's percentages (all goons on a goons-only night, like every night on levels 1–12). Before, it could be anything this level had unlocked, so creepers and Lumberjacks rode in on 1-02. Each rolls its own elite chance. Never a boss or lurker, and the rider never flies; since 0.14.0 bombers can be in one again. The rider comes on top of the cycle and counts toward the alive cap. Killing one leaves the other. **No jockeys on a flood moon.** See [Jockeys](mobs.md#intelligence) |
| Gear you need | By bag tier (the wave you're heading for): Tier 1 (levels 1–5): stone sword, leather to chainmail, bamboo spikes, cactus, crossbow turrets (from the [Turret Bench](defenses.md#turret-bench)). Tier 2 (6–10): iron sword, chainmail. Tier 3 (11–15): gun turrets (with a lever; the bench opens them at level 11). Tier 5 (21–25): diamond, Rare/Epic affixes, cannons, a revolver, Fire Turrets. Tier 10 (46–50): netherite, Legendary/Mythic, Gun turrets and Fire Turrets |
| Emerald Farms | Since 0.21.0 each [Emerald Farm](defenses.md#emerald-farm) that stands all night earns your team 80 Team Emeralds (40, twice), on every Chud Night and moon. About 1 in 5 of the melee goons on foot goes for a farm instead of the crystal (at most 3 at each), and every hit on one hurts the crystal half as much too |
| Pay for kills | Since 0.22.0 every siege mob you kill pays your team Team Emeralds at once: 1 to 5 each for four players, more per kill for a smaller team, ×4 for an Elite. Turret and trap kills count too, and you keep it all if the night is lost (see [What kills pay](loot-bags.md#what-kills-pay)) |
| Empty server | The clock stops while nobody is online (spectators don't count), so nights don't pass unattended. Since 0.21.5 that time doesn't count toward the "half the night near the crystal" rule for [bags](#dawn) either; before, it could cost the whole team its bags. Mobs that are already near the crystal keep attacking after everyone has left, except after a server restart (next row). |
| Server restart | The night carries on after a restart and pays out at dawn, since 0.21.3 also when the restart comes in its last 30 seconds (before, such a night paid nothing and didn't count as won). A moon stays a moon. **Since 0.21.5 the night's mobs are still there, and your kills and your time near the crystal from before the restart still count for your bags** (before, the mobs near the crystal vanished and earlier kills were forgotten). Since 0.22.0 the total of what the night's kills paid carries over too. The mobs do nothing until someone is online; then the night goes on. A running [gate](loot-bags.md#gate-pearls) goes on too. |

## How hard

**Since 0.18.0 the first levels are far easier and the climb is steeper later.** In our simulations (crystal damage as a share of its recommended HP, every night won before it), the nights before waves 1 and 2 did almost no damage for 4 players and a third of the recommended HP at most for one player in the open, where the old nights at the same point in the run cost many times the crystal. Waves 3 and 4's levels stayed far easier than before. From wave 5 on a few nights came out harder than the old night at the same point, mostly the first nights after waves 7 to 9 (41-01, 42-02 to 43-01, 46-03 to 48-02), because the old levels restarted gently at each N-01 and the new curve keeps rising: a walled 42-03 for 4 players cost about 6.5 times the recommended HP where the old night cost almost nothing, and 47-01 for one player with no walls about 27 times instead of about 6. Levels 46 to 50 together came out about as hard as the old level 10. You reach each campaign wave with the same bag tier, Wave Bags and Team Emeralds as before, and the waves are unchanged. These are simulations, not real games.

**Since 0.20.3 levels 16 to 25 are a little harder on an open base:** mobs that fight took the place of the Merchants, which never hurt anything. In our simulations the crystal lost about 4% more (1 player) to 6% more (4 players) on levels 16 to 20 with no walls, and 1 to 2% more on levels 21 to 25. Behind walls, and on every other level, nights came out about the same.

**The older notes below use the old levels** (level N's N-01 to N-10, now the table nights; see [Levels and the night tables](#levels-and-the-night-tables)).

**Since 0.15.0 nights are much busier and harder.** The next cycle comes as fast as you kill (the e%), so you never get ahead of a night. In our simulations of a team fighting at the crystal:

- A night brings about 1.5 to 3 times as many mobs as before: on level 1 about 370 mobs at 1-01 and 520 at 1-10 (before: about 110 on the first night).
- **Build walls** (they don't help on a [flood moon](#flood-moon), where every mob swims). With no walls, levels 1 to 3 were lost on every night from N-02 on (levels 1 and 2 even on N-01), and N-10 was lost on every level.
- With walls, N-01 held on every level and N-05 on every level from 4 up (lost on levels 1 to 3). N-10 was lost on levels 1 to 9 and held only on level 10.
- **Since 0.16.7 nights are harder from level 2 on**, because the spawn ring is closer (see [Other rules](#other-rules)): mobs walk 4 blocks less at level 2 and 36 less at level 10 (about 66 blocks instead of 102), so they reach the crystal sooner. In our simulations open nights N-05 to N-10 did about 1.3 to 2 times the damage of 0.16.6 on most levels, and walled N-10 on levels 8 and 9 went from holding to falling. Level 1 and N-01 nights are unchanged.
- **Since 0.16.8 a smaller team gets fewer mobs** (see [Team size](#team-size)). In our simulations, which give each player the same damage, 2 and 3 players came out close to 4 players on most nights. **1 player is still clearly harder than 4**, though much easier than the full 4-player night would be alone: one player has a quarter of a team's damage but faces 40% of its mobs. Where 4 players held, 1 player often didn't (for example a walled 4-05). The simulations have no turrets, traps or repairs, so they probably make one player look worse off than they are.
- **Since 0.16.11 the server plays on Normal instead of Hard**, so every mob hit on the crystal does two thirds of what it did (the numbers above were on Hard). Nights themselves weren't changed. In our simulations, counting the nights where the crystal lost less than its recommended max HP (levels 1 to 10, nights N-01, N-05 and N-10, 30 in all): with no walls 1 player went from 4 to 8, 2 and 3 players from 9 to 10, 4 players from 10 to 11; with walls 1 to 3 players held as many as before (11, 17, 18) and 4 players one more (18 to 19). For example a 4-player open 3-01 went from 79% of the recommended HP to 53%, and an 8-05 from 141% to 94%. The simulations still leave skeletons shooting as often as on Hard, so real nights should go a little better.
- **Since 0.16.12 nights are about 5 seconds shorter**, so they spawn for about 465 seconds instead of 470 (mobs come just as fast). In our simulations about 1% fewer mobs spawned and the crystal lost about 1% less, for every team size, open or walled; no night went from lost to held or the other way.
- **Since 0.16.13 levels 3 and 4 are easier, level 5 a little harder and level 6 harder** (see [the mixes](#mob-levels-2-to-10)). In our simulations most level-3 and level-4 nights did about 5–20% less damage to the crystal, and 4-01 and a walled 4-05 far less (a walled 4-05 for 3 or 4 players went to almost nothing), but 3-01 did more for 2 to 4 players, now that endermen and shulkers come. Level 5 did about 2–5% more and level 6 about 5–15% more: the inquisitor has 2.5 times the Digger's health and the bulwark 1.5 times the Door Knight's. Levels 7 to 10 moved by less than 4%. The simulations don't model walls being broken, jamming or flying beyond how long walls hold, so the Wall Wrecker and Jammer moves are only partly in these numbers.
- **Since 0.17.7 melee crowds hit walls down** (see [Mobs hitting walls](mobs.md#mobs-hitting-walls)), so the walled numbers above are now on the kind side. In our simulations with 4 players and walls of one material, a cobblestone wall first opened after about 3.5 minutes on 1-05, about a minute on 5-10 and about 3 minutes on 10-10; bricks opened only on 5-10, and white concrete and deepslate held on all three. On 5-10 the crystal took about 2.4 times its old damage behind cobblestone (still about half of what it takes with no walls), about a quarter more behind bricks and the same behind concrete. Behind cobblestone, 1-05 with 4 players took about 30% more and 10-10 with 1 player about 17% more; 10-10 with 4 players, which a cobblestone wall used to hold with almost no damage, now cost about 2.6 times the recommended HP. Behind bricks or better, levels 1 and 10 barely changed. A wall of your tier's material still buys real time, and a better one buys more.
- **Since 0.20.5 the team upgrade [Masonry](crystal.md#wall-upgrades) makes walls last longer** against those crowds. In our simulations with 4 players behind cobblestone, all five levels cut the crystal's damage on 5-10 by about a third (the wall first opened after 75 seconds instead of 64), and on 10-10 the wall, which otherwise opened after about 2.5 minutes, held in most runs with almost no damage to the crystal.
- These are simulations, not real games (they leave out jockeys, summons and splitting mobs); the numbers will be tuned after playtests.

## The last mobs

**Since 0.19.2**, once spawning has stopped for the night (the **last 30 seconds before dawn**) and **5 or fewer** of the night's mobs are alive:

- **Each of them glows lime green:** you see its outline through walls. Lime wins over a [moon's](#moons) outline (since 0.19.6 a thunder moon's charged mobs glow light purple, white before; a last mob that's also charged shows green), but a blood moon chud that stood back up stays bright red.
- **Your sidebar shows a line under the Chud Night timer**, e.g. **Last 3: 29m SE**: how many are left, then how far the nearest one is from **you** in blocks (flat distance, ignoring height) and its direction (N, NE, E, SE, S, SW, W or NW). Each player sees their own distance and direction. Within a block it says **here**; in another dimension just **Last 3:**.
- It counts every mob the night still has alive: stuck ones, mobs under water on a flood moon, riders and summons too, and since 0.21.7 mobs still on their way from a part of the ring nobody is near (before, the night forgot those).
- **It goes away** at dawn, when the night fails, when the last one dies, or if more than 5 are alive again.

Before spawning stops nothing glows, however few are left: a new cycle can still come. Campaign waves do the same as soon as everything has been sent (see [Campaign waves](waves.md)).

## Dawn

**If the crystal survived:**

1. **The pot pays out.** Each player who was within 100 blocks of the crystal for at least half the night is a participant (since 0.21.5 time when nobody is online doesn't count, and time from before a server restart does). **Each participant gets 2 Wave Bags for an L-01, 4 for an L-02 and 5 for an L-03** (since 0.18.0; from 0.15.0 it was the night's number, 1 to 10), so 7-02 gives four Tier 2 bags each. A level won straight through is 11 Wave Bags each, and the five levels before a campaign wave 55, as before. **Goon Bags**, one per so many kill points (12 before wave 1; the table is below; a kill is 1 point, an elite 3; the remainder carries to the next night), are split by kill points (since 0.9.3): each participant gets bags × (their points + 2) ÷ everyone's (points + 2), rounded down, and any leftover bags go to whoever was closest to the next one (exact ties at random). Example: 5 Goon Bags at 35 vs 28 kills is always 3 and 2. Only last hits count as your points; turret and trap kills help the team pot but nobody's own points.
2. **Team Emeralds:** 108 at Tier 1 up to 396 at Tier 10 (the table is below), doubled on a [moon](#moons). Since 0.22.0 that's 12 times what it was, while prices are 40 times higher: the rest comes from [your kills](loot-bags.md#what-kills-pay), which pay during the night. The title at dawn shows both ("+108 Team Emeralds and +290 from kills"), and chat says what the kills paid in all. Your [Emerald Farms](defenses.md#emerald-farm) (since 0.21.0) pay on top of this during the night, 80 each, and moons don't double that.
3. Traders and Crystal Keepers restock. One that nobody is near restocks when someone comes back to it (since 0.21.6).

**Kill points per Goon Bag** (since 0.18.0; it was 12 everywhere) and Team Emeralds for winning the night (without the pay for kills), by the wave you're heading for:

| Levels (tier) | 1–5 (1) | 6–10 (2) | 11–15 (3) | 16–20 (4) | 21–25 (5) | 26–30 (6) | 31–35 (7) | 36–40 (8) | 41–45 (9) | 46–50 (10) |
|---|---|---|---|---|---|---|---|---|---|---|
| Kill points per Goon Bag | 12 | 11 | 13 | 16 | 19 | 19 | 24 | 20 | 20 | 18 |
| Team Emeralds (moon night) | 108 (216) | 144 (288) | 180 (360) | 204 (408) | 240 (480) | 276 (552) | 300 (600) | 336 (672) | 372 (744) | 396 (792) |

A wave now has 15 Chud Nights before it, so a team kills more; the kill points per bag are set so that in our simulations a team of four got about as many Goon Bags before each wave as before (0.97 to 1.09 times).

If you're on the death screen at dawn, your bags wait until you respawn (since 0.20.6; see [Loot bags](loot-bags.md)). Bags from the pot are the current **tier**, the wave you're heading for (Tier 1 on levels 1–5, Tier 2 on 6–10, …). Kill credit goes to whoever lands the **finishing blow**. Turret, trap and lava kills still add to the pot (more Goon Bags), but not to anyone's share.

**If the crystal breaks,** the night fails at once and it becomes the next morning: the chuds retreat, the pot is lost (Goon and Elite Bags that dropped during the fight are yours to keep, and so are the Team Emeralds your kills paid), the crystal loses 20% of its max HP (since 0.20.0 15% or 10% with the team upgrade [Anchored core](crystal.md#team-upgrades)) and reforms at 30% of the new max (see [Crystal](crystal.md)), and difficulty drops a step (never below L-01). **A failed moon doesn't cost max HP** (blood moon since 0.12.5, flood moon since 0.16.0, the swarm, thunder and gold moons since 0.19.1): the crystal reforms at 30% of the same max; everything else is the same.

## Moons

**Since 0.19.1 moons are fixed, not random: one comes every 10 levels, always on the level's 2nd night (L-02).** Every team meets the same five, in this order:

| Night | Moon | What it does |
|---|---|---|
| **10-02** | [Swarm moon](#swarm-moon) | Twice the mobs, each with half the health and half the damage |
| **20-02** | [Thunder moon](#thunder-moon) | A storm all night; lightning charges the mobs it lands near |
| **30-02** | [Flood moon](#flood-moon) | The sea rises over your base; only water mobs, and they swim |
| **40-02** | [Gold moon](#gold-moon) | Mobs in gold armour with more health; every kill pays 4 times its Team Emeralds, double pot |
| **50-02** | [Blood moon](#blood-moon) | Elites ×4; Frenzy (chuds heal from their hits and speed up) and Undying (killed chuds may stand back up); since 0.19.3 |

- **No other night is a moon** (in 0.19.1 and 0.19.2 level 50 had none; since 0.19.3 its 2nd night is the blood moon). The 3rd night of a moon level is a normal night, so you get a night to recover and loot before the level's forced campaign wave.
- **Lose the moon and it comes back:** a lost moon night drops you to L-01 like any lost night, and winning L-01 brings L-02, the moon, again. A lost L-03 drops you to L-02, which is the moon again too.
- **Every moon has** a title and a chat line at dusk saying what it does (the blood moon three), a coloured sidebar line (**SWARM MOON** in green, **THUNDER MOON** in purple, **FLOOD MOON** in blue, **GOLD MOON** in gold, **BLOOD MOON** in red; before 0.19.6 swarm was red and thunder aqua), **double Team Emeralds at dawn**, and **losing it costs no crystal max HP** (the crystal reforms at 30% of the same max). You can't start a campaign wave from the crystal menu during a moon: the button and the vote say "Not during a swarm moon: survive it first." (or the moon it is).
- **Each moon has its own look** (since 0.19.6), from dusk until the night ends (dawn, a fallen crystal or a stopped night), then everything goes back to normal:

| Moon | Bar at the top | Chuds' outline | Around you |
|---|---|---|---|
| Swarm (10-02) | green **SWARM MOON** | every chud **dark green** | green dust and spore motes |
| Thunder (20-02) | purple **THUNDER MOON** | only charged chuds, **light purple** | the storm; sparks and purple dust on charged chuds |
| Flood (30-02) | blue **FLOOD MOON** | none | rain all night, falling drops and bubbles |
| Gold (40-02) | yellow **GOLD MOON** | every chud **gold** | gold sparkles and gold dust |
| Blood (50-02) | red **BLOOD MOON** | every chud **dark red**, risen ones **bright red** | red dust and crimson spores; **red screen edges** |

- **The bar drains from nightfall to dawn**, so it shows how long is left. Everyone in the overworld sees it; you lose it in another dimension and get it back when you return. Joining mid-moon you get the bar and outlines at once (the red edges within a second), and after a server restart mid-moon the look comes back by itself.
- **On the blood, swarm and gold moons you see every chud's outline through walls, all night.** A mob shows one outline colour at a time: a risen blood moon chud's bright red first, then the [last mobs'](#the-last-mobs) lime green, then the moon's colour. Bosses never take a moon outline. Easiest to mix up: dark red and bright red on the blood moon, dark green and lime on the swarm moon.
- **The blood moon's red screen edges need Fancy or Fabulous graphics** (Options > Video Settings); on Fast you see everything else but not the edges. They're clearest at dusk, near torches and in a lit base, and faint in full darkness.
- **The sky itself doesn't change colour** (the server can't tint it; see [Known limits](known-limits.md)). The thunder moon's dark sky is a real storm, and the flood moon's rain is real rain.
- **Before 0.19.1** moons were random: every night had a 5% chance of a blood moon and, from level 20, 5% of a flood moon, and levels 38, 43 and 48 each had a flood moon for sure on their 2nd or 3rd night.
- A moon that was already running when 0.19.1 arrived finishes as it was; from the next night the schedule applies.

### Swarm moon

**Level 10, night 2 (10-02).** **Twice the mobs in every cycle** (goons and the other mobs) and **twice the alive cap**, but **every mob has half its health and deals half damage** (to you, the crystal and your blocks). Kills count half for the pot, so you get a normal night's Wave and Goon Bags. Each kill pays its full [Team Emeralds](loot-bags.md#what-kills-pay), though (since 0.22.0). Elites come at the normal chance, but with twice the mobs there are twice as many rolls.

In our simulations the total health on the field is about the same as a normal night, so it came out a little easier (1 player with no walls: 16% of the crystal's health lost against 24% on a normal 10-02; behind walls and with 4 players, nothing). In a real game it's probably harder than that: twice the bodies at your walls and in your face at once, which the simulations can't see.

### Thunder moon

**Level 20, night 2 (20-02).** **A thunderstorm all night.** Every 2 to 4 seconds **a lightning bolt strikes inside the spawn ring**: half of them within 2 blocks of a siege mob, the rest anywhere. Bolts never land within 6 blocks of the crystal.

- **Siege mobs within 3 blocks of a bolt are charged for 30 seconds: Strength I** (+3 damage on a melee hit), **Speed I and glowing light purple** (you see their outline through walls; white before 0.19.6), with electric sparks and purple dust on them.
- **You get hit too:** a player within 3 blocks of a bolt takes a lightning hit (5 damage, and you're set alight briefly). Stay inside your walls, near the crystal, or keep an eye on the sky.
- **Bolts break nothing:** no fire, no blocks changed. Turrets, machines, traders and the crystal are never hit or stopped.
- **The storm's own lightning is only for show** (since 0.19.6): besides the moon's bolts, the weather throws the odd natural bolt. It flashes and rumbles but starts no fire, changes no block and hits nothing. Before 0.19.6 those natural bolts were real and could set fires and charge creepers. A Channeling trident's bolt works as normal.
- **The rain does what rain does:** the [Fire Turret](defenses.md#immersive-engineering)'s spray nearly goes out in rain. The dusk announcement reminds you.

In our simulations the thunder moon was within a few points of a normal 20-02 (charged mobs mostly die before they reach the crystal: 1 player with no walls, 85% of the crystal's health lost against 102%). Its danger is to players outside and to walls. Players being struck aren't in the simulations.

### Gold moon

**Level 40, night 2 (40-02).** **Every siege mob that can wear armour comes in a full gold set** (in place of its usual gear), and **every siege mob has +50% health**.

- **Every kill pays 4 times its usual [Team Emeralds](loot-bags.md#what-kills-pay)** (since 0.22.0): 4 to 20 each for a team of four, 6 to 30 for a team of three (4 to 28 before 0.22.1), and 4 times that for an Elite. The line above your hotbar is gold and says "(gold moon)". Before 0.22.0 the gold moon was the only night when kills paid, 1 Team Emerald for every 4th kill.
- **The night's pot is doubled:** twice the Wave Bags and twice the Goon Bags at dawn (and so twice the Turret Parts those bags carry).
- Plus the usual double Team Emeralds at dawn (672 instead of 336). In our simulations a team of 4 made about **3,400 Team Emeralds** on the gold moon (about 2,700 of them from kills) and 1 player about 4,600, against about 1,200 and 1,600 on a normal 40-02.

**How hard:** much harder than a normal 40-02 (in our simulations, 1 player with no walls lost 225% of the crystal's health against 33%; 4 players 47% against 0%; behind walls 8% and 0%), but easier than the average night of levels 36 to 40 in every case. The simulations leave out the random gear normal-night mobs wear, so the real gap is probably a bit smaller.

### Blood moon

**Since 0.19.3 the blood moon is level 50, night 2 (50-02)**, the last moon and the hardest night of the game. (In 0.19.1 and 0.19.2 no level had one; before 0.19.1 every night had a 5% chance.) An operator can also call one on any level with `/cs bloodmoon`; it has Frenzy and Undying too.

**At dusk:** a large **BLOOD MOON** title ("Frenzy and Undying · elites everywhere · difficulty 50-02"), three chat lines (one with tonight's Elite chance, one for Frenzy and one for Undying) and a red **BLOOD MOON** line on the sidebar. At dawn chat says how many chuds stood back up. Since 0.19.6 there's also a red **BLOOD MOON** bar, every chud is outlined dark red through walls (risen ones bright red), red ash drifts around you and the screen edges turn red (see [Moons](#moons)).

- **Elite and jockey chances are ×4** (4% each at mob level 1, **40% at mob level 10**, which is level 50's; 10% on a normal night), so expect Elite Bags from kills.
- **Frenzy, healing** (since 0.19.3): every hit a chud lands on something that isn't a chud (you, a Trader or Keeper, the crystal, any other living thing) **heals it for 25% of the damage it dealt** (a boss 5%), with a puff of red dust. Kill chuds before they reach the crystal: each hit there tops them up.
- **Frenzy, speed** (since 0.19.3): **the chuds get faster as the night goes on.** The night's spawning time is split into 7 equal stretches: no bonus in the first, then **+5% speed more in each stretch, +30% in the last** (walking and flying). It goes when the night ends.
- **Undying** (since 0.19.3): **a chud you kill has a 1 in 4 chance to fall and stand back up 1.5 seconds later** where it fell, with **half its max health and a red glowing outline** you see through walls.
  - While it lies on its side it **can't be hurt** and does nothing.
  - **Once per chud:** one that already stood back up dies for good.
  - **Never a boss**, never a summon (an Elite Goon's copies, split halves and the like), and never a chud killed by the void or lava. A siamese doesn't either: it splits where it fell, and since 0.22.2 it counts as a kill then.
  - **It counts as one kill:** the fall pays nothing (no kill point, no Team Emeralds, no bag drop, no experience); the kill that finishes it counts once, like any kill.
- Surviving pays the normal pot plus **double Team Emeralds**, and losing one doesn't lower the crystal's max HP (since 0.12.5). Lose it and you're back on 50-01, and winning that brings the blood moon again.

**How hard** (simulations, not real games; the numbers aren't tuned yet): **4 players behind walls**, who held a normal 50-02 in all 20 runs, **lost the blood moon in 2 of 20**, with about a third of the crystal's health lost on average. With no walls, 4 players took about twice a normal 50-02's damage. **1 player** loses even a normal 50-02 in our simulations, and the blood moon does 3 to 6 times that. **Undying is most of it** (about a quarter of the chuds you kill get back up, nearly 300 a night for 4 players), then Frenzy's healing, then the speed. Since a chud that rises counts as one kill, the Goon Bags barely change.

A night is only ever one kind of moon. **Since 0.16.0 a moon stays one after a server restart** in the middle of the night (before, a restart forgot the blood moon). On a blood moon the speed comes back within a second, and a chud that was lying down stands up 1.5 seconds after it loads.

### Flood moon

**Since 0.16.0; since 0.19.1 it comes on level 30, night 2 (30-02)**, at mob level 4, and on no other night (before, see [Moons](#moons)). It works as it always has.

**The night:** a blue **FLOOD MOON** title, an aqua chat line explaining it, an eerie underwater sound, a blue **FLOOD MOON** line on the sidebar and (since 0.19.6) a blue **FLOOD MOON** bar, rain all night and bubbles around you (see [Moons](#moons)). Then **the sea rises**: over about **30 seconds** (since 0.16.2; 10 seconds before) water fills every open block from the crystal's bedrock pad up to **75 blocks above the pad**, out to **the red spawn ring's outer edge**: 36 blocks from the crystal on levels 1–5 and 4 blocks further for each campaign wave won (40 blocks out on levels 6–10, 56 on 26–30, 72 on 46–50). Since 0.16.7 the sea and the ring line up again, so the whole ring is under water. (In 0.16.2 to 0.16.6 the sea was the same size but the ring was further out from level 2; in 0.16.0 and 0.16.1 the sea went out to the old ring's edge, 108 blocks at level 10, and 100 blocks above the crystal.) Everything under the pad stays as it was.

- **You can breathe and see under water all night:** Water Breathing and, since 0.17.3, **Night Vision**, both topped up every second so they never blink. Under water you see the sea floor and the mobs instead of dark murk, and above it the night sea is lit. Night Vision only changes what you see. When the water drains, when you log out or when you go to another dimension, only these effects go; a Water Breathing or Night Vision potion you drank yourself keeps running. The same goes for campaign wave 8. (Since 0.21.1 logging out during a flood also takes off an elder guardian's Mining Fatigue.)
- **Your blocks stay.** Only air, flowing water and things like grass, snow layers and fire become water. Torches, rails, redstone and other blocks you placed stay put (as dry pockets in the water), and the sea stands still. It only flows where something changes, for example into a hole you dig. **Since 0.21.7 torches, redstone dust and flowers stay for the whole flood**; before, the water washed them away once the grass beside them had turned to dirt, or when a block next to them was placed or broken. A torch you put up under water during the flood still washes away.
- **Lava turns to stone for good:** lava sources become obsidian and flowing lava cobblestone, and lava you pour into the sea during the night turns to obsidian too. So no lava traps or moats on a flood moon.
- **Corpses stay put:** a player's corpse in the water doesn't float or sink, and drops to the ground when the water is gone.
- **At dawn the water drains**, top down, in about 6 seconds with the smallest ring and about 18 with the biggest (levels 46–50) (also when the night fails or is stopped). Water that was there before the flood (your water sources, waterlogged slabs and stairs) comes back. Blocks you placed during the night stay.

**The mobs: only water mobs, and they swim.** No builders, no jockeys. Walls and moats don't hold a flood moon: every mob swims over them. **Since 0.16.7 mobs come up from the sea floor in the red spawn ring**, the same ring as on a normal night (48–56 blocks from the crystal on level 30), and the night's chat line says "Chuds come up from the sea floor in the red ring". (In 0.16.2 to 0.16.6 they came from a band 2 to 8 blocks inside the water's edge, 64–70 blocks out at the biggest ring.) Like on a normal night, your turrets shoot them once they've crossed the ring's inner edge. They come in the night's usual cycles (same cycle, alive cap and mob gear as a normal night at that difficulty), drawn from the flood mixes of the night's [mob level](#levels-and-the-night-tables). The mobs and what they do are on [Mobs](mobs.md#flood-moon-mobs).

| Mob level | Goons | Other mobs |
|---|---|---|
| 1 | none: mob level 1 (levels 1–19) has no flood mobs | none |
| 2 | drowned 80%, lionfish 20% | guardian 70%, deepling angler 30% |
| 3 | drowned 70%, lionfish 30% | guardian 55%, deepling angler 45% |
| 4 | drowned 55%, lionfish 25%, deepling 20% | guardian 45%, deepling angler 35%, deepling brute 20% |
| 5 | drowned 50%, lionfish 20%, deepling 30% | guardian 35%, deepling angler 25%, deepling brute 30%, deepling priest 10% |
| 6 | drowned 45%, lionfish 20%, deepling 35% | guardian 30%, deepling angler 22%, deepling brute 25%, deepling priest 15%, deepling warlock 5%, elder guardian 3% |
| 7 | drowned 45%, lionfish 20%, deepling 35% | guardian 25%, deepling angler 18%, deepling brute 22%, deepling priest 12%, deepling warlock 10%, coral golem 10%, elder guardian 3% |
| 8 | drowned 40%, lionfish 20%, deepling 40% | guardian 22%, deepling angler 16%, deepling brute 22%, deepling priest 12%, deepling warlock 12%, coral golem 12%, elder guardian 4% |
| 9 | drowned 35%, lionfish 20%, deepling 45% | guardian 20%, deepling angler 15%, deepling brute 20%, deepling priest 12%, deepling warlock 12%, coral golem 12%, coralssus 5%, elder guardian 4% |
| 10 | drowned 30%, lionfish 20%, deepling 50% | guardian 18%, deepling angler 14%, deepling brute 20%, deepling priest 12%, deepling warlock 13%, coral golem 13%, coralssus 6%, elder guardian 4% |

The flood moon at 30-02 uses **mob level 4's** mixes. The other rows are for [campaign wave 8](waves.md), which floods the arena the same way, and for a flood moon an operator calls on another level.

**Your defenses under water:** arrows, guns and turret shots fly much shorter, explosions break no blocks, fire goes out and lava turns to obsidian. Turrets still fire. Melee, spikes and cactus work as usual. Details on [Defenses](defenses.md#under-water-flood-moons).

**Rewards:** the normal pot, plus **double Team Emeralds** at dawn (552 instead of 276 on level 30), and siege mobs killed during a flood moon drop **double experience** (summons still drop none). Elites come at the normal chance (not ×4 like a blood moon). **Losing one costs no max HP**, like a blood moon: the crystal reforms at 30% of the same max.

**How hard:** in our simulations a flood moon is much harder than a normal night, since walls hold nobody: on 30-02, 1 player lost 588% of the crystal's health against 69% on a normal 30-02 with no walls (0% behind walls), and 4 players 151% against 0%. With no walls that's within what the other nights of levels 26 to 30 do (on average 513% for 1 player and 306% for 4, the worst about 1,490%); behind walls it's harder than any of them. Since 0.16.7 its mobs start in the ring, 1 block further out than 0.16.2's band, so it came out 1–3% easier than in 0.16.2 to 0.16.6. The simulations leave out the weaker weapons under water, so the real night is probably harder still. Nobody has played one in a real game yet.

**Kill the guardians first** (since 0.16.13): a guardian no longer attacks; its beam makes the strongest mob it can see very hard to kill (see [Guardian](mobs.md#flood-moon-mobs)). In our simulations a flood moon where the guardians were left alive did 1.5 to 4 times the crystal damage of 0.16.12, while a team that killed each guardian first (30 health, and it doesn't fight back) took 0–15% more than in 0.16.12.

**Lag:** since 0.16.2 the sea is about a third of its old size at level 10 (about 1.2 million blocks of water instead of 3.7 million) and rises more slowly and evenly, so the rise and drain cost the server much less. On a test server with nobody on there was still the odd hitch of up to a third of a second. See [Known limits](known-limits.md).
