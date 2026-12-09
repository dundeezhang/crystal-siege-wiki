| | |
|---|---|
| Health | Starts at **500 max HP**. Max HP changes during the game: a failed Chud Night lowers it, and the **Crystal Keeper** sells more (below). The sidebar and health bar show current / max. |
| Under attack | From its first hit until 10 seconds pass without a hit. An orange chat message announces each new attack. |
| Regeneration | While **not** under attack: 0.1% of max HP every 3 seconds (0.5 HP at 500 max), so morning to nightfall restores **20% of max HP**. After a failure the crystal is back at 30%, so it reaches about **50%** by the next night if nobody skips the day. It runs on real time: skipping the day doesn't regenerate the skipped time. It also regenerates during Chud Nights and campaign waves whenever it isn't being hit, and pauses while nobody is online. |
| Health bar | Green when full or regenerating, yellow under attack, red under attack below 30%. Boss bars appear under it. |
| Sheep | The crystal's hitbox is a sheep inside it. It keeps its wool and can't be sheared, and it baas and flashes red whenever the crystal is hit. |
| Hits | Every hit shows damage hearts, a red burst and sparks on the crystal, and plays a crystal-crack sound. The sound is lower, with breaking glass, below 30% HP. The health bar updates on each hit. |
| What damages it | Hits from mobs (melee, arrows, mob magic), explosions, and ghast fireballs that hit it directly (large fireball 6, small 5, other 4, before the level multiplier). Players and their machines (Open Modular and IE turrets) can't damage it. Your own traps don't either (arrows, TNT and fire charges from dispensers). **A projectile hits it once and disappears**: arrows no longer stick in it and keep hurting it. Leftover arrows, fireballs and other mob projectiles are cleared at dawn, at the end of each campaign wave and when a gate closes (your own thrown tridents stay). Mobs hit it harder at later levels (×1.3 per level after the first: ×10.6 at level 10), and **bosses hit it 5× harder** on top. |
| Spawn point | Everyone respawns at the crystal; beds, anchors and `/spawnpoint` are blocked. |
| No-build zone | 5×5 wide, 3 high, from the crystal's level up. No blocks or fluids: placing one there (or in the red spawn ring) is refused and you keep the block. The level below is free. Trees and plants there are removed at the start. |
| Bedrock pyramid | The crystal sits on a 3×3 bedrock pad, with 5×5 under it, then 7×7, and so on to the bottom of the world (about 270 wide at the bottom on the live map). Explosions can never leave a pit the melee mobs can't reach. You can't dig below your base's centre. |
| Chud Night failure | The night ends at once and it becomes the **next morning**. Max HP drops by **20%** (never below 100), and the crystal reforms at **30% of the new max**: 500 max becomes 400 max with 120 HP. The night's pot is lost. |
| Campaign wave failure | It becomes the next morning. Max HP **doesn't** change; the crystal reforms at **30% of max**. The pot is lost, Chud difficulty goes back to the start of the level and the 15 Chud Nights before the next forced wave start again. |

**The crystal menu** (right-click the crystal, or `/campaign`) is a chest screen with two buttons. It's closed to everyone while a campaign wave runs. Both buttons **start a vote** (see [Votes](waves.md#votes)).

- **Skip day:** daytime only. If the vote passes, the clock jumps so the chuds start spawning **5 seconds** later. `/skipday` and `/ready` start the same vote.
- **Start campaign wave N:** only while the crystal is **not under attack** (full, or regenerating). It works in the middle of a Chud Night too: that night ends at once, its chuds vanish, with no rewards and no penalty. It doesn't come back; when the wave ends, won or lost, it's the next morning. The button also says when the wave is forced: after 15 Chud Nights in a level, then how many are left from 3, then **Forced tonight**. If the vote passes, a **10-second countdown** with titles follows.

## Crystal Keeper

The Crystal Keeper is a villager who sells the crystal **max HP** for Team Emeralds. Place one with a **Keeper Egg** (right-click a block). Keeper Eggs come from loot bags (an egg in a bag is a Keeper Egg or a Trader Egg, half and half), and every campaign-wave win gives one to the player with the most kills.

Its shop shows End Crystal icons; hover over one to see what it gives and costs. Prices and amounts use the current bag tier, and both offers restock at dawn, after a failed Chud Night and after a won campaign wave.

**Every keeper has its own deals** (since 0.12.2). The first time you use a keeper it rolls one deal for Reinforce and a separate one for Amplify, and keeps them. A deal multiplies the max HP you get per emerald, from **×0.5** (very greedy) to **×2** (very generous): most keepers are close to the usual rate (×1, "fair"), and the most generous keeper gives four times the HP per emerald of the greediest. A keeper can have a generous Reinforce deal and a greedy Amplify deal. The shop shows how good each deal is (very greedy, greedy, fair, generous or very generous) and its HP per emerald. Keepers placed before 0.12.2 roll their deals the next time they're used.

| Offer | What it gives (a fair deal) | Price | Stock |
|---|---|---|---|
| **Reinforce** | +45 max HP at Tier 1, growing ×1.19 per tier (+215 at Tier 10), times the keeper's deal (23 to 90 at Tier 1) | 30 Team Emeralds | 3 |
| **Amplify** | +5% of the current max HP | Priced at a fair Reinforce's HP per emerald (1.5 at Tier 1, 7.2 at Tier 10) times the keeper's deal, so a ×2 deal halves the price and a ×0.5 deal doubles it; at least 10 for a fair deal (5 to 20 depending on the deal) | 2 |

Buying max HP also heals the crystal by the same amount. With two or more keepers, compare the offer you're buying: one keeper can have the better Reinforce deal and another the better Amplify deal. **Recommended max HP** for each campaign wave, if the team puts about a third of its emeralds into the crystal (half gets you to about 15,000 by wave 10): 500, 700, 975, 1,360, 1,900, 2,650, 3,700, 5,150, 7,200 and **10,000** for wave 10.

A Keeper Egg comes with a **bed** of a random colour. Like Traders, a Keeper claims the nearest free bed within 8 blocks and stays within 4 blocks of it (it sometimes tries to slip away, but never strays far), sleeps during Chud Nights and campaign waves (a mob hitting it wakes it for 10 s), and is freed if its bed breaks; without a bed it keeps the old rule (one that strays more than 16 blocks from where it was placed walks back). The bed behaviour hasn't been tested with a real client yet (see [Known limits](known-limits.md)). It has a random name, can't be hurt by players and **can be killed by mobs**: Vexes hunt it through walls.
