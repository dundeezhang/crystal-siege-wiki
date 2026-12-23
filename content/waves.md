One handcrafted wave per level, each ending with a boss. A wave starts from the crystal menu after **every** player online votes yes (when the crystal hasn't been hit for 10 seconds; the wave starts after a 10-second countdown, which chimes each second), or by itself, with no vote, on the night after you win the level's last Chud Night, N-10 (since 0.15.0; before, after the 15th Chud Night). The sidebar counts down the wins left from 3. It stays night until the wave is won or lost; the crystal menu is closed meanwhile.

**Since 0.17.0 every campaign wave is new**: new mobs, new numbers and a new boss in each of the ten (the old waves are listed at the [bottom of this page](#before-0170)).

## How a wave works

A wave has two parts that run at the same time:

- **Cycles:** like a [Chud Night](chud-nights.md#cycles), the wave sends cycles of **a/b/c/d/e** from its own goon mix and other-mob mix, but only a fixed number of times (the "×5" in the table below). Once those are out, no more cycles come.
- **Scheduled groups:** a handcrafted list of groups that comes at the same moments every time you play the wave: rings of snipers or shulkers, wolf packs, escorts standing behind the boss, Merchants and so on. Each group spawns together from **one random compass direction** (north, east, south or west) unless it's a ring (spread evenly round the spawn ring), one per direction, or set to come from directions the others in its set don't use. Groups "behind the boss" spawn in the boss's direction, a few blocks further out. Some come with each cycle: wave 3's Door Knights and witches with each cycle's other mobs, wave 9's elite escorts with each cycle's goons.

The rest:

- **Alive cap:** **twice the level's Chud Night cap** (100 for 4 players on wave 1, 160 on wave 10). A new cycle only starts while fewer wave mobs than that are alive. **Scheduled groups come on time however many are alive**, and they count toward the cap.
- **Team size:** the numbers below are for **4 players**. A smaller or bigger team gets smaller or bigger cycles and scheduled groups (each group about 40% of its size for 1 player, 60% for 2, 80% for 3, never below 1), using the same [team size](chud-nights.md#team-size) as Chud Nights. The number of groups doesn't change, and the boss is always one boss, with more health for a bigger team (below).
- **Elites and jockeys** can turn up on any spawn, scheduled groups included: 1% each per tier (1% on wave 1, 9% on wave 9) and **20% on wave 10**. A jockey's rider is any kind of mob you've already seen **in this wave**, each kind at the same chance (never a flyer, lurker, tunneler or boss). Wave 8 has no jockeys.
- **Gear:** wave mobs wear the same gear as that level's Chud Night mobs (see [Mob gear](chud-nights.md#mob-gear)).
- **The boss:** each wave ends with one. **The Commander says one thing:** "[Commander] *Boss* comes from the *DIRECTION* in 5 seconds!", with a raid horn and a portal cloud where it will appear. The boss spawns in the middle of the spawn ring in a portal cloud, with the wither's spawn sound, and **most bosses play their own music** while they live (see [Bosses](mobs.md#bosses)). The Commander no longer calls out other groups.
- **Enemies left** on the sidebar counts the mobs alive plus the ones still to come. Summons (maggots a mob leaves behind, siamese halves, phantom creeper copies, Elite Goon copies) don't count, and they vanish once the last other mob is dead and nothing is left to come, so the wave ends there. `/wave status` shows the kills, the mobs alive, the cap and which cycle the wave is on.
- **Gate Pearls** work during a wave; a gate's mobs aren't the wave's, so a won wave leaves them and a gate still running keeps running (see [Gate pearls](loot-bags.md#gate-pearls)).
- **The title** shows "Campaign Wave N" and the wave's name.
- **Stragglers** glow two minutes after the last group spawns.
- **Bosses** show their own health bar under the crystal's (see [Bosses](mobs.md#bosses)).

**Started during a Chud Night?** (Not possible on a blood or flood moon.) That night ends at once (its chuds vanish, no rewards, no penalty) and doesn't resume. When the wave ends, won or lost, it's the next morning and Chud Nights start again at N-01 (of the next level if you won).

**Win:** once everything has been sent and everything is dead. Every player online gets **one Boss Bag**; participants also get a Wave Bag each and more by kills (players × ⌈wave ÷ 3⌉ extra Wave Bags, one Goon Bag per 10 kill points), and the team gets **40 + 40 × wave** Team Emeralds. Bags are the wave's tier (wave 1 = Tier 1). You move up a level: bag tier +1, spawn ring 4 blocks further out (64–72 blocks at level 10), Chud difficulty to N-01 of the new level. Beating wave 10 wins the game; Chud Nights carry on at Tier 10. The rewards didn't change in 0.17.0.

**Loss:** it becomes the next morning and the pot is lost. The crystal keeps its max HP and reforms at **30% of max**. Chud difficulty goes back to the start of your level (for example 3-07 → 3-01), so the wave is forced again only once you win N-10.

## The ten waves

| # | Wave | Theme | Boss (arrives at) | Cycle (4 players) × times | Alive cap for 1 / 2 / 3 / 4 | Enemies for 1 / 2 / 3 / 4 |
|---|---|---|---|---|---|---|
| 1 | New Dawn | Beginners | Umvuthi, the Sunbird (2:00) | 30/10/4/40/70 × 5 | 40 / 60 / 80 / 100 | 102 / 150 / 201 / 249 |
| 2 | Piercing Cold | Ranged mobs and player killers | Frostmaw (1:40) | 15/4/10/10/60 × 10 | 44 / 66 / 88 / 110 | 135 / 193 / 253 / 325 |
| 3 | Iron Wall | High health | Ender Guardian (1:50) | 80/6/2/50/60 × 4 | 48 / 72 / 96 / 120 | 179 / 266 / 351 / 443 |
| 4 | Eye of the Storm | Fast mobs | Scylla (1:40) | 40/10/7/30/80 × 5 | 52 / 78 / 104 / 130 | 132 / 197 / 260 / 325 |
| 5 | The Apocalypse | Undead | The Dead King (2:30) | 60/15/10/60/70 × 4 | 56 / 84 / 112 / 140 | 152 / 218 / 295 / 366 |
| 6 | Raider's Revenge | Illagers | The Invoker (2:50) | 10/25/-5/50/80 × 6 | 56 / 84 / 112 / 140 | 121 / 174 / 225 / 279 |
| 7 | Steel Rain | Flying mobs | The Harbinger (2:10) | 20/20/1/40/70 × 6 | 60 / 90 / 120 / 150 | 152 / 218 / 283 / 355 |
| 8 | Deep Cut | The flood | The Leviathan (2:10) | 45/20/5/60/70 × 5 | 60 / 90 / 120 / 150 | 160 / 234 / 310 / 388 |
| 9 | Immovable Wall | Even higher health | Ancient Remnant (2:40) | 100/20/5/100/70 × 3 | 64 / 96 / 128 / 160 | 219 / 307 / 417 / 517 |
| 10 | Hell's Echo | The strongest mobs in the game | Echo of Tyros, First Flamebearer (1:00) | 10/10/0/2/20 × 60 | 64 / 96 / 128 / 160 | 481 / 721 / 961 / 1,201 |

**Enemies** is every mob the wave sends, scheduled groups and cycles together, bosses included and riders and summons not. Times are minutes:seconds from the wave's first spawn (on wave 8, 30 seconds after the water starts rising). The cycle's numbers are explained on [Chud Nights](chud-nights.md#cycles); a negative c (wave 6) sends the other mobs first and the goons after them.

| # | Goons | Other mobs | Scheduled groups (for 4 players) |
|---|---|---|---|
| 1 | zombie 20%, spider 60%, skeleton 20% | Digger 25%, creeper 25%, Lumberjack 25%, witch 25% | 3 groups of 3 creepers, 4 groups of 2 Diggers, 2 groups of 2 snipers from different directions, a pack of 5 wolves, a Merchant; 20 spiders behind the boss and a witch behind them |
| 2 | zombie 20%, spider 20%, skeleton 60% | Digger 20%, tunneler 15%, creeper 20%, Lumberjack 15%, rigger 10%, wolf 20% | 2 sets of 4 riggers and 2 sets of 4 Lumberjacks, one from each direction, 2 groups of 3 tunnelers, 2 groups of 2 creepers, **10 packs of 8 wolves**, **2 rings of 8 snipers**, a Merchant; 10 skeletons behind the boss and a witch behind them |
| 3 | zombie 100% | Door Knight 30%, creeper 30%, witch 20%, defuser 10%, enderman 10% | **A ring of 10 shulkers at the start**, 3 sets of 4 defusers one from each direction, 2 groups of 4 creepers, 3 groups of 3 Diggers, a Merchant; with the cycles' other mobs, 8 Door Knights (two from each direction) and 4 witches (one from each); 10 endermen right after the boss |
| 4 | koboleton 50%, zombie 20%, skeleton 10%, spider 10%, phantom 10% | Digger 10%, rigger 15%, vindicator 10%, creeper 10%, tunneler 15%, witch 10%, enderman 10%, Lumberjack 10%, alchemist 10% | 2 groups of 2 creepers, 2 groups of 3 Diggers, 3 groups of 5 riggers, 3 groups of 5 tunnelers, 5 phantoms, 3 vindicators, an **Elite vindicator**, 2 Merchants; 20 koboletons behind the boss and 3 witches behind them |
| 5 | zombie 30%, skeleton 30%, siamese 20%, koboleton 10%, phantom 10% | Digger, tunneler, Wall Wrecker, demoman, plunderer, ghast, witch, Door Knight, persecutor, medic, 10% each | **8 plunderers at the start**, two from each direction, 4 Wall Wreckers one from each direction, 4 groups of 4 persecutors, 3 groups of 2 demomen, an **Elite demoman**, 3 groups of 2 tunnelers, 2 Merchants; 20 siamese behind the boss and 2 witches behind them |
| 6 | cave spider 34%, koboleton 22%, skeleton 22%, siamese 22% | vindicator 10%, illusioner 5%, vex 5%, plunderer 10%, engineer 5%, alchemist 5%, Jammer 5%, Wall Wrecker 10%, demoman 10%, railgunner 5%, inquisitor 10%, provoker 10%, roper 10% | **A ring of 8 ropers at the start**, 4 plunderers one from each direction 5 seconds later, 3 groups of 3 vexes, **2 rings of 8 shulkers**, 2 illusioners and an **Elite illusioner**, 3 Wall Wreckers and an **Elite Wall Wrecker**, 3 groups of 2 demomen, 3 Jammers, 2 railgunners, 2 Merchants; 10 vindicators behind the boss and a provoker behind them |
| 7 | phantom 70%, husk 10%, stray 10%, cave spider 10% | phantom creeper 10%, Jammer 10%, ghast 30%, wither skeleton 10%, blaze 10%, persecutor 10%, vex 10%, engineer 5%, dread hound 5% | 5 groups of 3 vexes, 5 groups of 3 persecutors, 2 packs of 5 dread hounds, 5 sets of 4 ghasts one from each direction, **10 Elite ghasts**, **5 Elite phantom creepers**, **2 rings of 8 blazes**, 4 engineers, an **Elite wither skeleton**, 5 Jammers, 3 Merchants; 10 ghasts behind the boss |
| 8 | drowned 40%, lionfish 20%, deepling 40% | level 8's [flood moon mix](chud-nights.md#flood-moon): guardian 22%, deepling angler 16%, deepling brute 22%, deepling priest 12%, deepling warlock 12%, coral golem 12%, elder guardian 4% | **2 rings of 8 guardians** (at the start and at 3:00), 2 sets of 4 deepling anglers and 2 sets of 4 coral golems, one from each direction, 2 groups of 3 deepling warlocks, 5 deepling brutes, **2 Elite elder guardians**, 2 coralssus from different directions (2:45) and an **Elite coralssus** (3:20); 12 deepling brutes behind the Leviathan and 2 deepling priests behind them. No Merchants, no jockeys |
| 9 | husk 50%, stray 10%, cave spider 10%, koboleton 20%, siamese 10% | bulwark 30%, provoker 20%, phantom creeper 10%, Wall Wrecker 10%, wither skeleton 5%, inquisitor 10%, dread hound 5%, plunderer 10% | With each cycle's goons: 4 **Elite provokers**, 8 **Elite bulwarks** and 4 **Elite medics**, from every direction. Also 3 groups of 4 inquisitors, 2 groups of 2 **Elite inquisitors**, 5 groups of 2 wither skeletons, **5 Elite wither skeletons**, 2 sets of 4 **Elite Wall Wreckers** one from each direction, 3 groups of 2 **Elite dread hounds**, 2 sets of 8 plunderers (two from each direction), **10 Elite phantom creepers** and **3 Elite Merchants**; 30 koboletons when the boss comes and 4 provokers behind them |
| 10 | husk, stray, cave spider, koboleton, siamese, phantom, the same chance each | every other mob that's still around after level 6, 4% each: inquisitor, tunneler, Wall Wrecker, phantom creeper, demoman, ghast, plunderer, engineer, wither skeleton, provoker, bulwark, defuser, medic, roper, dread hound, enderman, alchemist, illusioner, vex, persecutor, railgunner, blaze, Jammer, firecaller, shulker | Only the boss, **Tyros**. **Elite and jockey chance 20%** (1 in 5) |

- **Wave 8 floods the arena** like a [flood moon](chud-nights.md#flood-moon): the sea rises when the wave starts, the first mobs come **30 seconds later**, from the water, and the water drains when the wave ends. Like on a flood moon you get Water Breathing and Night Vision while the water is up. Every mob is a water mob; kill the [guardians](mobs.md#flood-moon-mobs) first, their beam makes the strongest mob they can see very hard to kill.
- **Wave 10** sends 60 small cycles of every late mob, no early-game mobs (the ones that stop by level 6), no Merchants and no water mobs.
- **Waves 9 and 10 are the biggest by far.** Most waves hold about half the mob health of their level's toughest Chud Night, packed into 3 to 6 minutes, plus the boss. Wave 9 has more than level 9's whole N-10 night, with 125 Elites for 4 players, and wave 10 about 1.8 times level 10's.
- Some waves bring a mob before (or after) the level it comes on in Chud Nights: wave 1's wolves (Chud Nights from level 2) and wave 8's coralssus (flood moons from level 9), for example.

**How hard:** campaign waves are meant to be **nearly impossible without defenses**. In our simulations every wave was lost at every team size with no walls or turrets, the crystal falling 20–45 seconds in (35–72 with walls alone). With walls, four turrets and spikes the simulations still lost most waves. Since 0.17.6's stronger turrets that base held wave 1 at every team size and, for one player, waves 1–7 in most runs; larger teams still lost most of waves 3–7, and every team lost waves 8–10. Since 0.17.7 melee crowds also hit walls down (see [Mobs hitting walls](mobs.md#mobs-hitting-walls)): in our simulations waves 1–5 changed little behind cobblestone or better, but in wave 10 every material except deepslate opened within about a minute (white concrete after 52–55 s with 4 players), and the crystal took up to about 15% more damage. The simulations are pessimistic: they lose Chud Nights that players win too. Nobody has played the new waves yet, so this is a first pass, and waves 9 and 10 are the first to look at after a playtest.

**The boss's health grows with your team** (×1 for 1 player, +50% for each extra player), and so does every group. The boss's damage is the same for any team size. The numbers are on [Bosses](mobs.md#bosses).

**Download:** every wave's mixes, cycles, boss numbers and full schedule (time, mob, count for 1 to 4 players, where it comes from), one tab per wave, are in the [nights and waves spreadsheet (.xlsx)](/downloads/crystalsiege-nights-0.17.0.xlsx), or in one table as [CSV](/downloads/crystalsiege-waves-0.17.0.csv). They're the game's own numbers.

`/wave list` prints the waves in game. Operators can start any wave with `/wave <n>`, **with no vote**: it goes straight to the 10-second countdown and then plays like a normal campaign wave at that number (night, rewards). It's refused in the same cases as a normal start (the crystal was hit in the last 10 seconds, or a wave is already starting or running). The level only moves up when n is this level's wave. The rewards are wave n's: Tier n bags and 40 + 40 × n Team Emeralds, while bags from kills during it are your level's tier. **`/wave boss <n> [players]`** sends only wave n's boss, as a test (see [Commands](commands.md)).

### Before 0.17.0

Until 0.17.0 each wave was a fixed list of groups that grew with the wave's difficulty (n-05), with at most 100 mobs alive, the Commander calling out notable groups, and the same size for any team: 1 First Contact (Sir Pumpkinhead), 2 Diggers and Rams (the Siege Ram), 3 Frost and Fang (Krampus), 4 Iron Tide (the Invoker), 5 The Monstrosity (Netherite Monstrosity), 6 Harvest of Heads (Lord Pumpkinhead), 7 Ignition (Ignis), 8 Steel Rain (the Harbinger), 9 Curse of the Deep (Maledictus) and 10 The Dead King. None of those waves is in the game any more.

## Votes

**Skip day** and **Start campaign wave** (the crystal menu buttons, `/skipday`, `/ready`, `/campaign start`) start a vote instead of acting at once.

- Chat names who started it, with clickable **[Accept]** and **[Decline]** (or type `/vote yes` / `/vote no`). The starter's vote counts as accept.
- **Voters** are the players online and not spectating when the vote starts.
- **Skip day** passes with at least half the voters accepting **and** at least 2 accepts. Alone on the server, your own vote is enough.
- **Campaign wave** needs **every** voter to accept. Since 0.16.0 it can't be started during a blood moon or a flood moon: the button and the vote say "Not during a blood moon: survive it first." (or flood moon).
- The vote ends as soon as the result is certain, or fails after **30 seconds**. One vote at a time. The campaign wave forced after you win N-10, and an operator's `/wave <n>`, need no vote.
