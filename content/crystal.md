| | |
|---|---|
| Health | Starts at **500 max HP**. Max HP changes during the game: a failed Chud Night lowers it (a failed blood moon doesn't), and the **Crystal Keeper** sells more (below). The sidebar and health bar show current / max. |
| Under attack | From its first hit until 10 seconds pass without a hit. An orange chat message announces each new attack. |
| Regeneration | While **not** under attack: 0.1% of max HP every 3 seconds (0.5 HP at 500 max), so morning to nightfall restores **20% of max HP**. After a failure the crystal is back at 30%, so it reaches about **50%** by the next night if nobody skips the day. It runs on real time: skipping the day doesn't regenerate the skipped time. It also regenerates during Chud Nights and campaign waves whenever it isn't being hit, and pauses while nobody is online. |
| Health bar | Green when full or regenerating, yellow under attack, red under attack below 30%. Boss bars appear under it. |
| Sheep | The crystal's hitbox is a sheep inside it. It keeps its wool and can't be sheared, and it baas and flashes red whenever the crystal is hit. |
| Hits | Every hit shows damage hearts, a red burst and sparks on the crystal, and plays a crystal-crack sound. The sound is lower, with breaking glass, below 30% HP. The health bar updates on each hit. |
| What damages it | Hits from mobs (melee, arrows, mob magic), explosions, and ghast fireballs that hit it directly (large fireball 6, small 5, other 4, before the level multiplier). Players and their machines (Open Modular and IE turrets) can't damage it. Your own traps don't either (arrows, TNT and fire charges from dispensers). **A projectile hits it once and disappears**: arrows no longer stick in it and keep hurting it. Leftover arrows, fireballs and other mob projectiles are cleared at dawn, at the end of each campaign wave and when a gate closes (your own thrown tridents stay). Mobs hit it harder at later levels (×1.3 per level after the first: ×10.6 at level 10), and **bosses hit it 5× harder** on top. |
| Spawn point | Everyone respawns at the crystal; beds, anchors and `/spawnpoint` are blocked. |
| No-build zone | 5×5 wide, 3 high, from the crystal's level up. No blocks or fluids: placing one there (or in the red spawn ring) is refused and you keep the block. The level below is free. Trees and plants there are removed at the start. |
| Bedrock pyramid | The crystal sits on a 3×3 bedrock pad, with 5×5 under it, then 7×7, and so on to the bottom of the world (about 270 wide at the bottom on the live map). Explosions can never leave a pit the melee mobs can't reach. You can't dig below your base's centre. |
| Chud Night failure | The night ends at once and it becomes the **next morning**. Max HP drops by **20%** (never below 100), and the crystal reforms at **30% of the new max**: 500 max becomes 400 max with 120 HP. The night's pot is lost. **A failed blood moon keeps the max HP** (since 0.12.5): the crystal reforms at 30% of the same max (1,000 max: 300 HP), and the title and chat say "max HP kept". |
| Campaign wave failure | It becomes the next morning. Max HP **doesn't** change; the crystal reforms at **30% of max**. The pot is lost, Chud difficulty goes back to the start of the level and the 15 Chud Nights before the next forced wave start again. |

**The crystal menu** (right-click the crystal, or `/campaign`) is a chest screen with two buttons. It's closed to everyone while a campaign wave runs. Both buttons **start a vote** (see [Votes](waves.md#votes)).

- **Skip day:** daytime only. If the vote passes, the clock jumps so the chuds start spawning **5 seconds** later. `/skipday` and `/ready` start the same vote.
- **Start campaign wave N:** only while the crystal is **not under attack** (full, or regenerating). It works in the middle of a Chud Night too: that night ends at once, its chuds vanish, with no rewards and no penalty. It doesn't come back; when the wave ends, won or lost, it's the next morning. The button also says when the wave is forced: after 15 Chud Nights in a level, then how many are left from 3, then **Forced tonight**. If the vote passes, a **10-second countdown** with titles follows, with a bell chime each second (higher in the last 3 seconds; since 0.12.5, it was a drum thump).

## Crystal Keeper

The Crystal Keeper is a villager who sells the crystal **max HP** for Team Emeralds, and the crystal's [self-defense](#crystal-self-defense). Place one with a **Keeper Egg** (right-click a block). Keeper Eggs come from loot bags (an egg in a bag is a Keeper Egg or a Trader Egg, half and half). Since 0.12.4 the player with the most kills in a campaign wave no longer gets one.

**Every keeper has a tier** (since 0.12.4): the tier of the bag its egg came from, in the egg's name ("Tier 7 Keeper Egg") and in the keeper's ("T7 keeper: Varga"). An egg from a campaign wave's bags has that wave's tier, and an older egg without a tier takes the current bag tier when you place it. **A keeper sells crystal HP at its own tier, and keeps it**: a T7 keeper gives Tier 7 amounts even at level 1, and a T1 keeper still gives Tier 1 amounts at level 7, about a third of the HP per emerald of a T7 one. So place new keepers as you go up. Keepers placed before 0.12.4 take the current level's tier the first time they load after the update, and keep it.

Its shop shows End Crystal icons; hover over one to see what it gives and costs. Both HP offers restock at dawn, after a failed Chud Night and after a won campaign wave.

**Every keeper has its own deals** (since 0.12.2). The first time you use a keeper it rolls one deal for Reinforce and a separate one for Amplify, and keeps them. A deal multiplies the max HP you get per emerald, from **×0.5** (very greedy) to **×2** (very generous): most keepers are close to the usual rate (×1, "fair"), and the most generous keeper gives four times the HP per emerald of the greediest. A keeper can have a generous Reinforce deal and a greedy Amplify deal. The shop shows how good each deal is (very greedy, greedy, fair, generous or very generous) and its HP per emerald at the keeper's tier ("A fair keeper: 4.3 HP per emerald at Tier 7"). Keepers placed before 0.12.2 roll their deals the next time they're used.

| Offer | What it gives (a fair deal) | Price | Stock |
|---|---|---|---|
| **Reinforce** | +45 max HP from a Tier 1 keeper, growing ×1.19 per keeper tier (+128 at Tier 7, +215 at Tier 10), times the keeper's deal (23 to 90 at Tier 1) | 30 Team Emeralds | 3 |
| **Amplify** | +5% of the current max HP | Priced at a fair Reinforce's HP per emerald at the keeper's tier (1.5 at Tier 1, 7.2 at Tier 10) times the keeper's deal, so a ×2 deal halves the price and a ×0.5 deal doubles it; at least 10 for a fair deal (5 to 20 depending on the deal) | 2 |

Buying max HP also heals the crystal by the same amount. With two or more keepers, compare the offer you're buying: a higher-tier keeper gives more, and one keeper can have the better Reinforce deal and another the better Amplify deal. **Recommended max HP** for each campaign wave, if the team puts about a third of its emeralds into the crystal (half gets you to about 15,000 by wave 10): 500, 700, 975, 1,360, 1,900, 2,650, 3,700, 5,150, 7,200 and **10,000** for wave 10.

A Keeper Egg comes with a **bed** of a random colour. Like Traders, a Keeper claims the nearest free bed within 8 blocks and stays within 4 blocks of it (it sometimes tries to slip away, but never strays far), sleeps during Chud Nights and campaign waves (a mob hitting it wakes it for 10 s), and is freed if its bed breaks. **Without a bed** (since 0.12.5) it wanders like a normal villager: nothing walks it back, it opens wooden doors and it can walk into danger, so give it a bed to keep it close. The bed behaviour hasn't been tested with a real client yet (see [Known limits](known-limits.md)). It has a random name and **can be killed**: by mobs (Vexes hunt it through walls) and, since 0.12.4, by players, traps (cactus, spikes) and explosions, yours included. Falling, suffocating, crowding, drowning and freezing can't hurt it. Turrets never aim at it, but a turret shot can hit it if it stands in the way, and an IE turret with **Neutrals** turned on shoots it.

## Crystal self-defense

Since 0.12.4 a Crystal Keeper sells the crystal a **self-defense blast**: a new row in the keeper menu. It's bought **once for the whole team**, for **60 Team Emeralds**, from any keeper.

- **While the crystal is under attack** (hit in the last 10 seconds) it lets off a blast every period: damage to every hostile mob within the radius of the crystal, and knockback away from it once the radius is upgraded.
- It **never hurts players, traders, keepers, pets or tamed animals**, and it breaks no blocks.
- **To start with:** 4 damage, radius 1 block, every 20 seconds, no knockback. That's weak on its own: it's there to be upgraded.
- **Armour reduces it** (it's explosion damage, so Blast Protection counts).
- The keeper menu shows the level, the maximum and the next step of each upgrade, and the crystal's tooltip in the crystal menu shows the same.
- **A new game resets it.**

After buying it, the keeper menu offers three upgrades (lv = the level you have now, starting at 0):

| Upgrade | Each level | Levels | Price of the next level |
|---|---|---|---|
| **Damage** | +4 damage (4 up to 36) | 8 | 30 + 20 × lv (30, 50, 70 …) |
| **Radius and knockback** | +1 block of radius (1 up to 6) and +0.4 knockback | 5 | 40 + 30 × lv (40, 70, 100 …) |
| **Rate** | a blast every 20, 16, 13, 10, 8, 6, then 5 seconds | 6 | 40 + 30 × lv |

Everything maxed costs **2,050 Team Emeralds** in all, the same emeralds that buy crystal HP. A campaign brings in roughly 4,200.

**How strong it is:** it's a last line against mobs that are already at the crystal, not a replacement for walls, turrets and players. With four mobs at the crystal, the just-bought blast deals about 1 damage per second in all; damage 4, radius 2, rate 3 (620 emeralds in all; 20 damage, radius 3, every 10 s) about 8; maxed about 29, more when a crowd is packed around the crystal. In a test, six mobs (zombies, a husk, a vindicator and a spider) walked at a crystal with no other defense for 40 seconds:

| Build | Emeralds in all | Mobs killed |
|---|---|---|
| Just bought (4 damage, radius 1, every 20 s) | 60 | 0 of 6 |
| Damage 4, radius 2, rate 3 (20 damage, radius 3, every 10 s) | 620 | 6 of 6 |
| Maxed (36 damage, radius 6, every 5 s) | 2,050 | 6 of 6, in 14 s |
