| | |
|---|---|
| Health | Starts at **750 max HP** (500 before 0.14.0). Max HP changes during the game: a failed Chud Night lowers it (a failed [moon](chud-nights.md#moons) doesn't), and the **Crystal Keeper** sells more ([below](#crystal-keeper)). The sidebar and health bar show current / max. |
| Under attack | From its first hit until 10 seconds pass without a hit. An orange chat message announces each new attack. A mob hitting one of your [Emerald Farms](defenses.md#emerald-farm) counts as a hit on the crystal too (since 0.21.0). |
| Regeneration | While **not** under attack: 0.1% of max HP every 3 seconds (0.75 HP at 750 max), so morning to nightfall restores **20% of max HP**. After a failure the crystal is back at 30%, so it reaches about **50%** by the next night if nobody skips the day. It runs on real time: skipping the day doesn't regenerate the skipped time. It also regenerates during Chud Nights and campaign waves whenever it isn't being hit, and pauses while nobody is online. Since 0.20.0 the team upgrade [Mending](#team-upgrades) makes it up to **4× as fast**. |
| Health bar | Green when full or regenerating, yellow under attack, red under attack below 30%. Boss bars appear under it. |
| Sheep | Mobs hit the crystal through a sheep inside it. It keeps its wool and can't be sheared, and it baas and flashes red whenever the crystal is hit. |
| Clicking near it | Since 0.16.6 only the crystal's middle (the sheep and the spinning crystal, 0.8 wide and 2 high) counts as the crystal when something is behind it. Clicks right beside or behind it reach that block or mob: right-click places blocks, opens chests and uses items there, left-click breaks the block (normal mining speed in survival) or hits the mob. No block outline shows while your crosshair is over the crystal, but the click works. In survival one click keeps mining that block while you look at it; look away to stop. Before 0.16.6 the whole 2×2×2 box around the crystal caught every click. |
| Hits | Every hit shows damage hearts, a red burst and sparks on the crystal, and plays a crystal-crack sound. The sound is lower, with breaking glass, below 30% HP. The health bar updates on each hit. |
| What damages it | Hits from mobs (melee, arrows, mob magic), explosions, and ghast fireballs that hit it directly (large fireball 6, small 5, other 4; on Hard, before 0.16.11, ×1.5). Players and their machines (Open Modular and IE turrets) can't damage it. Your own traps don't either (arrows, TNT and fire charges from dispensers). **A projectile hits it once and disappears**: arrows no longer stick in it and keep hurting it. Leftover arrows, fireballs and other mob projectiles are cleared at dawn, at the end of each campaign wave and when a gate closes (your own thrown tridents stay). **A hit on the crystal is exactly that mob's hit on a player with no armour** (since 0.14.0): the mob's own damage with Minecraft's difficulty scaling, which is **×1 on the server's Normal** (since 0.16.11: a zombie's 3 is 3; on Hard, before 0.16.11, it was ×1.5, so 4.5), and nothing else, except one thing: like any hit on a player, about **1 mob hit in 20 is a critical hit** for ×1.5 more (Apotheosis gives every mob a 5% crit chance), so a zombie's crit on the crystal is 4.5 (6.75 on Hard). It's the same at every level. **Bosses are the exception since 0.17.0:** each wave's boss hits the crystal its own number of times harder or softer (×0.8 to ×5; see [Bosses](mobs.md#bosses)); from 0.14.0 to 0.16.13 bosses hit it no harder than they hit you. Before 0.14.0 mobs hit it ×1.3 harder per level after the first (×10.6 at level 10) and bosses 5× harder on top; since 0.16.11 a level 1 hit is as big as it was then, and late hits are far smaller. **Since 0.20.0 the team upgrade [Plating](#team-upgrades) takes up to 20% off every hit**, bosses and explosions included. **Since 0.21.0 a mob's hit on an [Emerald Farm](defenses.md#emerald-farm) hurts the crystal too**, half as much as the same hit on the crystal would. |
| Spawn point | Everyone respawns at the crystal; beds, anchors and `/spawnpoint` are blocked. |
| No-build zone | 5×5 wide, 3 high, from the crystal's level up. No blocks or fluids: placing one there (or in the red spawn ring) is refused and you keep the block. The level below is free. Trees and plants there are removed at the start. |
| Bedrock pyramid | The crystal sits on a 3×3 bedrock pad, with 5×5 under it, then 7×7, and so on to the bottom of the world (about 270 wide at the bottom on the live map). Explosions can never leave a pit the melee mobs can't reach. You can't dig below your base's centre. |
| Chud Night failure | The night ends at once and it becomes the **next morning**. Max HP drops by **20%** (since 0.20.0 only 15% or 10% with the team upgrade [Anchored core](#team-upgrades); never below 150; 100 before 0.14.0), and the crystal reforms at **30% of the new max**: 750 max becomes 600 max with 180 HP. The night's pot is lost. **A failed blood moon keeps the max HP** (since 0.12.5): the crystal reforms at 30% of the same max (1,000 max: 300 HP), and the title and chat say "max HP kept". **So does a failed flood moon** (since 0.16.0), and since 0.19.1 every moon: swarm, thunder and gold too. |
| Campaign wave failure | It becomes the next morning. Max HP **doesn't** change; the crystal reforms at **30% of max**. The pot is lost and Chud difficulty goes back to L-01 of the level, so the wave is forced again only after you win its level's L-03. |

**The crystal menu** (right-click the crystal, or `/campaign`) is a chest screen with three buttons. Only a click or a shift-click presses one (since 0.21.3; before, number keys, Q and the middle mouse button did too). It's closed to everyone while a campaign wave runs. Skip day and Start campaign wave **start a vote** (see [Votes](waves.md#votes)); Team upgrades opens a page at once. While an operator has [paused](commands.md) the game you can't start either vote (since 0.20.6), and since 0.21.6 both buttons say "The game is paused."

- **Team upgrades** (since 0.20.0; the beacon at the top): upgrades for the whole team, paid in Team Emeralds. See [Team upgrades](#team-upgrades).
- **Skip day:** daytime only. If the vote passes, the clock jumps so the chuds start spawning **5 seconds** later. `/skipday` and `/ready` start the same vote.
- **Start campaign wave N:** only while the crystal is **not under attack** (full, or regenerating), and **not during a [moon](chud-nights.md#moons)** (since 0.16.0; the button says "Not during a swarm moon: survive it first." or the same for the moon it is, and so does the vote). It works in the middle of an ordinary Chud Night: that night ends at once, its chuds vanish, with no rewards and no penalty. It doesn't come back; when the wave ends, won or lost, it's the next morning. The button also says when the wave is forced: "Forced after enough Chud Night wins", from 3 wins left "Forced after 3 more Chud Night wins" (and 2, 1), and "Forced tonight." once it's due (see [Chud Nights](chud-nights.md#difficulty)). **Win the wave and you go to the level after it, even if you started it early** (since 0.18.0): Wave 1 won at level 3 takes you to level 6. If the vote passes, a **10-second countdown** with titles follows, with a bell chime each second (higher in the last 3 seconds; since 0.12.5, it was a drum thump).

## Team upgrades

Since 0.20.0 the crystal's menu has a **Team upgrades** page: right-click the crystal (or `/crystal menu`) and click the beacon at the top. Each upgrade is bought **once for the whole team** with **Team Emeralds**, and everyone gets it, players who join later too.

- **They last the whole game.** Deaths, lost nights and lost waves don't take them away. A new game (`/start game`) starts from nothing again, the self-defense included.
- **When you can buy:** by day and during a Chud Night, but **not while a campaign wave is starting or running** (the vote and the countdown count), so shop before you start the vote.
- **The page** has one row per branch, with your Team Emerald balance at the top right. Point at an upgrade to see its level ("Plating 2/5"), what it does now, what the next level does and the price; click to buy. It glints when the team can afford it. Every purchase is announced in chat ("… spent 2,800 Team Emeralds on Plating 2/5: the crystal takes 8% less from every hit").
- **One click, one level** (since 0.21.3): a click or a shift-click buys one level and a double-click two, the second at the next level's price. Number keys, Q, F, the middle mouse button and dragging an item buy nothing. Before, each of those bought a level and a double-click bought three.
- **You only pay the price you see** (since 0.21.3): if a teammate buys the same upgrade just before you click, you pay nothing and read "Someone just bought that. This is the next level.", and the page shows the new price. Before, you bought the next, dearer level without seeing it.
- **From the Turret Bench too** (since 0.20.2): its "Team upgrades: Turrets" button opens this page with the Turrets row marked, and Back takes you back to the bench (see [Turret Bench](defenses.md#turret-bench)).
- **All four rows are for sale:** [Crystal](#crystal-upgrades) since 0.20.0, [Turrets](#turret-upgrades) since 0.20.2, [Players](#player-upgrades) since 0.20.4 and [Walls](#wall-upgrades) since 0.20.5. Everything together costs **228,600 Team Emeralds**. That's nearly all a team earns before wave 10 if it wins every night and wave (about 236,000 to 270,000 in our simulations, and up to about 36,000 more with [Emerald Farms](defenses.md#emerald-farm) that stand every night), and traders, keepers and turrets want some too, so choose.
- **Every price here is 40 times what it was before 0.22.0,** because [every kill pays](loot-bags.md#what-kills-pay) now. Your balance was multiplied by 40 too, and the levels you had bought stayed.

### Crystal upgrades

| Crystal upgrade | What each level does | Levels | Price of each level (all of them) |
|---|---|---|---|
| **Plating** | The crystal takes **4% less damage** from every hit, up to **20% less**. Bosses and explosions count too | 5 | 1,600, 2,800, 4,400, 6,400, 8,800 (24,000) |
| **Mending** | The crystal regenerates **0.1% of max HP more** every 3 seconds while it isn't under attack: 0.2%, 0.3%, then 0.4% instead of 0.1%, **up to 4× as fast** | 3 | 1,200, 2,400, 3,600 (7,200) |
| **Anchored core** | A failed Chud Night costs **15%**, then **10%** of max HP instead of 20% | 2 | 2,400, 4,800 (7,200) |
| **Self-defense** | A blast that hurts mobs near the crystal (see [below](#crystal-self-defense)) | bought once, then 3 upgrades | 1,600, then see below (41,400) |

- **Plating** at level 5 makes the crystal last as if it had a quarter more HP.
- **Mending** at level 3 takes a calm crystal from empty to full in about 12½ minutes instead of 50. After a failed night (back at 30%) it's at about 70% by nightfall with level 1, 90% with level 2 and full with level 3, if nobody skips the day and nothing hits it.
- **Anchored core:** a crystal with 1,000 max HP drops to 850 or 900 instead of 800. It still reforms at 30% of the new max and never goes below 150. A failed moon or campaign wave costs no max HP anyway.
- **Plating or the blast?** In our simulations of campaign waves, about 24,000 emeralds in Plating and about as many in the self-defense blast saved the crystal about as much damage, the blast slightly ahead. Mending and Anchored core weren't simulated: they help between fights and after a lost night.

### Turret upgrades

Since 0.20.2 the Turrets row is open, and since 0.21.2 it has four upgrades: Long barrels and Efficient loaders are new. All of them work on turrets that are already standing (within a second) and on the ones you build later. The whole row costs 54,200 Team Emeralds.

| Turret upgrade | What each level does | Levels | Price of each level (all of them) |
|---|---|---|---|
| **Calibration** | Crossbow, Gun and Fire Turrets do **3% more damage** to siege mobs, up to **15% more** | 5 | 1,600, 2,800, 4,400, 6,400, 8,800 (24,000) |
| **Long sight** | The Crossbow turret's range goes from 15 blocks to **17**, then **19** | 2 | 2,400, 4,800 (7,200) |
| **Long barrels** (since 0.21.2) | The Gun turret's range goes from 16 blocks to **18**, then **20**, and the Fire Turret's from 8 to **9**, then **10** | 2 | 2,400, 4,800 (7,200) |
| **Efficient loaders** (since 0.21.2) | **6% of the shots** of Crossbow, Gun and Fire Turrets use no ammo, up to **30%** | 5 | 1,400, 2,000, 2,800, 4,000, 5,600 (15,800) |

- **Calibration** comes on top of a turret's [mark](defenses.md#upgrading-turrets): a Mk III turret (×1.82) with Calibration 5 does ×2.10. The Cannon doesn't get it (you aim it by hand), and neither do your own weapons (those have [Sharpened](#player-upgrades)). An old Potato cannon that's still standing does.
- **Long sight** is only for Crossbow turrets; Gun and Fire Turrets have Long barrels. A turret you set to a shorter range on its base's own screen keeps your setting; you can now set it further.
- **Long barrels** is only for Gun and Fire Turrets. A Gun turret hits about as hard at 20 blocks as up close. **A Fire Turret's spray drops towards the ground, so at 10 blocks it does about two thirds of its damage.** Turrets still only shoot at mobs that have left the red spawn ring.
- **The barrel may point the wrong way** when a Gun turret shoots further than 16 blocks or a Fire Turret further than 8: on your screen it doesn't turn towards the mob, but the shots still hit. That's only the look (see [Known limits](known-limits.md)).
- **Efficient loaders** makes ammo last up to about **1.4 times as long**. A saved shot leaves its arrow, Casull cartridge or ethanol in the turret; it never adds any, so an empty turret stays empty. It adds no damage while your turrets have ammo. The Cannon doesn't get it, and neither does an old Potato cannon.
- **Who needs Efficient loaders?** Mostly teams with Gun turrets from Tier 9 on, when bags give little Casull. By the loot plan, the Casull a team of 4 gets from bags for a night lasts one Gun turret about 65 seconds at Tier 9 and 45 at Tier 10; with all five levels it's about 93 and 64.
- **What to buy first?** In our simulations of campaign waves, Calibration saved the crystal more damage than Plating or the self-defense blast for the same emeralds, most of all late, when turrets do most of the damage. A team of 4 that would lose wave 10 about 7 times in 10 lost none of 20 runs with Calibration 5, and at wave 5 it went from 6 lost runs in 20 to 1. A team with few turrets gets less out of it.
- **Long sight and Long barrels made little or no difference in those simulations**, because something is nearly always close to the turrets, and the simulations can only guess at what range does. Range is for cover: a turret reaches mobs at the next wall, or ranged mobs that keep their distance. **Efficient loaders wasn't simulated:** turrets in the simulations never run out of ammo.

### Player upgrades

Since 0.20.4 the Players row is open. Everyone online gets a new level the moment it's bought, and everyone else when they join.

| Player upgrade | What each level does | Levels | Price of each level (all of them) |
|---|---|---|---|
| **Sharpened** | You do **4% more damage** to siege mobs, up to **20% more** | 5 | 1,200, 2,200, 3,600, 5,400, 7,600 (20,000) |
| **Vitality** | **One more heart** for every player, up to **5 more** (15 hearts instead of 10) | 5 | 1,000, 1,800, 3,000, 4,400, 6,000 (16,200) |
| **Second wind** | Once nothing has hurt you for 5 seconds you slowly heal: a heart about every 20, 10, then **7 seconds** | 3 | 2,400, 4,800, 7,200 (14,400) |
| **Fleet** | Every player moves **5% faster**, up to **10% faster** | 2 | 2,000, 4,000 (6,000) |

- **Sharpened counts for** melee (sweeps too), bows, crossbows, tridents, the revolver and the railgun. **It doesn't count for** turrets ([Calibration](#turret-upgrades) is theirs), the Cannon, potions, Thorns or the Chemical Thrower's fire. It only works on siege mobs, never on other players or animals.
- **Vitality:** a new heart comes filled. You keep the hearts when you die, and you respawn with all of them full. A new game takes them away again, which never kills anyone.
- **Second wind** comes on top of healing from food. Any damage starts the 5 seconds again: mobs, falls, fire, hunger, and hits that only took absorption hearts. A hit your shield stops completely doesn't. At level 3 it gives about 9 hearts a minute, so it's for between fights, not during one.
- **Fleet** widens your view a little, like a Speed potion does.
- **What to buy first?** In our simulations of campaign waves, Sharpened is strong early and weak late. A team of 4 that would lose wave 5 about 6 times in 20 lost 1 run in 20 with all five levels, about as good as Calibration. At wave 10 it only went from 14 lost runs in 20 to 11, because turrets do most of the damage by then, and there Calibration is much better. If you play alone it hardly shows.
- **Vitality, Second wind and Fleet weren't simulated.** Each works for every player at the same price, so a bigger team gets more out of them.

### Wall upgrades

Since 0.20.5 the Walls row is open, and since 0.21.4 it has a fourth upgrade, Rebar. All of them work at once on walls that are already standing, damaged blocks included, and on everything you build later. The whole row costs 38,000 Team Emeralds.

**Masonry or Rebar?** Masonry is for mobs that hit your walls, Rebar for mobs that dig through them. Neither one stops explosions or Wall Wreckers.

| Wall upgrade | What each level does | Levels | Price of each level (all of them) |
|---|---|---|---|
| **Masonry** | Every built block has **8% more [health](defenses.md#block-health)**, up to **40% more** (cobblestone 90 → 126) | 5 | 1,200, 2,200, 3,600, 5,400, 7,600 (20,000) |
| **Quick set** | A damaged block that no mob hits is whole again after **12**, then **10 seconds** instead of 15 | 2 | 2,000, 4,000 (6,000) |
| **Steady hands** | Each use of a [Repair Trowel](defenses.md#repair-trowel) gives back **3%**, then **3.5%** of the block's health instead of 2.5% | 2 | 1,600, 3,200 (4,800) |
| **Rebar** (since 0.21.4) | Diggers, inquisitors and tunnelers need **5% longer** to dig through a block you built, up to **20% longer** (cobblestone 4.5 → 5.4 seconds) | 4 | 1,000, 1,400, 2,000, 2,800 (7,200) |

- **Masonry only helps against mobs that [hit your walls](mobs.md#mobs-hitting-walls).** Bombers and Wall Wreckers get through as fast as before, and so do miners and tunnelers: Rebar is for those. It counts for every built block with health, your turrets, machines and (since 0.21.0) [Emerald Farms](defenses.md#emerald-farm) too. Each material's health at every level is on [Block health](defenses.md#block-health).
- **Buying Masonry never breaks or weakens a block.** A damaged block keeps the damage it has taken and gets all of the extra health at once: cobblestone at 30/90 becomes 37/97. A new game takes the extra health away again, and no block breaks from that either.
- **Quick set** counts from the last mob hit; a trowel repair isn't a hit.
- **Steady hands works on trowels you already have.** The percentage in a trowel's tooltip changes within a second, and on one in a chest when you open it.
- **Rebar counts for every block players built**, Blueprints, Fill Balls and [Emerald Farms](defenses.md#emerald-farm) included. Natural ground and blocks that mobs placed dig as fast as before. The time for each material at every level is on [Siege hardness](defenses.md#siege-hardness).
- **Rebar makes no block dig-proof.** Elite Miners still dig through obsidian, in 45 seconds instead of 37.5 with all four levels. It slows Elite Builders that dig through your walls too.
- **Diggers know about Rebar:** they plan their route with the longer time, so now and then one walks round a wall it would have dug through.
- **What to buy first?** In our simulations of campaign waves with cobblestone walls, Masonry is worth little early and a lot late, when big crowds pile up at the walls. A team of 4 that would lose wave 10 about 14 times in 20 lost 3 runs in 20 with all five levels; at wave 5 it only went from 6 lost runs in 20 to 5. [Calibration](#turret-upgrades) is still better at both (24,000 Team Emeralds against 20,000), and once you have all of Calibration and Long sight, Masonry adds little on top. If you play alone it helps less: 10 lost runs in 20 at wave 10 became 8.
- **Quick set did little in those simulations** (14 lost runs in 20 at wave 10 became 13): they have no quiet moments between attacks, which is when blocks heal. **Steady hands** wasn't part of them; what it does for one repairer is on [Repair Trowel](defenses.md#repair-trowel).
- **We can't say yet how much Rebar saves.** In our test fights of campaign wave 6, luck made a bigger difference than Rebar did. It buys time to shoot the digger, so it helps most where someone or a turret covers the wall. Diggers come from level 13 on, and every campaign wave except 7 and 8 has Diggers, inquisitors or tunnelers.

### Crystal self-defense

The **self-defense blast** is an upgrade in the Crystal row of the [Team upgrades](#team-upgrades) page: **1,600 Team Emeralds**, once for the whole team. Until 0.20.0 Crystal Keepers sold it.

- **While the crystal is under attack** (hit in the last 10 seconds) it lets off a blast every period: damage to every hostile mob within the radius of the crystal, and knockback away from it once the radius is upgraded.
- It **never hurts players, traders, keepers, pets or tamed animals**, and it breaks no blocks.
- **To start with:** 4 damage, radius 1 block, every 20 seconds, no knockback. That's weak on its own: it's there to be upgraded.
- **Armour reduces it** (it's explosion damage, so Blast Protection counts).
- The page shows the level, the maximum and the next step of each upgrade, and the crystal's tooltip in the crystal menu shows its levels too.
- **A new game resets it.**

After buying it, the page offers three upgrades for it (lv = the level you have now, starting at 0):

| Upgrade | Each level | Levels | Price of the next level |
|---|---|---|---|
| **Damage** | +4 damage (4 up to 36) | 8 | 600 + 400 × lv (600, 1,000, 1,400 …) |
| **Radius and knockback** | +1 block of radius (1 up to 6) and +0.4 knockback | 5 | 800 + 600 × lv (800, 1,400, 2,000 …) |
| **Rate** | a blast every 20, 16, 13, 10, 8, 6, then 5 seconds | 6 | 800 + 600 × lv |

Everything maxed costs **41,400 Team Emeralds** in all, the same emeralds that buy crystal HP and the other upgrades. What a team earns before each wave is on [Wave readiness](readiness.md).

**Bought it before 0.20.0?** The team keeps its levels and got the difference between the old and the new price back as Team Emeralds, once, when 0.20.0 came.

**How strong it is:** it's a last line against mobs that are already at the crystal, not a replacement for walls, turrets and players. With four mobs at the crystal, the just-bought blast deals about 1 damage per second in all; damage 4, radius 2, rate 3 (12,800 emeralds in all; 20 damage, radius 3, every 10 s) about 8; maxed about 29, more when a crowd is packed around the crystal. In a test, six mobs (zombies, a husk, a vindicator and a spider) walked at a crystal with no other defense for 40 seconds:

| Build | Emeralds in all | Mobs killed |
|---|---|---|
| Just bought (4 damage, radius 1, every 20 s) | 1,600 | 0 of 6 |
| Damage 4, radius 2, rate 3 (20 damage, radius 3, every 10 s) | 12,800 | 6 of 6 |
| Maxed (36 damage, radius 6, every 5 s) | 41,400 | 6 of 6, in 14 s |

## Crystal Keeper

The Crystal Keeper is a villager who sells the crystal **max HP** for Team Emeralds, and a [full heal](#full-heal) (since 0.16.4). It sold the crystal's self-defense too until 0.20.0; that's one of the [team upgrades](#team-upgrades) in the crystal's menu now, and an item in the keeper's shop says so. Place one with a **Keeper Egg** (right-click a block; since 0.20.6 the egg does nothing on open water or on a villager, and you keep it; since 0.21.6 a dispenser keeps it too). Keeper Eggs come from loot bags (an egg in a bag is a Keeper Egg or a Trader Egg, half and half). Since 0.12.4 the player with the most kills in a campaign wave no longer gets one.

**Every keeper has a tier** (since 0.12.4): the tier of the bag its egg came from, in the egg's name ("Tier 7 Keeper Egg") and in the keeper's ("T7 keeper: Varga"). An egg from a campaign wave's bags has that wave's tier, and an older egg without a tier takes the current bag tier when you place it. **A keeper sells crystal HP at its own tier, and keeps it**: a T7 keeper gives Tier 7 amounts even at Tier 1, and a T1 keeper still gives Tier 1 amounts at Tier 7. **A higher tier gives a little more HP per emerald** (again, since 0.15.2): a fair keeper gives 6.8 HP per 1,000 emeralds at T1, about 0.25 more for each tier up, so 7 at T2, 7.8 at T5, 8.3 at T7 and 9 at T10 (a third more than T1). A higher-tier keeper is never worse than a lower one, before its deal. From 0.14.0 to 0.15.1 it was the other way round: a lower tier gave more (T1 about 3.5 times as much as T10), and before 0.14.0 a higher tier gave much more (T10 almost 5 times as much as T1). Keepers placed before 0.12.4 take the current level's tier the first time they load after the update, and keep it.

Its shop shows End Crystal icons for the max HP offers (and a glistering melon for the full heal); hover over one to see what it gives and costs. Both max HP offers restock at dawn, after a failed Chud Night and after every campaign wave, won or lost (since 0.20.6; before, only after a won one). A keeper that nobody was near at that moment restocks when someone comes back to it (since 0.21.6; see [Traders](loot-bags.md#team-emeralds-and-traders)). A click or a shift-click buys an offer once and a double-click twice; since 0.20.6 number keys, Q and the middle mouse button buy nothing.

**Every keeper has its own deals** (since 0.12.2). The first time you use a keeper it rolls one deal for Reinforce and a separate one for Amplify, and keeps them. A deal multiplies the max HP you get per emerald, from **×0.5** (very greedy) to **×2** (very generous): most keepers are close to the usual rate (×1, "fair"), and the most generous keeper gives four times the HP per emerald of the greediest. A keeper can have a generous Reinforce deal and a greedy Amplify deal. The shop shows how good each deal is (very greedy, greedy, fair, generous or very generous) and its HP per 1,000 emeralds at the keeper's tier ("A fair keeper: 8.3 HP per 1,000 emeralds at Tier 7"; per single emerald before 0.22.0; and since 0.15.2 "Higher-tier keepers give a little more."). Keepers placed before 0.12.2 roll their deals the next time they're used.

| Offer | What it gives (a fair deal) | Price | Stock |
|---|---|---|---|
| **Reinforce** | +8 max HP from a Tier 1 keeper, more from higher tiers (+9 at Tier 3 to 5, +10 at Tier 6 to 8, +11 at Tier 9 and 10), times the keeper's deal (4 to 16 at Tier 1, 5 to 22 at Tier 10). From 0.14.0 to 0.15.1: +29 at Tier 1 down to +8 at Tier 10; before 0.14.0: +45 at Tier 1 up to +215 at Tier 10 | 1,200 Team Emeralds | 3 |
| **Amplify** | +5% of the current max HP | Priced at a fair Reinforce's HP per emerald at the keeper's tier (6.8 per 1,000 at Tier 1, 9 at Tier 10) times the keeper's deal, so a ×2 deal halves the price and a ×0.5 deal doubles it: a fair Tier 1 keeper asks 5,630 at 750 max HP, a fair Tier 10 keeper 7,889 at 1,414. At least 400 for a fair deal (200 to 800 depending on the deal), which only matters for a very small crystal | 2 |

Buying max HP also heals the crystal by the same amount. With two or more keepers, compare the offer you're buying: a higher-tier keeper gives a little more (since 0.15.2), but a keeper's deal counts for more than its tier, and one keeper can have the better Reinforce deal and another the better Amplify deal. **Recommended max HP** for each campaign wave, if the team puts about a third of its emeralds into the crystal: 750, 805, 864, 927, 994, 1,067, 1,145, 1,228, 1,318 and **1,414** for wave 10 (since 0.14.0; it was 500 up to 10,000 when late hits were much bigger). Each wave costs about the same share of it as before. With hits the same size all game, an HP you buy early is worth as much at wave 10 as one bought late.

**Crystals from before 0.14.0 were converted once**, the first time the new build started, so they take as many hits as before: HP and max HP × 1.5 ÷ 1.3 for each level after the first. On level 1 that's ×1.5 (400 max becomes 600); on level 8 a 5,000 max becomes 1,195.

A Keeper Egg comes with a **bed** of a random colour. Like Traders, a Keeper claims the nearest free bed within 8 blocks and stays within 4 blocks of it (it sometimes tries to slip away, but never strays far), sleeps during Chud Nights and campaign waves (a mob hitting it wakes it for 10 s), and is freed if its bed breaks. **Without a bed** (since 0.12.5) it wanders like a normal villager: nothing walks it back, it opens wooden doors and it can walk into danger, so give it a bed to keep it close. The bed behaviour hasn't been tested with a real client yet (see [Known limits](known-limits.md)). It has a random name and **can be killed**: by mobs (Vexes hunt it through walls) and, since 0.12.4, by players, traps (cactus, spikes) and explosions, yours included. Falling, suffocating, crowding, drowning and freezing can't hurt it. Turrets never aim at it, but a turret shot can hit it if it stands in the way, and an IE turret with **Neutrals** turned on shoots it.

### Full heal

Since 0.16.4 the **top row of every keeper's shop** is **Full heal** (a glistering melon): it brings the crystal back to its full max HP at once. It doesn't raise max HP.

- **Price:** the missing HP at that keeper's Reinforce rate (its tier and its Reinforce deal), **plus 25%**, rounded up; at least 200 Team Emeralds. The tooltip shows the price. No stock limit.
- **Greyed out**, with the reason in red: when the crystal is already full, **during a Chud Night** ("No full heal during a Chud Night. Come back at dawn."), and while a campaign wave is starting (the vote or the countdown) or running.
- **It's expensive.** Team Emeralds a fair keeper asks, with the crystal at the recommended max HP for that tier's wave:

| Keeper tier (recommended max HP) | From half HP | From three quarters |
|---|---|---|
| 1 (750) | 69,445 | 34,723 |
| 5 (994) | 80,162 | 40,081 |
| 10 (1,414) | 98,195 | 49,098 |

A generous keeper (×2) asks half that and a very greedy one (×0.5) twice as much. For scale, winning a Chud Night pays 108 Team Emeralds at Tier 1 up to 396 at Tier 10 (see [Dawn](chud-nights.md#dawn)), and all its kills together about 300 on level 1 and about 2,200 on level 50 in our simulations. Reinforce gives the same HP for 20% less and raises max HP as well, so a full heal is best for a small top-up when you can't wait for the crystal to regenerate.
