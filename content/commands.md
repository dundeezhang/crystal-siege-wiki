**Everyone:**

| Command | What it does |
|---|---|
| Right-click the crystal, or `/campaign` | The crystal menu: vote to Skip day or Start campaign wave, and (since 0.20.0) buy [team upgrades](crystal.md#team-upgrades) |
| `/skipday` (or `/ready`) | Same as the Skip day button: starts a vote (daytime only, and since 0.20.6 not while the game is paused; if it passes, chuds arrive 5 s later) |
| `/campaign start` | Same as the Start campaign wave button: starts a vote that needs everyone |
| `/vote yes`, `/vote no` | Accept or decline the running vote (same as clicking **[Accept]** / **[Decline]** in chat) |
| `/crystal` | Crystal position, HP, under attack or regenerating |
| `/crystal menu` | Opens the crystal menu |
| `/crystal tp` | Teleports you to the crystal |
| `/emeralds` | Team Emerald balance |
| `/bag odds <kind> [tier]`, `/bag odds <kind> level <1-50>` | What a bag can give (kinds: goon, wave, elite, boss; Trader Egg and Keeper Egg chances listed separately; `/bag odds boss 10` shows the Tier 10 Boss Bag's single book). Since 0.18.0 `level <1-50>` says which tier a level drops and shows that tier, for example `/bag odds goon level 47`: "Level 47 of 50 drops tier 10 bags". `/bag` on its own shows help |
| `/wave list`, `/wave status` | The ten campaign waves; progress of the running one: kills, mobs alive, the alive cap and (since 0.17.0) which cycle it's on |
| `/tiers` | The wall materials' letter tiers, F Dirt up to S Obsidian (since 0.15.1; see [Siege hardness](defenses.md#siege-hardness)). Operators also have `/cs tiers` |

**Operators only:**

| Command | What it does |
|---|---|
| `/start game [again] [players]` (old name: `/startgame`) | Start (or restart) the game: crystal at 0,0 on the bedrock pyramid, clears trees in the zone, survival for everyone, Level 1 (first Chud Night in 5 minutes), emeralds 0, no [team upgrades](crystal.md#team-upgrades), and (since 0.21.0) every placed [Emerald Farm](defenses.md#emerald-farm) gone. A Gate Pearl's gate still running from the old game closes and its mobs go (since 0.20.6). A [vote](waves.md#votes) that's still open is closed (since 0.21.6). If the game is paused, starting a new one ends the pause (since 0.21.3; before, the new game stayed paused). On Peaceful it warns you: Peaceful removes every siege mob (since 0.16.11 the warning says `/difficulty normal`; it said `/difficulty hard`). Since 0.16.8 it also sets the **team size** for Chud Night mob counts: the players online at that moment, or the number you give (1 to 8, e.g. `/start game 2`); the start message says which (see [Team size](chud-nights.md#team-size)) |
| `/start game reset [players]`, then `/start game reset confirm [players]` | A new game on a fresh world: the first command lists what goes (every build, chest, inventory, ender chest and advancement, the crystal, Team Emeralds and all progress) and what stays (whitelist, operators, settings, mods, seed and gamerules); confirm within 60 s. Everyone is disconnected, the old world is archived on the server (never deleted), and the server is back in about 2 minutes with the game started at Level 1 on the same seed. Since 0.16.8 the team size is the players online when you confirm (counted before everyone is disconnected), or the number you give with either command (1 to 8; a number given with the first one is kept for the confirm) |
| `/difficulty [easy\|normal\|hard]` | Minecraft's own command. The server plays on **Normal** (since 0.16.11; it was Hard). Since 0.16.11 a difficulty an operator picks **stays after restarts**; `/difficulty normal` goes back to the default. A `/start game reset` world starts on Normal. Peaceful removes every siege mob |
| `/cs spawn <mob> [count] [elite]` | Test mobs with the real AI, aggro rules and abilities. Use the names from the [mob list](mobs.md#every-mob); add `elite` for an Elite. Test mobs earn nothing, no Team Emeralds either, and neither does a siege mob removed with `/kill`. There's no difficulty argument: every mob has fixed stats, bosses included (see [Bosses](mobs.md#bosses)) |
| `/cs mobs [class]` | Lists every mob name by class, with its levels |
| `/cs book` | The debug book: a page per class, each mob with links to spawn one, five, or one Elite (`/cs spawn <mob> 1`, `5` or `1 elite`); tools on the last page |
| `/cs jockey [mount] [elite] [rider] [elite]` | Spawns a jockey where you stand, as test mobs like `/cs spawn` (since 0.14.0; mob names tab-complete). With no names, a random pair this level could roll; with only a mount, a random rider on it. Bosses and flying riders are refused. Example: `/cs jockey spider elite zombie` |
| `/cs engineers` | One line per engineer alive (since 0.16.5): what it's doing (approaching, holding cover, hiding, fighting a player, in a fort), its target, distance and clear shot, sand used, shots, covers, forts, moves and peeks. See [Engineers](mobs.md#engineers) |
| `/cs clear` | Removes chud and test mobs (jockeys from `/cs jockey` too), and the summons they left (siamese halves, phantom creeper copies, maggots). Since 0.21.1 a removed boss's health bar goes with it (Sir Pumpkinhead's, Krampus' and the Siege Ram's used to stay for up to 10 seconds). Since 0.21.7 it also removes mobs that are still on their way from far off; before, they could turn up afterwards |
| `/cs areareset [radius]` | Resets the area within the radius (since 0.16.7 **96 blocks by default**: the biggest spawn ring's outer edge, 72, plus 24; 120 in 0.16.2 to 0.16.6, 48 before; 4 to 160) straight away. Since 0.16.2 it clears up to 80 blocks above the ground (64 before), so it also clears flood moon water; the default takes about 11 seconds (18 before 0.16.7), and the done message says how long it took (since 0.13.1 there's no confirm step; `confirm` at the end is still accepted). Refused during a Chud Night, a campaign wave or a gate, (since 0.13.3) while a flood or unflood runs, and (since 0.16.0) while a flood moon's water is still in the world (since 0.16.2 the refusal points to `/cs floodmoon status`). Since 0.17.5 it also clears the built-block marks in its radius: the fresh ground it lays is natural |
| `/cs placed`, `/cs placed check <pos>`, `/cs placed mark <from> <to>`, `/cs placed rule off`/`on` | The [natural-block rule](mobs.md#what-mobs-can-break) (since 0.17.5): how many blocks are marked as built and whether the rule is on; whether one block counts as natural or built, and why; mark a box as built (`/setblock` and `/fill` don't mark blocks); switch the rule off (or on again) until the next restart, for a before/after look (never saved) |
| `/cs lootdump` | Writes the full loot table (every drop of every bag at every tier, with its chance) as a spreadsheet file on the server; the same data is the [loot sheet](loot-bags.md#whats-inside) |
| `/cs status` | Day or night, blood moon (since 0.16.0 also a running flood moon), level (since 0.18.0 "level N of 50"), difficulty (23-01, with the level's last night and the table night it plays like, "today's 2-06"), bag tier, ring, which campaign wave comes after which level, chuds alive, pot, emeralds, campaign, jammed, and (since 0.16.8) "mob counts for N players (xM)" |
| `/cs players [n]` | The [team size](chud-nights.md#team-size) for Chud Night mob counts (since 0.16.8). Alone: the team size, its multiplier, and tonight's goons, other mobs and alive cap next to the table's 4-player numbers. With a number (1 to 8): sets it, saved with the game. A change applies when the next cycle begins; a cycle already running keeps its numbers |
| `/cs difficulty <1.01–50.03>`, `/cs level <1–50>` (or `/cs stage`), `/cs nights <1–4>` | Set the Chud difficulty (typed as a decimal: 23.02 is shown as 23-02), the level (also bag tier and ring; the answer says the table night it plays like and which wave comes after which level) or the night on this level (4: L-03 won, so the campaign wave is due). Since 0.18.0 there are 50 levels of nights L-01 to L-03 (from 0.15.0, 10 levels of N-01 to N-10, `/cs nights` 1–11; before, 1.00–10.15) |
| `/cs cycles [debug]` | The current Chud Night's cycle clock: which cycle it's on, how many of each group have come, whether it's waiting for the alive cap, and why (since 0.15.0; see [Cycles](chud-nights.md#cycles)). Since 0.16.8 the cycle and cap it shows are scaled for the team size |
| `/cs moons` | The [moon](chud-nights.md#moons) schedule (since 0.19.1): swarm on 10-02, thunder on 20-02, flood on 30-02, gold on 40-02 and (since 0.19.3) the level 50 blood moon on 50-02 |
| `/cs swarmmoon`, `/cs thundermoon`, `/cs goldmoon` | Make the next Chud Night a swarm, thunder or gold moon (since 0.19.1), whatever the level. Also in the debug book |
| `/cs bloodmoon` | Make the next Chud Night a [blood moon](chud-nights.md#blood-moon), whatever the level (since 0.16.0 this cancels a flood moon set with `/cs floodmoon`). Since 0.19.3 it has Frenzy and Undying, like the game's own blood moon on 50-02 (in 0.19.1 and 0.19.2 this was the only way to get one) |
| `/cs undying always`, `never`, `normal` | **Since 0.19.3.** Fixes the blood moon's [Undying](chud-nights.md#blood-moon) roll until changed back, for tests and screenshots: every chud that may stand back up does, none does, or the real 1 in 4 |
| `/cs floodmoon` | Make the next Chud Night a [flood moon](chud-nights.md#flood-moon) (since 0.16.2; in 0.16.0 and 0.16.1 this was `/cs flood` alone). Cancels a blood moon set with `/cs bloodmoon`. On mob level 1 (levels 1–19), which has no flood mobs, the night floods but sends the normal mobs. Since 0.19.1 the game's own flood moon is always 30-02. If the arena is still flooded with `/cs flood` at nightfall, the night's own water waits and rises after `/cs unflood` (since 0.21.7 always; before, it could stay away after a new game) |
| `/cs floodmoon status` | The flood moon's water (since 0.16.2). With no water up, it says what a flood moon would do at the current level: how far out and how high the sea goes, how fast it rises and where its mobs come from |
| `/wave <n>`, `/wave stop` | Start campaign wave n with **no vote**: the 10-second countdown, then a normal campaign wave at that number (night, rewards; the level only moves on when n is the wave your level leads to). Refused while the crystal is under attack or a wave is starting or running. `/wave stop` stops it, and also ends a running Chud Night: its mobs and projectiles go, no bags, no Team Emeralds for the night or wave (what kills already paid stays), no penalty, and it becomes morning (the night still counts). Traders and Crystal Keepers refill their stock (after a stopped wave too since 0.20.6) |
| `/wave boss <n> [players]` | **Since 0.17.0.** Wave n's boss on its own as a test wave: the Commander's call, the spawn, its music and its health for that many players. See [Bosses](mobs.md#bosses) |
| `/crystal heal`, `sethp <n>`, `setmax <hp>`, `invulnerable <true/false>`, `give`, `here`, `remove` | Crystal tools (`setmax` sets the max HP) |
| `/skipday force` (or `/ready force`) | Skips the day at once, with no vote. Refused while the game is paused (since 0.20.6) |
| `/skipnight` | Jumps a running Chud Night to **5 seconds before dawn** (since 0.16.12). Spawning has stopped by then; chuds still out there keep fighting, and the night ends normally at dawn, won or lost, with its pot and Team Emeralds. [Emerald Farms](defenses.md#emerald-farm) earn nothing for the skipped time (since 0.21.0). Everyone hears a raid horn and reads who skipped it. Refused before `/start game`, while paused, during a campaign wave or its countdown, while a Gate Pearl's waves run, with no Chud Night going and in the night's last 5 seconds |
| `/cs campaign start` | Same as `/campaign start` |
| `/vote check` | Prints the vote decision table (who passes with how many accepts and declines) |
| `/cs odds` | Elite and jockey chances at mob levels 1, 5 and 10, normal and blood moon |
| `/cs flicker <seconds>` | Samples the Jammer flicker for that long; the result goes to the server log |
| `/cs defense`, `/cs defense blast`, `/cs defense set <damage> <radius> <rate>`, `/cs defense off` | The crystal's [self-defense](crystal.md#crystal-self-defense): show its status, fire one blast now, set its damage, radius and rate, or turn it off |
| `/cs upgrade list`, `/cs upgrade set <id> <level>`, `/cs upgrade reset` | **Since 0.20.0.** The [team upgrades](crystal.md#team-upgrades): list them, set one's level, or reset them all |
| `/cs explosions` | Turns on or off logging of what each blast hits |
| `/cs selftest all`, `list`, `abort`, `<names>` | Runs the automated game checks (one at a time, in a test area) and logs PASS/FAIL for each. Since 0.21.2 `/cs selftest metrics` repeats the last run's measurements as its reply |
| `/emeralds set <n>` | Set the Team Emerald balance. Since 0.22.0 prices are 40 times higher, so give a test team 40 times as much as you used to |
| `/bag give <kind> [tier] [count] [players]`, `/bag sim <kind> <tier> <bags>` | Bag items; simulate openings |
| `/fillball <material> [count]` | Fill Balls, 16 if no count (dirt, oak, cobblestone, bricks, deepslate, concrete, obsidian; bags only give dirt; the old name deepslate_bricks gives deepslate) |
| `/blueprint <design> [<material> [count]]` | Blueprints (wall, floor, pillbox, tower, big_wall; oak, cobblestone, bricks, deepslate, concrete, obsidian). With no material, one of that design in each of the 6 materials |
| `/cs give weapon <name>`, `/cs give ammo <kind>` | A bag's weapon kit (`chemical_thrower`, `revolver` …) or one ammo roll's stack (`ethanol_barrel` …), exactly as a bag gives them; a wrong name lists the right ones |
| `/cs bench give [players]`, `/cs bench parts <n> [players]`, `/cs bench mark <x y z> <1-3>` | **Since 0.19.0.** A Turret Bench (for a player who lost theirs), n Turret Parts (1 to 640), or set a placed turret's mark (Mk I to III); see [Turret Bench](defenses.md#turret-bench) |
| `/cs trowel give [players]`, `/cs trowel damage <x y z> <health>` | **Since 0.19.4.** A [Repair Trowel](defenses.md#repair-trowel) (for a player who lost theirs), or put that much mob damage on a built block, to test repairs |
| `/cs farm`, `/cs farm give [players]`, `/cs farm grow <seconds>`, `/cs farm raiders all`/`normal` | **Since 0.21.0.** [Emerald Farms](defenses.md#emerald-farm): how many stand, where and how long each has grown tonight; give one; let every farm grow that much more (1 to 600 seconds, in a Chud Night only); send every goon that can at the farms (still 3 at each), or the usual 1 in 5 again, for tests |
| `/gate give <small/big> <tier>`, `/gate open <small/big> <tier>`, `/gate close`, `/gate status` | Gate Pearls and test gates. A pearl opens on the block you click; `/gate open` still sends its waves from the spawn ring |
| `/cs pause`, `/cs resume` | Pause the game: the clock, all countdowns and the day cycle stop, siege mobs freeze and can't be hurt, the crystal can't be hurt, projectiles in the air vanish, turrets stop. Since 0.20.6 the day can't be skipped during a pause, by vote or with `/skipday force`, and an open vote waits for `/cs resume`; since 0.21.6 the crystal menu's Skip day and Start campaign wave buttons say "The game is paused." The sidebar shows PAUSED; it survives a restart. `/start game` ends it (since 0.21.3) |
| `/kit …`, `/survival`, `/creative`, `/spectate`, `/heal` | Testing kits and game modes. `/kit gear <rarity> loose` gives the nine gear pieces straight into your inventory instead of in a shulker box |
| `/cs testbase`, `/cs testbase <name>` | Test bases for mob tests (see [Test bases](#test-bases)) |
| `/cs boss`, `/cs boss <name> [distance]` | List the bosses, or spawn one to test with its own mod's health and damage (since 0.13.3; see [Testing bosses](#testing-bosses)). For a boss as it comes in its wave, use `/wave boss <n>` |
| `/cs flood <depth> [radius]`, `/cs unflood` | Flood the arena around the crystal for the Leviathan, and drain it again (since 0.13.3; see [Testing bosses](#testing-bosses)). `/cs flood` alone or `/cs flood status` shows the status and help (again since 0.16.2; in 0.16.0 and 0.16.1 `/cs flood` alone set up a flood moon, which is now `/cs floodmoon`) |

**Spawning every mob type**, elites included (run where you stand, near the crystal):

```
/cs spawn zombie 1                /cs spawn zombie 1 elite
/cs spawn skeleton 1              /cs spawn skeleton 1 elite
/cs spawn digger 1                /cs spawn wall_wrecker 1 elite
/cs spawn creeper 1               /cs spawn ghast 1 elite
/cs spawn lumberjack 1            /cs spawn vindicator 1 elite
/cs spawn witch 1                 /cs spawn door_knight 1 elite
/cs spawn enderman 1              /cs spawn phantom 1 elite
/cs spawn sniper 1                /cs spawn jammer 1 elite
/cs spawn dead_king 1
```

Replace the name with any mob from the [Mobs](mobs.md#every-mob) tables and the count with up to 30. Since 0.13.2 the Digger and the Lumberjack spawn as `digger` and `lumberjack`; their old names `miner` and `builder` still work. Since 0.16.13 the wolf spawns as `wolf` or `savager`. There's no difficulty to pick: every mob has fixed stats, bosses included. The debug book (`/cs book`) gives clickable links for every mob at once. Bosses have no Elite form.

## Test bases

`/cs testbase` (operators, since 0.13.0) builds an obstacle course around the crystal to see how mobs handle each kind of obstacle. **Each side of a base has a different obstacle.** It's a testing tool only: nothing in it changes loot, mobs, waves or balance.

- `/cs testbase` lists the bases. `/cs testbase <name>` places one straight away (since 0.13.1; `confirm` at the end is still accepted), then says what it placed and how many solid blocks it replaced.
- It clears a 21×21 area, 6 high from the crystal's level, keeping the 5×5×3 crystal zone and every mob, player and item. Holes in the floor are filled with dirt.
- Each side's obstacle fills a band 6–9 blocks out from the crystal, 11 wide: a wall sits on the band's inner edge, traps and moats fill the whole band. Walls are 3 high; moats, pits and floors are 4 wide.
- The four corners are solid obsidian (4×4, 3 high), so every way in on foot crosses one side's band.
- **Every block is one a loot bag can give**, or what one becomes: lava from a lava bucket, big dripleaf grown with bone meal from bag bones, an oak door crafted from bag oak logs. No water: bags don't give any.
- `/cs areareset` puts the ground back.

| Base | North | East | South | West |
|---|---|---|---|---|
| `walls-low` | dirt wall | oak log wall | cobblestone wall | bricks wall |
| `walls-high` | white concrete wall | deepslate wall | obsidian wall | glass wall |
| `traps` | bamboo spikes, points up | cactus on sand, every other block | pointed dripstone, points up | cobweb, 2 high |
| `moats` | lava moat, 2 deep | open pit, 3 deep | pit covered by big dripleaf | cobblestone wall with an oak door |
| `floors` | magma floor | soul sand floor | nothing (to compare against) | ditch, 1 deep |

All 20 obstacles are different. **First test runs** (wave 3, two runs each, no players): mobs met every side of both bases they were tried on. With `walls-low` the crystal lost about 40% less than with no base in one pair of runs (first hit at 40 s instead of 21 s) and about 10% less in another. On `traps`, spikes killed or stopped most of what walked onto them, upward dripstone on flat ground barely slowed mobs, and mobs cleared cobwebs and broke cactus. Two runs is a demonstration, not a balance number.

## Testing bosses

`/cs boss` and `/cs flood <depth>` (operators, since 0.13.3) are for trying out bosses at the crystal. (The flood moon has its own command, `/cs floodmoon`.) **They change nothing in the game.** To see a boss exactly as it comes in its campaign wave (its wave health, damage, music and the Commander's call), use **`/wave boss <n> [players]`** instead (since 0.17.0).

- `/cs boss` (or `/cs boss list`) lists the bosses. `/cs boss <name> [distance]` (names tab-complete) spawns one on the spawn ring on your side of the crystal, or `distance` blocks out (8 to 128). The spawn message gives its health and attack damage.
- **Since 0.16.10 it has its own mod's health and damage**, not a wave's, and health bonuses other mods add are taken off (its own mod's bonuses and potion effects stay). Bosses in campaign waves have their own wave numbers instead (see [Bosses](mobs.md#bosses)), and since 0.17.0 Umvuthi stands still and beams the crystal only in its wave.
- **The wave argument is gone** (since 0.16.10). The old form `/cs boss <name> <wave> <distance>` still works and says the wave is ignored, and so does a lone number under 8. Before 0.16.10 `wave` (1 to 10) picked which wave's boss health and damage it got.
- **It hits the crystal exactly as hard as it would hit a player without armour** (×1 on the server's Normal since 0.16.11; ×1.5 on Hard before). Since 0.16.10 that's true of its area attacks, beams and projectiles too: attacks that grow with the target's max health count the crystal as a player with 20, beams and spells can't hit it more often than they could hit you (a new hit within half a second does only what it exceeds the last one by), and projectiles that hit the crystal itself do what they'd do to a player (before, a fixed 4–6 or nothing).
- It's an ordinary siege boss: the crystal is its target, it has a health bar (its own mod's, or our purple one if it has none; see [Bosses](mobs.md#bosses)), it drops no loot and adds nothing to the pot, what it summons counts as its own, and `/cs clear` removes it.

| `/cs boss` name | Boss | In the game | Health, attack damage with `/cs boss` |
|---|---|---|---|
| `umvuthi` | Umvuthi, the Sunbird (Mowzie's Mobs) | Wave 1's boss since 0.17.0; with `/cs boss` it's ranged and comes in to about 12 blocks | 150, 2 |
| `frostmaw` | Frostmaw (Mowzie's Mobs) | Wave 2's boss since 0.17.0; kept awake | 250, 10 |
| `ender_guardian` | Ender Guardian (Cataclysm) | Wave 3's boss since 0.17.0 | 333, 16 |
| `scylla` | Scylla (Cataclysm) | Wave 4's boss since 0.17.0 | 390, 18 |
| `dead_king` | The Dead King (Iron's Spells) | Wave 5's boss since 0.17.0 (wave 10's before); ranged, flies in its second phase (in `/cs boss` since 0.16.10) | 500, 10 |
| `harbinger` | The Harbinger (Cataclysm) | Wave 7's boss since 0.17.0 (wave 8's before) | 390, 9 |
| `leviathan` | The Leviathan (Cataclysm) | Wave 8's boss since 0.17.0; **needs water** | its own mod's |
| `ancient_remnant` | Ancient Remnant (Cataclysm) | Wave 9's boss since 0.17.0 | 450, 25 |
| `tyros` | Echo of Tyros, First Flamebearer (Iron's Spells) | Wave 10's boss since 0.17.0 (in `/cs boss` since 0.16.10); ranged, its own health bar, summons that count as its own | 1,000, 10 |
| `monstrosity` | Netherite Monstrosity (Cataclysm) | Test only since 0.17.0 (wave 5's boss before) | 600, 25 |
| `ignis` | Ignis (Cataclysm) | Test only since 0.17.0 (wave 7's boss before) | 450, 14 |
| `maledictus` | Maledictus (Cataclysm) | Test only since 0.17.0 (wave 9's boss before) | 420, 13 |
| `tongbi` | Tongbi, the Sculptor (Mowzie's Mobs) | Test only; ranged, comes in to about 12 blocks | 140, 10 |

`/cs spawn` can spawn these bosses too, but only `/cs boss` gives a boss its own mod's health and damage, and only `/wave boss` its wave's.

**The Leviathan** can't be hurt out of water and circles its target at range, so `/cs boss leviathan` is refused unless its spot is water, and then spawns it under the surface. Flood the arena first:

- `/cs flood <depth> [radius]` fills a circle around the crystal with water up to `depth` (1 to 32) blocks above the crystal's floor. It says what it will do (the water level, the radius, about how many seconds, and that `/cs unflood` takes it away) and floods straight away; `confirm` at the end is still accepted. `/cs flood` on its own or `/cs flood status` shows the status (since 0.16.2 again; the flood moon is `/cs floodmoon`).
- The radius is the spawn ring's outer edge + 24 by default (since 0.16.7: 60 blocks on levels 1–5, 4 more for each campaign wave won, 96 on levels 46–50; before, up to 128), or 8 to 128 if you give one. A 60-block flood takes about 9 s.
- Only air, plants and flowing water become water, from the water level down to the first other block, so caves and roofed rooms stay dry. The crystal still works under water and takes no drowning damage.
- Refused during a Chud Night, a campaign wave (or one starting), a gate, an area reset, another flood or unflood, while the arena is already flooded, and (since 0.16.0) while a flood moon's water is in the world.
- `/cs unflood` drains exactly the water the flood placed (also half-way through a flood); in a test a 60-block unflood finished within 20 s. Plants the water washed away stay gone, and grass that was under water stays dirt (`/cs areareset` makes it grass again). Water that spilled past the edge drains only where players are near.
- While the arena is flooded, water sources don't spread into new ones (the game rule is put back by the unflood). Animals in the area float about in the water.
