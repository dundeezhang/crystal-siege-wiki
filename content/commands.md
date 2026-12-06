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
| `/bag odds <kind> [tier]` | What a bag can give (kinds: goon, wave, elite, boss; Trader Egg and Keeper Egg chances listed separately). `/bag` on its own shows help |
| `/wave list`, `/wave status` | The ten campaign waves; progress of the running one |

**Operators only:**

| Command | What it does |
|---|---|
| `/start game [again]` (old name: `/startgame`) | Start (or restart) the game: crystal at 0,0 on the bedrock pyramid, clears trees in the zone, survival for everyone, Level 1 (first Chud Night in 5 minutes), emeralds 0. On Peaceful it warns you: Peaceful removes every siege mob |
| `/start game reset`, then `/start game reset confirm` | A new game on a fresh world: the first command lists what goes (every build, chest, inventory, ender chest and advancement, the crystal, Team Emeralds and all progress) and what stays (whitelist, operators, settings, mods, seed and gamerules); confirm within 60 s. Everyone is disconnected, the old world is archived on the server (never deleted), and the server is back in about 2 minutes with the game started at Level 1 on the same seed |
| `/cs spawn <mob> [count] [difficulty] [elite]` | Test mobs with the real AI, aggro rules and abilities. Use the names from the [mob list](mobs.md#every-mob); add `elite` for an Elite. Test mobs earn nothing. |
| `/cs mobs [class]` | Lists every mob name by class |
| `/cs book [difficulty]` | The debug book: a page per class, each mob with links to spawn one, five, or one Elite at that difficulty; tools on the last page |
| `/cs clear` | Removes chud and test mobs |
| `/cs lootdump` | Writes the full loot table (every drop of every bag at every tier, with its chance) as a spreadsheet file on the server; the same data is the [loot sheet](loot-bags.md#whats-inside) |
| `/cs status` | Day or night, blood moon, level and Chud Nights this level, difficulty (1-02), bag tier, ring, chuds alive, pot, emeralds, campaign, jammed |
| `/cs difficulty <1.00–10.15>`, `/cs stage <n>`, `/cs nights <n>` | Set the Chud difficulty (typed as a decimal: 1.02 is shown as 1-02), the level (also bag tier and ring) or the Chud Nights this level |
| `/cs bloodmoon` | Make the next Chud Night a blood moon |
| `/wave <n>`, `/wave stop` | Run or stop a test wave (no rewards) |
| `/crystal heal`, `sethp <n>`, `setmax <hp>`, `invulnerable <true/false>`, `give`, `here`, `remove` | Crystal tools (`setmax` sets the max HP) |
| `/skipday force` (or `/ready force`) | Skips the day at once, with no vote |
| `/cs campaign start` | Same as `/campaign start` |
| `/vote check` | Prints the vote decision table (who passes with how many accepts and declines) |
| `/cs odds` | Elite and jockey chances per tier, normal and blood moon |
| `/cs flicker <seconds>` | Samples the Jammer/Hexer flicker for that long; the result goes to the server log |
| `/cs explosions` | Turns on or off logging of what each blast hits |
| `/cs selftest all`, `list`, `abort`, `<names>` | Runs the automated game checks (one at a time, in a test area) and logs PASS/FAIL for each |
| `/emeralds set <n>` | Set the Team Emerald balance |
| `/bag give <kind> [tier] [count] [players]`, `/bag sim <kind> <tier> <bags>` | Bag items; simulate openings |
| `/fillball <material> [count]` | Fill Balls, 16 if no count (dirt, oak, cobblestone, stone_bricks, deepslate_bricks, concrete, obsidian) |
| `/blueprint <design> <material> [count]` | Blueprints (wall, floor, pillbox, tower, big_wall, outpost, bastion, gate_wall; oak, cobblestone, stone_bricks, deepslate_bricks, concrete, obsidian) |
| `/gate give <small/big> <tier>`, `/gate open <small/big> <tier>`, `/gate close`, `/gate status` | Gate Pearls and test gates |
| `/cs pause`, `/cs resume` | Pause the game: the clock, all countdowns and the day cycle stop, siege mobs freeze and can't be hurt, the crystal can't be hurt, projectiles in the air vanish, towers and turrets stop. The sidebar shows PAUSED; it survives a restart |
| `/base <wave>`, then `/base <wave> confirm` | Pastes the recommended full base for campaign wave 1–10 around the placed crystal, for testing. **It clears everything in its area first, player builds included** (31×31 for wave 1 up to 39×39 from wave 7; only the crystal's own zone is left alone). The first command only says how big the area is and how many blocks would be destroyed; confirm within 60 s. Never use it near real builds |
| `/base give <wave>`, `/base info <wave>` | A Test Base paper (right-click a block for the warning, again within 60 s to paste; not used up), or that wave's base described in chat. Test bases never come from bags |
| `/kit …`, `/survival`, `/creative`, `/spectate`, `/heal` | Testing kits and game modes |

**Spawning every mob type at a chosen difficulty**, elites included (run where you stand, near the crystal):

```
/cs spawn zombie 1 2.0            /cs spawn zombie 1 2.0 elite
/cs spawn skeleton 1 2.0          /cs spawn skeleton 1 2.0 elite
/cs spawn miner 1 2.0             /cs spawn wall_wrecker 1 2.0 elite
/cs spawn creeper 1 2.0           /cs spawn ghast 1 2.0 elite
/cs spawn builder 1 2.0           /cs spawn vindicator 1 2.0 elite
/cs spawn witch 1 2.0             /cs spawn door_knight 1 2.0 elite
/cs spawn enderman 1 2.0          /cs spawn phantom 1 2.0 elite
/cs spawn sniper 1 2.0            /cs spawn jammer 1 2.0 elite
/cs spawn dead_king 1 6.0
```

Replace the name with any mob from the [Mobs](mobs.md#every-mob) tables, the 2.0 with any difficulty from 1.00 to 10.15 (operators type a decimal: 3.05 is the 3-05 players see), and the count with up to 30. The debug book (`/cs book 3.05`) gives clickable links for every mob at once. Bosses have no Elite form.
