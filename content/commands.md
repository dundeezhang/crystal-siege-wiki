**Everyone:**

| Command | What it does |
|---|---|
| Right-click the crystal, or `/campaign` (also `/crystal menu`) | The crystal menu: vote to Skip day or Start campaign wave, hold the day, buy max HP, a full heal and [team upgrades](crystal.md#team-upgrades) |
| `/skipday` (or `/ready`) | Same as the Skip day button: starts a vote by day (if it passes, chuds arrive 5 s later). While the night waits for missing players it starts the night at once. Not while the game is paused |
| `/campaign start` | Same as the Start campaign wave button: starts a vote that needs everyone. Not during a Chud Night |
| `/vote yes`, `/vote no` | Accept or decline the running vote (same as clicking **[Accept]** / **[Decline]** in chat) |
| `/scout` | Today's [scout report](chud-nights.md#scout-report) again: tonight's mobs, the side they come from, and the moon or campaign wave |
| `/guide` | A new copy of the guide book. If you carry one, it's brought up to date |
| `/crystal` | Crystal position, HP, under attack or regenerating |
| `/crystal tp` | Teleports you to the crystal |
| `/emeralds` | Team Emerald balance |
| `/bag odds <kind> [tier]`, `/bag odds <kind> level <1-50>` | What a bag can give (kinds: goon, wave, elite, boss), at your tier, a tier you name or a level's tier. `/bag` on its own shows help |
| `/wave list`, `/wave status` | The ten campaign waves; progress of the running one: kills, mobs alive, the alive cap and which cycle it's on |
| `/tiers` | The wall materials' letter tiers, F Dirt up to S Obsidian (see [Siege hardness](defenses.md#siege-hardness)) |

**Operators only, the game:**

| Command | What it does |
|---|---|
| `/start game [players]` | Starts the game: crystal at 0,0 on the bedrock pyramid, clears trees in the zone, survival and a [starting kit](quick-start.md) for everyone, Level 1 (first Chud Night in 5 minutes). Mob counts follow how many players are online; with a number (1 to 8) they stay at that [team size](chud-nights.md#team-size). On Peaceful it warns you: Peaceful removes every siege mob |
| `/start game short [players]` | A short game: 30 of the 50 levels (1, 3, 5, 6, 8, 10 … 46, 48, 50), so 90 Chud Nights, with all ten campaign waves and moons. Each Chud Night pays about 1.7 times the bags and Team Emeralds |
| `/start game again [short\|full] [players]` | A new game on the same world, from Level 1 with a new kit for everyone online. Gone: Team Emeralds, the pot, [team upgrades](crystal.md#team-upgrades), the self-defense, bought max HP and every placed [Emerald Farm](defenses.md#emerald-farm). Builds, chests and inventories stay, and everything in them keeps working. It ends a pause, a running night or wave and an open [vote](waves.md#votes). Without `short` or `full` the new game is as long as the old one |
| `/start game reset [short\|full] [players]`, then `/start game reset confirm` | A new game on a **fresh world**: the first command lists what goes (every build, chest, inventory, ender chest and advancement, the crystal, Team Emeralds and all progress) and what stays (whitelist, operators, settings, mods, seed and gamerules), and says whether the new game is a short or a full one; confirm within 60 s. Everyone is disconnected, the old world is archived on the server (never deleted), and the server is back in about 2 minutes with the game started |
| `/cs players [n \| auto]` | The [team size](chud-nights.md#team-size), whether it's automatic or pinned, and tonight's goons, other mobs and alive cap. A number (1 to 8) pins it from the next cycle on, `auto` lets it follow who is online again |
| `/difficulty [easy\|normal\|hard]` | Minecraft's own command. The server plays on **Normal**; a difficulty an operator picks stays after restarts. A `/start game reset` world starts on Normal |
| `/cs pause`, `/cs resume` | Pause the game: the clock, all countdowns and the day cycle stop, siege mobs freeze and can't be hurt, the crystal can't be hurt, projectiles in the air vanish, turrets stop. No day skip and no campaign start, and an open vote waits. The sidebar shows PAUSED; it survives a restart |
| `/skipday force` (or `/ready force`) | Skips the day at once, with no vote, or starts a night that waits for missing players |
| `/skipnight` | Jumps a running Chud Night to **5 seconds before dawn**. Chuds still out there keep fighting, and the night ends normally at dawn, won or lost, with its pot and Team Emeralds. [Emerald Farms](defenses.md#emerald-farm) earn nothing for the skipped time |
| `/campaign start` in a Chud Night (also `/cs campaign start`) | From an operator it starts the campaign wave with no vote and ends the night (no rewards, no penalty). Not during a [moon](chud-nights.md#moons) |
| `/wave <n>` | Starts campaign wave n with **no vote**: the 10-second countdown, then a normal campaign wave with its rewards. The level only moves on when n is the wave your level leads to. Not while the crystal is under attack, during a moon, or while a wave is starting or running |
| `/wave stop` | Stops a campaign wave or a Chud Night: its mobs and projectiles go, no bags and no Team Emeralds for the night or wave (what kills already paid stays), no penalty, and it becomes morning |
| `/emeralds set <n>` | Set the Team Emerald balance |
| `/cs status` | Day or night and tonight's moon, level, difficulty, bag tier, ring, team size, chuds alive, pot, Team Emeralds, the campaign, a held day or a waiting night; in a short game also which level comes next |
| `/cs record [n]` | The last nights and waves in numbers: result, length, mobs killed by players and turrets, crystal damage, deaths, blocks broken, turrets (5 without a number, at most 50) |
| `/cs chronicle` | Gives you the book of the ending as it would read now |

**Operators only, handing things out:**

| Command | What it does |
|---|---|
| `/cs kit give [players]` | A starting kit without the Team Emeralds, the Turret Bench and the Repair Trowel |
| `/cs bench give [players]`, `/cs trowel give [players]`, `/cs farm give [players]` | A [Turret Bench](defenses.md#turret-bench), a [Repair Trowel](defenses.md#repair-trowel) or an [Emerald Farm](defenses.md#emerald-farm), for a player who lost theirs |
| `/cs bench parts <n> [players]` | n Turret Parts (1 to 640) |
| `/cs egg trader <tier>` | A Trader Egg of that tier |
| `/bag give <kind> [tier] [count] [players]` | Loot bags |
| `/fillball <material> [count]` | Fill Balls, 16 if no count (dirt, oak, cobblestone, bricks, deepslate, concrete, obsidian; bags only give dirt) |
| `/blueprint <design> [<material> [count]]` | Blueprints (wall, floor, pillbox, tower, big_wall, corner; oak, cobblestone, bricks, deepslate, concrete, obsidian). With no material, one of that design in each of the 6 materials |
| `/cs give weapon <name>`, `/cs give ammo <kind>` | A bag's weapon kit (`chemical_thrower`, `revolver` …) or one ammo roll's stack (`ethanol_barrel` …), exactly as a bag gives them; a wrong name lists the right ones |
| `/crystal heal`, `sethp <n>`, `setmax <hp>`, `invulnerable <true/false>`, `give`, `here`, `remove` | Crystal tools (`setmax` sets the max HP) |
| `/kit …`, `/survival`, `/creative`, `/spectate`, `/heal` | Testing kits and game modes. `/kit gear <rarity>` gives the nine gear pieces in a shulker box, with `loose` at the end straight into your inventory |

**Operators only, testing:**

| Command | What it does |
|---|---|
| `/cs spawn <mob> [count] [elite]` | Test mobs with the real AI, aggro rules and abilities. Use the names from the [mob list](mobs.md#every-mob); add `elite` for an Elite. Test mobs earn nothing, no Team Emeralds either, and neither does a siege mob removed with `/kill` |
| `/cs mobs [class]` | Lists every mob name by class, with its levels |
| `/cs book` | The debug book: a page per class, each mob with links to spawn one, five, or one Elite; tools on the last page |
| `/cs jockey [mount] [elite] [rider] [elite]` | Spawns a jockey where you stand, as test mobs (names tab-complete). With no names, a random pair this level could roll; with only a mount, a random rider on it. Bosses and flying riders are refused. Example: `/cs jockey spider elite zombie` |
| `/cs clear` | Removes chud and test mobs, jockeys and summons included |
| `/cs difficulty <1.01–50.03>`, `/cs level <1–50>`, `/cs nights <1–4>` | Set the Chud difficulty (typed as a decimal: 23.02 is shown as 23-02), the level (also bag tier and ring) or the night on this level (4: L-03 won, so the campaign wave is due) |
| `/cs cycles [debug]` | Tonight's cycles and mob mixes for your team size, and in a Chud Night which [cycle](chud-nights.md#cycles) it's on and what it's waiting for |
| `/cs moons` | The ten [moons](chud-nights.md#moons) and their levels |
| `/cs swarmmoon`, `/cs thundermoon`, `/cs goldmoon`, `/cs floodmoon`, `/cs bloodmoon` | Make the next Chud Night that moon, whatever the level. The last one you type counts. On mob level 1, which has no water mobs, a [flood moon](chud-nights.md#flood-moon) floods but sends the normal mobs |
| `/cs floodmoon status` | The flood moon's water. With no water up, it says how far out and how high the sea would go at the current level and how fast it rises |
| `/cs undying always`, `never`, `normal` | The blood moon's [Undying](chud-nights.md#blood-moon) roll until changed back: every chud that may stand back up does, none does, or the real 1 in 4 |
| `/wave boss <n> [players]` | Wave n's boss on its own as a test wave: the Commander's call, the spawn, its music and its health for that many players (1 to 4). See [Bosses](mobs.md#bosses) |
| `/cs boss`, `/cs boss <name> [distance]` | List the bosses, or spawn one with its own mod's health and damage (see [Testing bosses](#testing-bosses)) |
| `/cs flood <depth> [radius]`, `/cs unflood` | Flood the arena around the crystal for the Leviathan, and drain it again (see [Testing bosses](#testing-bosses)). `/cs flood` alone shows the status and help |
| `/cs testbase [name]` | Test bases for mob tests (see [Test bases](#test-bases)) |
| `/cs areareset [radius]` | Turns the area within the radius (**96 blocks by default**; 4 to 160) into flat grass straight away, up to 80 blocks above the ground; the default takes about 11 seconds. The crystal, bedrock, players, traders and mobs stay. Refused during a Chud Night, a campaign wave or a gate, and while a flood's water is in the world |
| `/cs placed`, `/cs placed check <pos>`, `/cs placed mark <from> <to>`, `/cs placed rule off`/`on` | The [natural-block rule](mobs.md#what-mobs-can-break): how many blocks are marked as built and whether the rule is on; whether one block counts as natural or built; mark a box as built (`/setblock` and `/fill` don't mark blocks); switch the rule off or on (off lasts until the next restart) |
| `/cs rebuild`, `/cs rebuild clear` | How many broken blocks the [Repair Trowel](defenses.md#dawn-rebuild) remembers; forget them |
| `/cs dress`, `/cs dress off` | How many Blueprint buildings wear their look; take every look off for good (the blocks stay) |
| `/cs bench mark <x y z> <1-3>` | Set a placed turret's mark (Mk I to III) |
| `/cs trowel damage <x y z> <health>` | Put that much mob damage on a built block, to test repairs |
| `/cs farm`, `/cs farm grow <seconds>`, `/cs farm raiders all`/`normal` | [Emerald Farms](defenses.md#emerald-farm): how many stand, where and how long each has grown tonight; let every farm grow that much more (1 to 600 seconds, in a Chud Night only); send every goon that can at the farms (3 at each), or the usual 1 in 5 again |
| `/cs defense`, `/cs defense blast`, `/cs defense set <damage> <radius> <rate>`, `/cs defense off` | The crystal's [self-defense](crystal.md#crystal-self-defense): show its status, fire one blast now, set its damage, radius and rate, or turn it off |
| `/cs upgrade list`, `/cs upgrade set <id> <level>`, `/cs upgrade reset` | The [team upgrades](crystal.md#team-upgrades): list them, set one's level, or reset them all |
| `/gate give <small/big> <tier>`, `/gate open <small/big> <tier>`, `/gate close`, `/gate status` | Test gates and Gate Pearls (players can't get new ones). A pearl opens on the block you click; `/gate open` sends its waves from the spawn ring |
| `/cs engineers` | One line per [engineer](mobs.md#engineers) alive: what it's doing, its target, sand used, shots, covers and forts |
| `/cs odds` | Elite and jockey chances at mob levels 1, 5 and 10, normal and blood moon |
| `/bag sim <kind> <tier> <bags>` | Simulates openings |
| `/vote check` | Prints the vote decision table (who passes with how many accepts and declines) |
| `/cs lootdump` | Writes the full loot table as a spreadsheet file on the server; the same data is the [loot sheet](loot-bags.md#whats-inside) |
| `/cs flicker <seconds>`, `/cs explosions` | Samples the Jammer flicker; logs what each blast hits (on or off). Both write to the server log |
| `/cs selftest all`, `list`, `abort`, `metrics`, `<names>` | Runs the automated game checks one at a time in a test area and logs PASS or FAIL for each; `metrics` repeats the last run's measurements |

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

Replace the name with any mob from the [Mobs](mobs.md#every-mob) tables and the count with up to 30. Every mob has fixed stats, bosses included, and bosses have no Elite form. The debug book (`/cs book`) gives clickable links for every mob at once.

## Test bases

`/cs testbase` (operators) builds an obstacle course around the crystal to see how mobs handle each kind of obstacle. **Each side of a base has a different obstacle.** It's a testing tool only: nothing in it changes loot, mobs, waves or balance.

- `/cs testbase` lists the bases. `/cs testbase <name>` places one straight away, then says what it placed and how many solid blocks it replaced.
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

## Testing bosses

`/cs boss` and `/cs flood <depth>` (operators) are for trying out bosses at the crystal. **They change nothing in the game.** To see a boss exactly as it comes in its campaign wave (its wave health, damage, music and the Commander's call), use **`/wave boss <n> [players]`** instead.

- `/cs boss` (or `/cs boss list`) lists the bosses. `/cs boss <name> [distance]` (names tab-complete) spawns one on the spawn ring on your side of the crystal, or `distance` blocks out (8 to 128). The spawn message gives its health and attack damage.
- **It has its own mod's health and damage**, not a wave's, and health bonuses other mods add are taken off. Bosses in campaign waves have their own numbers (see [Bosses](mobs.md#bosses)).
- **It hits the crystal exactly as hard as it would hit a player without armour,** area attacks, beams and projectiles too: attacks that grow with the target's max health count the crystal as a player with 20, and beams and spells can't hit it more often than they could hit you (a new hit within half a second does only what it exceeds the last one by).
- It's an ordinary siege boss: the crystal is its target, it has a health bar, it drops no loot and adds nothing to the pot, what it summons counts as its own, and `/cs clear` removes it.

| `/cs boss` name | Boss | In the game | Health, attack damage with `/cs boss` |
|---|---|---|---|
| `umvuthi` | Umvuthi, the Sunbird (Mowzie's Mobs) | Wave 1, where it stands still and beams the crystal; with `/cs boss` it comes in to about 12 blocks | 150, 2 |
| `frostmaw` | Frostmaw (Mowzie's Mobs) | Wave 2; kept awake | 250, 10 |
| `ender_guardian` | Ender Guardian (Cataclysm) | Wave 3 | 333, 16 |
| `scylla` | Scylla (Cataclysm) | Wave 4 | 390, 18 |
| `dead_king` | The Dead King (Iron's Spells) | Wave 5; ranged, flies in its second phase | 500, 10 |
| `harbinger` | The Harbinger (Cataclysm) | Wave 7 | 390, 9 |
| `leviathan` | The Leviathan (Cataclysm) | Wave 8; **needs water** | its own mod's |
| `ancient_remnant` | Ancient Remnant (Cataclysm) | Wave 9 | 450, 25 |
| `tyros` | Echo of Tyros, First Flamebearer (Iron's Spells) | Wave 10; ranged, its own health bar, summons that count as its own | 1,000, 10 |
| `monstrosity` | Netherite Monstrosity (Cataclysm) | Test only | 600, 25 |
| `ignis` | Ignis (Cataclysm) | Test only | 450, 14 |
| `maledictus` | Maledictus (Cataclysm) | Test only | 420, 13 |
| `tongbi` | Tongbi, the Sculptor (Mowzie's Mobs) | Test only; ranged, comes in to about 12 blocks | 140, 10 |

`/cs spawn` can spawn these bosses too, but only `/cs boss` gives a boss its own mod's health and damage, and only `/wave boss` its wave's.

**The Leviathan** can't be hurt out of water and circles its target at range, so `/cs boss leviathan` is refused unless its spot is water, and then spawns it under the surface. Flood the arena first:

- `/cs flood <depth> [radius]` fills a circle around the crystal with water up to `depth` (1 to 32) blocks above the crystal's floor, straight away, and says how far, how high and about how long it takes.
- The radius is the spawn ring's outer edge + 24 by default (60 blocks on levels 1–5, 4 more for each campaign wave won, 96 on levels 46–50), or 8 to 128 if you give one. A 60-block flood takes about 9 s.
- Only air, plants and flowing water become water, from the water level down to the first other block, so caves and roofed rooms stay dry. The crystal still works under water and takes no drowning damage.
- Refused during a Chud Night, a campaign wave (or one starting), a gate, an area reset, another flood or unflood, and while any flood's water is in the world.
- `/cs unflood` drains exactly the water the flood placed (also half-way through a flood). Plants the water washed away stay gone, and grass that was under water stays dirt (`/cs areareset` makes it grass again). Water that spilled past the edge drains only where players are near.
- While the arena is flooded, water sources don't spread into new ones. Animals in the area float about in the water.
