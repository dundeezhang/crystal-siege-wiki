Ten handcrafted waves, each ending with a boss. **A wave comes every 5 levels: wave n after level 5 × n** (wave 1 after level 5 … wave 10 after level 50). It comes by itself, with no vote, on the night after you win the last Chud Night of its level, L-03 of level 5, 10 … 50 (see [Difficulty](chud-nights.md#difficulty)). Or you start it early from the crystal menu, by day, when **every** player online votes yes (and the crystal hasn't been hit for 10 seconds); it begins after a 10-second countdown. It stays night until the wave is won or lost; the crystal menu is closed meanwhile.

## How a wave works

A wave has two parts that run at the same time:

- **Cycles:** like a [Chud Night](chud-nights.md#cycles), the wave sends cycles of **a/b/c/d/e** from its own goon mix and other-mob mix, but only a fixed number of times (the "×5" in the table below). Once those are out, no more cycles come.
- **Scheduled groups:** a handcrafted list of groups that comes at the same moments every time you play the wave: rings of snipers or shulkers, wolf packs, escorts standing behind the boss and so on. Each group spawns together from **one random compass direction** (north, east, south or west) unless it's a ring (spread evenly round the spawn ring), one per direction, or set to come from directions the others in its set don't use. Groups "behind the boss" spawn in the boss's direction, a few blocks further out. Some come with each cycle: wave 3's Door Knights and witches with each cycle's other mobs, wave 9's elite escorts with each cycle's goons.

The rest:

- **Alive cap:** a new cycle only starts while fewer wave mobs than the cap are alive (100 for 4 players on wave 1, 160 on wave 10). **Scheduled groups come on time however many are alive**, and they count toward the cap.
- **Team size:** the numbers below are for **4 players**. A smaller team gets smaller cycles and scheduled groups: about 40% of each for 1 player, 60% for 2, 80% for 3, never below 1; from 5 players on they get bigger. The [team size](chud-nights.md#team-size) is counted when the wave starts: the most players online at once in the 5 minutes before. If someone joins during the wave, the groups still to come grow. The number of groups doesn't change, and the boss is always one boss.
- **Elites and jockeys** can turn up on any spawn, scheduled groups included: 1% each per wave number (1% on wave 1, 9% on wave 9) and **20% on wave 10**. A jockey's rider is any kind of mob you've already seen **in this wave**, each kind at the same chance (never a flyer, lurker, tunneler or boss). Wave 8 has no jockeys.
- **Gear:** wave mobs wear the same gear as the Chud Night mobs of mob level n on wave n (see [Mob gear](chud-nights.md#mob-gear)).
- **The boss:** 5 seconds before it comes, **the Commander names its direction** in chat, with a raid horn and a portal cloud where it will appear. The boss spawns in the middle of the spawn ring, with the wither's spawn sound, and **most bosses play their own music** while they live. Its health bar is under the crystal's. It has +50% health for each player after the first and the same damage for any team size (see [Bosses](mobs.md#bosses)).
- **Enemies left** on the sidebar counts the mobs alive plus the ones still to come, also those far from every player. Summons (maggots a mob leaves behind, siamese halves, phantom creeper copies, Elite Goon copies) don't count, and they vanish once the last other mob is dead and nothing is left to come, so the wave ends there. A mob that hasn't arrived a minute after it was sent no longer counts, so a wave can always end. `/wave status` shows the kills, the mobs alive, the cap and which cycle the wave is on.
- **No shopping at the crystal during a wave:** you can't buy [team upgrades](crystal.md#team-upgrades), max HP or a full heal while a wave is starting or running. Buy them before.
- **Every kill pays Team Emeralds**, as on a Chud Night, and **the boss pays 100 × the wave number**: 100 on wave 1, 1,000 on wave 10, whatever your team size (see [What kills pay](loot-bags.md#what-kills-pay)).
- **Emerald Farms rest during a wave:** your [Emerald Farms](defenses.md#emerald-farm) earn nothing and no mob goes for them, but you can't take them down until it's over.
- **The last mobs:** as soon as the wave has sent every group and cycle and **5 or fewer** of its mobs are alive, they **glow lime green** through walls and your sidebar shows how many are left and where the nearest one is, e.g. **Last 3: 29m SE** (see [The last mobs](chud-nights.md#the-last-mobs)). This count includes summons, so it can be higher than **Enemies left**.
- **Stragglers** also glow (white) two minutes after the last group spawns, however many are left, and chat says how many.

**Not during a Chud Night:** the button and the vote say "Not during a Chud Night: win or lose it first." (or name the [moon](chud-nights.md#moons) it is). Only an operator's command can start a wave then. That night ends at once with no rewards and no penalty; what its kills already paid stays yours.

**Win:** once everything has been sent and everything is dead.

- Every player online gets **one Boss Bag**. Participants also get a Wave Bag each and more by kills (players × ⌈wave ÷ 3⌉ extra Wave Bags, one Goon Bag per 30 kill points). Bags are the wave's tier (wave 1 = Tier 1).
- The team gets **480 + 480 × wave** Team Emeralds (960 for wave 1, 5,280 for wave 10) on top of what its kills paid.
- **The level after the wave starts**, at L-01: level 5 × n + 1 after wave n (level 6 after wave 1), with bag tier +1 and the spawn ring 4 blocks further out.
- **Started early?** You skip ahead all the same: win Wave 1 at level 3 and you're on level 6, with wave 2 next. Each participant also gets **half of the Wave Bags of the nights you skipped**, rounded up.
- **Beating wave 10 wins the game**, also when started early (see [Difficulty](chud-nights.md#difficulty)).

**Loss:** it becomes the next morning and the pot is lost. You keep the Team Emeralds your kills paid. The crystal keeps its max HP and reforms at **50% of it** (60% or 75% with [Anchored core](crystal.md#team-upgrades)). Chud difficulty goes back to the start of your level (for example 25-03 → 25-01, or 12-02 → 12-01 after a wave started early), so the wave is forced again only once you win its level's L-03. Lose the same wave twice and it brings 15% fewer enemies the next time, three times or more 30% fewer; the boss stays the same.

Traders refill their stock the morning after a wave, won or lost.

**If the server restarts during a wave**, the wave stops without a result and it becomes the next morning: no rewards (what your kills already paid stays yours), nothing is lost and your level and night stay as they were. A wave that was forced comes again at nightfall; one you started early you can start again with a vote.

## The ten waves

| # | Wave | Theme | Boss (arrives at) | Cycle (4 players) × times | Alive cap for 1 / 2 / 3 / 4 | Enemies for 1 / 2 / 3 / 4 |
|---|---|---|---|---|---|---|
| 1 | New Dawn | Beginners | Umvuthi, the Sunbird (2:00) | 30/10/4/40/70 × 5 | 40 / 60 / 80 / 100 | 101 / 149 / 200 / 248 |
| 2 | Piercing Cold | Ranged mobs and player killers | Frostmaw (1:40) | 15/4/10/10/60 × 10 | 44 / 66 / 88 / 110 | 134 / 192 / 252 / 324 |
| 3 | Iron Wall | High health | Ender Guardian (1:50) | 20/6/2/40/50 × 8 | 48 / 72 / 96 / 120 | 132 / 187 / 251 / 318 |
| 4 | Eye of the Storm | Fast mobs | Scylla (1:40) | 52/13/7/30/80 × 5 | 52 / 78 / 104 / 130 | 160 / 240 / 318 / 398 |
| 5 | The Apocalypse | Undead | The Dead King (2:30) | 40/15/10/50/70 × 6 | 56 / 84 / 112 / 140 | 165 / 249 / 331 / 412 |
| 6 | Raider's Revenge | Illagers | The Invoker (2:50) | 18/40/-5/50/80 × 6 | 56 / 84 / 112 / 140 | 179 / 269 / 347 / 434 |
| 7 | Steel Rain | Flying mobs | The Harbinger (2:10) | 35/32/1/40/70 × 6 | 60 / 90 / 120 / 150 | 248 / 352 / 476 / 588 |
| 8 | Deep Cut | The flood | The Leviathan (2:10) | 45/20/5/60/70 × 5 | 60 / 90 / 120 / 150 | 160 / 232 / 310 / 386 |
| 9 | Immovable Wall | Even higher health | Ancient Remnant (2:40) | 90/18/5/100/70 × 3 | 64 / 96 / 128 / 160 | 201 / 283 / 384 / 478 |
| 10 | Hell's Echo | The strongest mobs in the game, in four acts | Echo of Tyros, First Flamebearer (10 seconds into act 4) | 7/6/0/2/20 × 60 | 64 / 96 / 128 / 160 | 301 / 481 / 661 / 781 |

**Enemies** is every mob the wave sends, scheduled groups and cycles together, bosses included and riders and summons not. Times are minutes:seconds from the wave's first spawn (on wave 8, 30 seconds after the water starts rising). The cycle's numbers are explained on [Chud Nights](chud-nights.md#cycles); a negative c (wave 6) sends the other mobs first and the goons after them.

| # | Goons | Other mobs | Scheduled groups (for 4 players) |
|---|---|---|---|
| 1 | zombie 20%, spider 60%, skeleton 20% | Digger 25%, creeper 25%, Lumberjack 25%, witch 25% | 3 groups of 3 creepers, 4 groups of 2 Diggers, 2 groups of 2 snipers from different directions, a pack of 5 wolves; 20 spiders behind the boss and a witch behind them |
| 2 | zombie 20%, spider 20%, skeleton 60% | Digger 20%, tunneler 15%, creeper 20%, Lumberjack 15%, rigger 10%, wolf 20% | 2 sets of 4 riggers and 2 sets of 4 Lumberjacks, one from each direction, 2 groups of 3 tunnelers, 2 groups of 2 creepers, **10 packs of 8 wolves**, **2 rings of 8 snipers**; 10 skeletons behind the boss and a witch behind them |
| 3 | zombie 100% | Door Knight 30%, creeper 30%, witch 20%, defuser 10%, enderman 10% | **A ring of 6 shulkers at the start**, 3 sets of 4 defusers one from each direction, 2 groups of 4 creepers, 3 groups of 3 Diggers; with each cycle's other mobs, 4 Door Knights and 4 witches, one of each from each direction; 10 endermen right after the boss |
| 4 | koboleton 50%, zombie 20%, skeleton 10%, spider 10%, phantom 10% | Digger 10%, rigger 15%, vindicator 10%, creeper 10%, tunneler 15%, witch 10%, enderman 10%, Lumberjack 10%, alchemist 10% | 2 groups of 2 creepers, 2 groups of 3 Diggers, 3 groups of 5 riggers, 3 groups of 5 tunnelers, 5 phantoms, 3 vindicators, an **Elite vindicator**; 20 koboletons behind the boss and 3 witches behind them |
| 5 | zombie 30%, skeleton 30%, siamese 20%, koboleton 10%, phantom 10% | Digger, tunneler, Wall Wrecker, demoman, plunderer, ghast, witch, Door Knight, persecutor, medic, 10% each | **10 plunderers at the start**, from every direction, 4 Wall Wreckers one from each direction, 4 groups of 6 persecutors, 3 groups of 2 demomen, an **Elite demoman**, 3 groups of 3 tunnelers; 25 siamese behind the boss and 2 witches behind them |
| 6 | cave spider 34%, koboleton 22%, skeleton 22%, siamese 22% | vindicator 10%, illusioner 5%, vex 5%, plunderer 10%, engineer 5%, alchemist 5%, Jammer 5%, Wall Wrecker 10%, demoman 10%, railgunner 5%, inquisitor 10%, provoker 10%, roper 10% | **A ring of 12 ropers at the start**, 8 plunderers two from each direction 5 seconds later, 3 groups of 5 vexes, **2 rings of 6 shulkers**, 2 illusioners and an **Elite illusioner**, 3 Wall Wreckers and an **Elite Wall Wrecker**, 3 groups of 3 demomen, 3 Jammers, 2 railgunners; 16 vindicators behind the boss and a provoker behind them |
| 7 | phantom 70%, husk 10%, stray 10%, cave spider 10% | phantom creeper 10%, Jammer 10%, ghast 30%, wither skeleton 10%, blaze 5%, persecutor 10%, vex 15%, engineer 5%, dread hound 5% | **5 groups of 10 vexes, 5 groups of 10 persecutors**, 2 packs of 10 dread hounds, 5 sets of 4 ghasts one from each direction, **10 Elite ghasts**, **5 Elite phantom creepers**, 2 rings of 4 blazes, 4 engineers, an **Elite wither skeleton**, 5 Jammers; 12 ghasts behind the boss |
| 8 | drowned 40%, lionfish 20%, deepling 40% | guardian 22%, deepling angler 22%, deepling brute 22%, deepling priest 12%, deepling warlock 6%, coral golem 12%, elder guardian 4% | **2 rings of 8 guardians** (at the start and at 3:00), 2 sets of 4 deepling anglers and 2 sets of 4 coral golems, one from each direction, 2 groups of 2 deepling warlocks, 5 deepling brutes, **2 Elite elder guardians**, 2 coralssus from different directions (2:45) and an **Elite coralssus** (3:20); 12 deepling brutes behind the Leviathan and 2 deepling priests behind them. No jockeys |
| 9 | husk 50%, stray 10%, cave spider 10%, koboleton 20%, siamese 10% | bulwark 30%, provoker 20%, phantom creeper 10%, Wall Wrecker 10%, wither skeleton 5%, inquisitor 10%, dread hound 5%, plunderer 10% | With each cycle's goons: 4 **Elite provokers**, 8 **Elite bulwarks** and 4 **Elite medics**, from every direction. Also 3 groups of 4 inquisitors, 2 groups of 2 **Elite inquisitors**, 5 groups of 2 wither skeletons, **5 Elite wither skeletons**, 2 sets of 4 **Elite Wall Wreckers** one from each direction, 3 groups of 2 **Elite dread hounds**, 2 sets of 8 plunderers (two from each direction) and **10 Elite phantom creepers**; 30 koboletons when the boss comes and 4 provokers behind them |
| 10 | by act, see below | by act, see below | Only the boss, **Tyros**. **Elite and jockey chance 20%** (1 in 5) |

**Wave 10 comes in four acts** of 15 small cycles each, with every late mob and no early-game or water mobs. The next act starts once the field is nearly clear, or 45 seconds after the last cycle at the latest, and only after 15 seconds without new mobs. A title names each act:

| Act | Goons | Other mobs |
|---|---|---|
| 1 The Hunt | cave spider 55%, stray 25%, koboleton 20% | vex 26%, dread hound 20%, enderman 20%, alchemist 20%, illusioner 14% |
| 2 Burning Sky | phantom 60%, stray 40% | ghast 23%, persecutor 20%, blaze 16%, phantom creeper 12%, railgunner 11%, Jammer 10%, shulker 8% |
| 3 The Breach | siamese 50%, husk 50% | tunneler 14%, Wall Wrecker 14%, demoman 14%, plunderer 12%, roper 12%, defuser 12%, engineer 12%, phantom creeper 10% |
| 4 The Flamebearer | husk 20%, stray, cave spider, koboleton, siamese and phantom 16% each | wither skeleton 16%, inquisitor 16%, bulwark 14%, provoker 14%, medic 14%, dread hound 8%, persecutor 8%, Wall Wrecker 5%, ghast 5% |

**Wave 8 floods the arena** like a [flood moon](chud-nights.md#flood-moon): the sea rises when the wave starts, the first mobs come **30 seconds later**, from the water, and the water drains when the wave ends. You get Water Breathing and Night Vision while the water is up. Kill the [guardians](mobs.md#flood-moon-mobs) first: their beam makes the strongest mob they can see very hard to kill.

Some waves bring a mob before it comes in Chud Nights: wave 1's witches, snipers and wolves, for example.

**How hard:** campaign waves are meant to be **nearly impossible without defenses**, and **each wave is harder than the one before it**, for every team size. The big steps are waves 8, 9 and 10. How much damage per second your turrets should land on top of your own weapons, from our simulations of a team with walls and spikes that wins four tries out of five:

| Wave | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 player | 6 | 11 | 17 | 26 | 30 | 46 | 49 | 87 | 120 | 161 |
| 2 players | 8 | 15 | 23 | 36 | 43 | 61 | 68 | 114 | 170 | 265 |
| 3 players | 11 | 20 | 33 | 48 | 58 | 76 | 94 | 158 | 237 | 380 |
| 4 players | 14 | 26 | 42 | 60 | 78 | 94 | 119 | 185 | 304 | 468 |

A turret only lands part of its listed damage (it turns, misses and has mobs out of range), so build two to four times these numbers. What to have ready for each wave is on [Wave readiness](readiness.md). Nobody has played these waves in a real game yet.

**Download:** every wave's mixes, cycles, boss numbers and full schedule (time, mob, count for 1 to 4 players, where it comes from) as a [spreadsheet (.xlsx)](/downloads/crystalsiege-nights-0.17.0.xlsx), one tab per wave, or [CSV](/downloads/crystalsiege-waves-0.17.0.csv).

`/wave list` prints the waves in game. Operators can start any wave with `/wave <n>`, **with no vote**: it goes straight to the 10-second countdown and then plays like a normal campaign wave at that number (night, rewards), also in the middle of a Chud Night. The level only moves on when n is the wave your level leads to. The rewards are wave n's, while bags from kills during it are your level's tier. **`/wave boss <n> [players]`** sends only wave n's boss, as a test (see [Commands](commands.md)).

## Votes

**Skip day** and **Start campaign wave** (the crystal menu buttons, `/skipday`, `/ready`, `/campaign start`) start a vote instead of acting at once.

- Chat names who started it, with clickable **[Accept]** and **[Decline]** (or type `/vote yes` / `/vote no`). The starter's vote counts as accept, and pressing the same button accepts too.
- **Voters** are the players online and not spectating when the vote starts.
- **Skip day** passes with at least half the voters accepting **and** at least 2 accepts. Alone on the server, your own vote is enough. If a campaign wave is due that night, **everyone** must accept.
- **Campaign wave** needs **every** voter to accept.
- The vote ends as soon as the result is certain, or fails after **30 seconds**. One vote at a time. You can't start one while the game is paused, and a new game closes an open vote.
- **No vote:** the campaign wave forced after you win its level's L-03, an operator's `/wave <n>`, **Hold the day** and **Start the night anyway**.
