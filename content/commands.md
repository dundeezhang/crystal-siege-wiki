**Everyone:**

| Command | What it does |
|---|---|
| Right-click the crystal, or `/campaign` | The crystal menu: vote to Skip day or Start campaign wave |
| `/skipday` (or `/ready`) | Same as the Skip day button: starts a vote (daytime only; if it passes, chuds arrive 5 s later) |
| `/campaign start` | Same as the Start campaign wave button: starts a vote that needs everyone |
| `/vote yes`, `/vote no` | Accept or decline the running vote (same as clicking **[Accept]** / **[Decline]** in chat) |
| `/crystal` | Crystal position, HP, under attack or regenerating |
| `/crystal menu` | Opens the crystal menu |
| `/crystal tp` | Teleports you to the crystal |
| `/emeralds` | Team Emerald balance |
| `/bag odds <kind> [tier]` | What a bag can give (kinds: goon, wave, elite, boss; Trader Egg and Keeper Egg chances listed separately; `/bag odds boss 10` shows the Tier 10 Boss Bag's single book). `/bag` on its own shows help |
| `/wave list`, `/wave status` | The ten campaign waves; progress of the running one |

**Operators only:**

| Command | What it does |
|---|---|
| `/start game [again]` (old name: `/startgame`) | Start (or restart) the game: crystal at 0,0 on the bedrock pyramid, clears trees in the zone, survival for everyone, Level 1 (first Chud Night in 5 minutes), emeralds 0. On Peaceful it warns you: Peaceful removes every siege mob |
| `/start game reset`, then `/start game reset confirm` | A new game on a fresh world: the first command lists what goes (every build, chest, inventory, ender chest and advancement, the crystal, Team Emeralds and all progress) and what stays (whitelist, operators, settings, mods, seed and gamerules); confirm within 60 s. Everyone is disconnected, the old world is archived on the server (never deleted), and the server is back in about 2 minutes with the game started at Level 1 on the same seed |
| `/cs spawn <mob> [count] [elite]` | Test mobs with the real AI, aggro rules and abilities. Use the names from the [mob list](mobs.md#every-mob); add `elite` for an Elite. Test mobs earn nothing. There's no difficulty argument: every mob has fixed stats, bosses included (see [Bosses](mobs.md#bosses)) |
| `/cs mobs [class]` | Lists every mob name by class, with its levels |
| `/cs book` | The debug book: a page per class, each mob with links to spawn one, five, or one Elite (`/cs spawn <mob> 1`, `5` or `1 elite`); tools on the last page |
| `/cs clear` | Removes chud and test mobs, and the summons they left (siamese halves, phantom creeper copies, maggots) |
| `/cs areareset [radius] confirm` | Resets the area within the radius (48 blocks by default, 4 to 128). Refused during a Chud Night, a campaign wave or a gate |
| `/cs lootdump` | Writes the full loot table (every drop of every bag at every tier, with its chance) as a spreadsheet file on the server; the same data is the [loot sheet](loot-bags.md#whats-inside) |
| `/cs status` | Day or night, blood moon, level and Chud Nights this level, difficulty (1-02), bag tier, ring, chuds alive, pot, emeralds, campaign, jammed |
| `/cs difficulty <1.00–10.15>`, `/cs stage <n>`, `/cs nights <n>` | Set the Chud difficulty (typed as a decimal: 1.02 is shown as 1-02), the level (also bag tier and ring) or the Chud Nights this level |
| `/cs bloodmoon` | Make the next Chud Night a blood moon |
| `/wave <n>`, `/wave stop` | Start campaign wave n with **no vote**: the 10-second countdown, then a normal campaign wave at that number (night, rewards; the level only moves up when n is this level's wave). Refused while the crystal is under attack or a wave is starting or running. `/wave stop` stops it, and also ends a running Chud Night: its mobs and projectiles go, no bags, no Team Emeralds, no penalty, and it becomes morning (the night still counts) |
| `/crystal heal`, `sethp <n>`, `setmax <hp>`, `invulnerable <true/false>`, `give`, `here`, `remove` | Crystal tools (`setmax` sets the max HP) |
| `/skipday force` (or `/ready force`) | Skips the day at once, with no vote |
| `/cs campaign start` | Same as `/campaign start` |
| `/vote check` | Prints the vote decision table (who passes with how many accepts and declines) |
| `/cs odds` | Elite and jockey chances per tier, normal and blood moon |
| `/cs flicker <seconds>` | Samples the Jammer flicker for that long; the result goes to the server log |
| `/cs defense`, `/cs defense blast`, `/cs defense set <damage> <radius> <rate>`, `/cs defense off` | The crystal's [self-defense](crystal.md#crystal-self-defense): show its status, fire one blast now, set its damage, radius and rate, or turn it off |
| `/cs explosions` | Turns on or off logging of what each blast hits |
| `/cs selftest all`, `list`, `abort`, `<names>` | Runs the automated game checks (one at a time, in a test area) and logs PASS/FAIL for each |
| `/emeralds set <n>` | Set the Team Emerald balance |
| `/bag give <kind> [tier] [count] [players]`, `/bag sim <kind> <tier> <bags>` | Bag items; simulate openings |
| `/fillball <material> [count]` | Fill Balls, 16 if no count (dirt, oak, cobblestone, bricks, deepslate, concrete, obsidian; bags only give dirt; the old name deepslate_bricks gives deepslate) |
| `/blueprint <design> [<material> [count]]` | Blueprints (wall, floor, pillbox, tower, big_wall; oak, cobblestone, bricks, deepslate, concrete, obsidian). With no material, one of that design in each of the 6 materials |
| `/cs give weapon <name>`, `/cs give ammo <kind>` | A bag's weapon kit (`chemical_thrower`, `revolver` …) or one ammo roll's stack (`ethanol_barrel` …), exactly as a bag gives them; a wrong name lists the right ones |
| `/gate give <small/big> <tier>`, `/gate open <small/big> <tier>`, `/gate close`, `/gate status` | Gate Pearls and test gates. A pearl opens on the block you click; `/gate open` still sends its waves from the spawn ring |
| `/cs pause`, `/cs resume` | Pause the game: the clock, all countdowns and the day cycle stop, siege mobs freeze and can't be hurt, the crystal can't be hurt, projectiles in the air vanish, turrets stop. The sidebar shows PAUSED; it survives a restart |
| `/kit …`, `/survival`, `/creative`, `/spectate`, `/heal` | Testing kits and game modes |

**Spawning every mob type**, elites included (run where you stand, near the crystal):

```
/cs spawn zombie 1                /cs spawn zombie 1 elite
/cs spawn skeleton 1              /cs spawn skeleton 1 elite
/cs spawn miner 1                 /cs spawn wall_wrecker 1 elite
/cs spawn creeper 1               /cs spawn ghast 1 elite
/cs spawn builder 1               /cs spawn vindicator 1 elite
/cs spawn witch 1                 /cs spawn door_knight 1 elite
/cs spawn enderman 1              /cs spawn phantom 1 elite
/cs spawn sniper 1                /cs spawn jammer 1 elite
/cs spawn dead_king 1
```

Replace the name with any mob from the [Mobs](mobs.md#every-mob) tables and the count with up to 30. There's no difficulty to pick: every mob has fixed stats, bosses included. The debug book (`/cs book`) gives clickable links for every mob at once. Bosses have no Elite form.
