| | |
|---|---|
| Health | Starts at **750 max HP**. You can buy more on the crystal's [health page](#crystal-health), and nothing takes any away. The sidebar and health bar show current / max. |
| Look | A cut stone in a wooden cradle, with a sheep inside. The lower its HP, the more of the stone is broken off; when it falls it shatters and grows back. Chalk marks on the cradle count the campaign waves you have won. Without the [server resource pack](download.md) it's an End Crystal in a block of glass. |
| Under attack | From its first hit until 10 seconds pass without a hit. An orange chat message announces each new attack. A mob hitting one of your [Emerald Farms](defenses.md#emerald-farm) counts as a hit on the crystal too. |
| Regeneration | While **not** under attack: 0.1% of max HP every 3 seconds (0.75 HP at 750 max), about **23%** over a day. From level 3 on days are shorter and it regenerates 2.35 times as fast by day, so a day still restores about as much. After a lost fight the crystal is back at 50%, so it reaches about **73%** by the next night if nobody skips the day. It also regenerates during Chud Nights and campaign waves whenever it isn't being hit. It runs on real time: skipping the day doesn't regenerate the skipped time. It stops while nobody is online, while the day is held and while the night waits for missing players. The team upgrade [Mending](#crystal-upgrades) makes it up to **4× as fast**. |
| Health bar | Green when full or regenerating, yellow under attack, red under attack below 30%. Boss bars appear under it. |
| Sheep | Mobs hit the crystal through the sheep inside it. It keeps its wool and can't be sheared, and it baas and flashes red whenever the crystal is hit. |
| Clicking near it | Only the crystal's middle (the sheep, 0.8 wide and 2 high) counts as the crystal when something is behind it. Clicks right beside or behind it reach that block or mob: right-click places blocks, opens chests and uses items there, left-click breaks the block or hits the mob. No block outline shows while your crosshair is over the crystal, but the click works. One click keeps mining that block while you look at it; look away to stop. |
| Hits | Every hit shows damage hearts, a red burst and sparks on the crystal, and plays a crystal-crack sound. The sound is lower, with breaking glass, below 30% HP. |
| What damages it | Hits from mobs (melee, arrows, mob magic), explosions, and ghast fireballs that hit it directly (large fireball 6, small 5, other 4). Players, their turrets and their traps can't damage it. **A projectile hits it once and disappears.** Leftover arrows, fireballs and other mob projectiles are cleared at dawn and at the end of each campaign wave (your own thrown tridents stay). **A hit on the crystal is exactly that mob's hit on a player with no armour**: a zombie's 3 is 3, at every level. Like any mob hit, about **1 in 20 is a critical hit** for ×1.5. **Bosses are the exception:** each wave's boss hits the crystal its own number of times harder or softer (×0.8 to ×5; see [Bosses](mobs.md#bosses)). A mob's hit on an [Emerald Farm](defenses.md#emerald-farm) hurts the crystal half as much as the same hit on the crystal would. The team upgrade [Plating](#crystal-upgrades) takes up to 20% off every hit, bosses and explosions included. |
| Spawn point | Everyone respawns at the crystal; beds, anchors and `/spawnpoint` are blocked. |
| No-build zone | 5×5 wide, 3 high, from the crystal's level up. No blocks or fluids: placing one there (or in the red spawn ring) is refused and you keep the block. Sand, gravel, anvils, water, lava and pushed blocks can't get in either: they drop as items or stop. The level below is free. |
| Bedrock pyramid | The crystal stands on a 3×3 bedrock pad, with 5×5 under it, then 7×7, and so on to the bottom of the world. Explosions can never leave a pit the melee mobs can't reach. You can't dig below your base's centre. |
| Chud Night failure | The night ends at once and it becomes the **next morning**. The crystal keeps its max HP and reforms at **50%** of it (60% or 75% with [Anchored core](#crystal-upgrades)): a crystal with 750 max HP comes back with 375 HP. The night's pot is lost. [Moons](chud-nights.md#moons) are no different. |
| Campaign wave failure | It becomes the next morning. The crystal keeps its max HP and reforms at **50%** of it (60% or 75% with Anchored core). The pot is lost and Chud difficulty goes back to L-01 of the level, so the wave comes by itself again only after you win its level's L-03. |

**The crystal menu** (right-click the crystal, or `/campaign`) shows the day, the crystal with its HP, the next campaign wave and your Team Emeralds. Only a click or a shift-click presses a button. It's closed to everyone while a campaign wave runs. Skip day and Start campaign wave **start a vote** (see [Votes](waves.md#votes)); while an operator has [paused](commands.md) the game you can't start either.

- **The crystal's picture:** opens the [health page](#crystal-health), where the team buys max HP and a full heal.
- **Team upgrades:** upgrades for the whole team, paid in Team Emeralds. See [Team upgrades](#team-upgrades).
- **Skip day:** daytime only. If the vote passes, the clock jumps so the chuds start spawning **5 seconds** later. `/skipday` and `/ready` start the same vote. When the campaign wave is due that night, everyone must accept. While the night waits for missing players the button is **Start the night anyway**: one press is enough.
- **Hold the day:** by day, stops the clock for up to 15 minutes, no vote. Press it again to let the day go on. The sidebar shows the time left.
- **Start campaign wave N:** only while the crystal is **not under attack**, and not during a Chud Night ("Not during a Chud Night: win or lose it first.") or a [moon](chud-nights.md#moons). If the vote passes, a **10-second countdown** follows. The button also says when the wave comes by itself: "Comes by itself after 3 more Chud Night wins" (and 2, 1), and "Comes tonight, whether you start it or not." once it's due (see [Chud Nights](chud-nights.md#difficulty)). **Win the wave and you go to the level after it, even if you started it early:** Wave 1 won at level 3 takes you to level 6. Then each participant also gets half of the Wave Bags of the nights you skipped, on top of the wave's own; the button says how many.

## Team upgrades

Right-click the crystal (or `/crystal menu`) and click **Team upgrades**. Each upgrade is bought **once for the whole team** with **Team Emeralds**, and everyone gets it, players who join later too.

- **They last the whole game.** Deaths, lost nights and lost waves don't take them away. A new game starts from nothing again, the self-defense included.
- **When you can buy:** by day and during a Chud Night, but **not while a campaign wave is starting or running** (the vote and the countdown count), so shop before you start the vote. The page shows a CLOSED sign then.
- **The page** has a row for each branch. Every upgrade shows its price and a notch for each level; a brass edge means the team can buy it now. Point at it to see what it does now, what the next level does and the price; click to buy. Everyone reads a purchase of 1,000 Team Emeralds or more in chat.
- **One click, one level.** Over 2,000 Team Emeralds the first click only asks ("Click again to pay"); a second click within 5 seconds buys.
- **You only pay the price you see:** if a teammate buys the same upgrade just before you click, you pay nothing and the page shows the next level and its price.
- **From the Turret Bench too:** its "Team upgrades: Turrets" button opens this page with the Turrets row marked, and Back takes you back to the [bench](defenses.md#turret-bench).
- **Everything together costs 219,000 Team Emeralds.** That's most of what a team earns before wave 10 if it wins every night and wave (about 265,000 for a team of 4 in our simulations, more with [Emerald Farms](defenses.md#emerald-farm)), and traders, turrets and the crystal's max HP want some too, so choose.

### Crystal upgrades

| Crystal upgrade | What each level does | Levels | Price of each level (all of them) |
|---|---|---|---|
| **Plating** | The crystal takes **4% less damage** from every hit, up to **20% less**. Bosses and explosions count too | 5 | 1,600, 2,800, 4,400, 6,400, 8,800 (24,000) |
| **Mending** | The crystal regenerates **0.1% of max HP more** every 3 seconds while it isn't under attack: 0.2%, 0.3%, then 0.4% instead of 0.1%, **up to 4× as fast** | 3 | 1,200, 2,400, 3,600 (7,200) |
| **Anchored core** | After any lost fight the crystal reforms at **60%**, then **75%** of its max HP instead of 50% | 2 | 2,400, 4,800 (7,200) |
| **Self-defense** | A blast that hurts mobs near the crystal (see [below](#crystal-self-defense)) | bought once, then 3 upgrades | 1,600, then see below (41,400) |

- **Plating** at level 5 makes the crystal last as if it had a quarter more HP.
- **Mending** at level 3 takes a calm crystal from empty to full in about 12½ minutes instead of 50. From level 3 on all of it is 2.35 times as fast by day. After a lost night (back at 50%) it's at about 97% by nightfall with level 1 and full from level 2 on, if nobody skips the day and nothing hits it.
- **Anchored core:** a crystal with 1,000 max HP comes back with 600 or 750 HP instead of 500, after a Chud Night, a moon or a campaign wave.
- **Plating or the blast?** In our simulations of campaign waves, about 24,000 emeralds in Plating and about as many in the self-defense blast saved the crystal about as much damage, the blast slightly ahead. Mending and Anchored core weren't simulated: they help between fights and after a lost night.

### Turret upgrades

The Turrets row has three upgrades. All of them work on turrets that are already standing (within a second) and on the ones you build later. The whole row costs 44,600 Team Emeralds.

| Turret upgrade | What each level does | Levels | Price of each level (all of them) |
|---|---|---|---|
| **Calibration** | Crossbow, Gun and Fire Turrets do **3% more damage** to siege mobs, up to **15% more** | 5 | 1,600, 2,800, 4,400, 6,400, 8,800 (24,000) |
| **Long range** | Every turret reaches further: Crossbow turrets 15 blocks to **17**, then **19**, Gun turrets 16 to **18**, then **20**, Fire Turrets 8 to **9**, then **10** | 2 | 1,600, 3,200 (4,800) |
| **Efficient loaders** | **6% of the shots** of Crossbow, Gun and Fire Turrets use no ammo, up to **30%** | 5 | 1,400, 2,000, 2,800, 4,000, 5,600 (15,800) |

- **Calibration** comes on top of a turret's [mark](defenses.md#upgrading-turrets): a Mk III turret (×1.82) with Calibration 5 does ×2.10. Your own weapons have [Sharpened](#player-upgrades).
- **Long range:** a Gun turret hits about as hard at 20 blocks as up close. **A Fire Turret's spray drops towards the ground, so at 10 blocks it does about two thirds of its damage.** A turret you set to a shorter range on its base's own screen keeps your setting. Turrets still only shoot at mobs that have left the red spawn ring. The barrel may point the wrong way at the longer range, but the shots still hit (see [Known limits](known-limits.md)).
- **Efficient loaders:** a saved shot leaves its ammo in the turret; it never adds any, so an empty turret stays empty. It adds no damage while your turrets have ammo.
- **Who needs Efficient loaders?** Teams whose [bench](defenses.md#turret-bench) says their ammo doesn't feed all their turrets for a night. It makes the same ammo last up to 1.4 times as long.
- **What to buy first?** In our simulations of campaign waves, Calibration saved the crystal more damage than Plating or the self-defense blast for the same emeralds, most of all late, when turrets do most of the damage. A team of 4 that would lose wave 10 about 7 times in 10 lost none of 20 runs with Calibration 5, and at wave 5 it went from 6 lost runs in 20 to 1. A team with few turrets gets less out of it.
- **Long range made little difference in those simulations**, because something is nearly always close to the turrets. Range is for cover: a turret reaches mobs at the next wall, or ranged mobs that keep their distance. Efficient loaders wasn't simulated: turrets in the simulations never run out of ammo.

### Player upgrades

Everyone online gets a new level the moment it's bought, and everyone else when they join.

| Player upgrade | What each level does | Levels | Price of each level (all of them) |
|---|---|---|---|
| **Sharpened** | You do **4% more damage** to siege mobs, up to **20% more** | 5 | 1,200, 2,200, 3,600, 5,400, 7,600 (20,000) |
| **Vitality** | **One more heart** for every player, up to **5 more** (15 hearts instead of 10) | 5 | 1,000, 1,800, 3,000, 4,400, 6,000 (16,200) |
| **Second wind** | Once nothing has hurt you for 5 seconds you slowly heal: a heart about every 20, 10, then **7 seconds** | 3 | 2,400, 4,800, 7,200 (14,400) |
| **Fleet** | Every player moves **5% faster**, up to **10% faster** | 2 | 2,000, 4,000 (6,000) |

- **Sharpened counts for** melee (sweeps too), bows, crossbows, tridents, the revolver and the railgun. **It doesn't count for** turrets ([Calibration](#turret-upgrades) is theirs), potions, Thorns or the Chemical Thrower's fire. It only works on siege mobs, never on other players or animals.
- **Vitality:** a new heart comes filled. You keep the hearts when you die, and you respawn with all of them full.
- **Second wind** comes on top of healing from food. Any damage starts the 5 seconds again: mobs, falls, fire, hunger, and hits that only took absorption hearts. A hit your shield stops completely doesn't. At level 3 it gives about 9 hearts a minute, so it's for between fights, not during one.
- **Fleet** widens your view a little, like a Speed potion does.
- **What to buy first?** In our simulations of campaign waves, Sharpened is strong early and weak late. A team of 4 that would lose wave 5 about 6 times in 20 lost 1 run in 20 with all five levels, about as good as Calibration. At wave 10 it only went from 14 lost runs in 20 to 11, because turrets do most of the damage by then, and there Calibration is much better. If you play alone it hardly shows.
- **Vitality, Second wind and Fleet weren't simulated.** Each works for every player at the same price, so a bigger team gets more out of them.

### Wall upgrades

All of them work at once on walls that are already standing, damaged blocks included, and on everything you build later. The whole row costs 38,000 Team Emeralds.

**Masonry or Rebar?** Masonry is for mobs that hit your walls, Rebar for mobs that dig through them. Neither one stops explosions or Wall Wreckers.

| Wall upgrade | What each level does | Levels | Price of each level (all of them) |
|---|---|---|---|
| **Masonry** | Every built block has **8% more [health](defenses.md#block-health)**, up to **40% more** (cobblestone 90 → 126) | 5 | 1,200, 2,200, 3,600, 5,400, 7,600 (20,000) |
| **Quick set** | A damaged block that no mob hits is whole again after **12**, then **10 seconds** instead of 15 | 2 | 2,000, 4,000 (6,000) |
| **Steady hands** | Each use of a [Repair Trowel](defenses.md#repair-trowel) gives back **3%**, then **3.5%** of the block's health instead of 2.5% | 2 | 1,600, 3,200 (4,800) |
| **Rebar** | Diggers, inquisitors and tunnelers need **5% longer** to dig through a block you built, up to **20% longer** (cobblestone 4.5 → 5.4 seconds) | 4 | 1,000, 1,400, 2,000, 2,800 (7,200) |

- **Masonry only helps against mobs that [hit your walls](mobs.md#mobs-hitting-walls).** Bombers, Wall Wreckers, miners and tunnelers get through as fast as before. It counts for every built block with health, your turrets, machines and [Emerald Farms](defenses.md#emerald-farm) too. Each material's health at every level is on [Block health](defenses.md#block-health).
- **Buying Masonry never breaks or weakens a block.** A damaged block keeps the damage it has taken and gets all of the extra health at once: cobblestone at 30/90 becomes 37/97.
- **Quick set** counts from the last mob hit; a trowel repair isn't a hit.
- **Steady hands works on trowels you already have.** The percentage in a trowel's tooltip changes within a second, and on one in a chest when you open it.
- **Rebar counts for every block players built**, Blueprints, Fill Balls and [Emerald Farms](defenses.md#emerald-farm) included. Natural ground and blocks that mobs placed dig as fast as before. The time for each material at every level is on [Siege hardness](defenses.md#siege-hardness).
- **Rebar makes no block dig-proof.** Elite Miners still dig through obsidian, in 45 seconds instead of 37.5 with all four levels. It slows Elite Builders that dig through your walls too.
- **Diggers know about Rebar:** they plan their route with the longer time, so now and then one walks round a wall it would have dug through.
- **What to buy first?** In our simulations of campaign waves with cobblestone walls, Masonry is worth little early and a lot late, when big crowds pile up at the walls. A team of 4 that would lose wave 10 about 14 times in 20 lost 3 runs in 20 with all five levels; at wave 5 it only went from 6 lost runs in 20 to 5. [Calibration](#turret-upgrades) is still better at both (24,000 Team Emeralds against 20,000). If you play alone it helps less: 10 lost runs in 20 at wave 10 became 8.
- **Quick set did little in those simulations** (14 lost runs in 20 at wave 10 became 13): they have no quiet moments between attacks, which is when blocks heal. **Steady hands** wasn't part of them; what it does for one repairer is on [Repair Trowel](defenses.md#repair-trowel).
- **We can't say yet how much Rebar saves.** In our test fights of campaign wave 6, luck made a bigger difference than Rebar did. It buys time to shoot the digger, so it helps most where someone or a turret covers the wall. Diggers come from level 3 on.

### Crystal self-defense

The **self-defense blast** is an upgrade in the Crystal row of the [Team upgrades](#team-upgrades) page: **1,600 Team Emeralds**, once for the whole team.

- **While the crystal is under attack** (hit in the last 10 seconds) it lets off a blast every period, a ring of light over the ground: damage to every hostile mob within the radius of the crystal, and knockback away from it once the radius is upgraded.
- It **never hurts players, traders, pets or tamed animals**, and it breaks no blocks.
- **To start with:** 4 damage, radius 1 block, every 20 seconds, no knockback. That's weak on its own: it's there to be upgraded.
- **Armour reduces it** (it's explosion damage, so Blast Protection counts).

After buying it, the page offers three upgrades for it (lv = the level you have now, starting at 0):

| Upgrade | Each level | Levels | Price of the next level |
|---|---|---|---|
| **Damage** | +4 damage (4 up to 36) | 8 | 600 + 400 × lv (600, 1,000, 1,400 …) |
| **Radius and knockback** | +1 block of radius (1 up to 6) and +0.4 knockback | 5 | 800 + 600 × lv (800, 1,400, 2,000 …) |
| **Rate** | a blast every 20, 16, 13, 10, 8, 6, then 5 seconds | 6 | 800 + 600 × lv |

Everything maxed costs **41,400 Team Emeralds** in all. What a team earns before each wave is on [Wave readiness](readiness.md).

**How strong it is:** it's a last line against mobs that are already at the crystal, not a replacement for walls, turrets and players. With four mobs at the crystal, the just-bought blast deals about 1 damage per second in all; damage 4, radius 2, rate 3 (12,800 emeralds in all; 20 damage, radius 3, every 10 s) about 8; maxed about 29, more when a crowd is packed around the crystal. In a test, six mobs (zombies, a husk, a vindicator and a spider) walked at a crystal with no other defense for 40 seconds:

| Build | Emeralds in all | Mobs killed |
|---|---|---|
| Just bought (4 damage, radius 1, every 20 s) | 1,600 | 0 of 6 |
| Damage 4, radius 2, rate 3 (20 damage, radius 3, every 10 s) | 12,800 | 6 of 6 |
| Maxed (36 damage, radius 6, every 5 s) | 41,400 | 6 of 6, in 14 s |

## Crystal health

Right-click the crystal and click its picture. The page sells two things for Team Emeralds:

| Offer | What it gives | Price | When |
|---|---|---|---|
| **Reinforce** | more max HP, and as much current HP: +8 at bag Tiers 1 and 2, +9 at Tiers 3 to 5, +10 at Tiers 6 to 8, +11 at Tiers 9 and 10 | 1,200 | by day and during a Chud Night |
| **Full heal** | the crystal back to 100% of its max HP | the missing share of the bar: from half HP 180 at Tier 1, 580 at Tier 5, 1,080 at Tier 10; at least 40 | not during a Chud Night |

Neither works while a campaign wave is starting or running. Reinforce never sells out.

**Recommended max HP** for each campaign wave: 750, 805, 864, 927, 994, 1,067, 1,145, 1,228, 1,318 and **1,414** for wave 10. A team that puts about a third of its Team Emeralds into Reinforce gets there. Max HP doesn't replace walls: in our simulations a crystal without walls loses most nights whatever you buy.

**Crystal Keepers are gone.** The crystal sells what they sold. The ones you had are [Traders](loot-bags.md#traders) now, with the same name, tier, bed and place, and Keeper Eggs are Trader Eggs of the same tier.
