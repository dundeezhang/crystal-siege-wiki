---
title: The Siege Crystal
nav_order: 3
---

# The Siege Crystal
{: .no_toc }

| | |
|---|---|
| Health | **500** |
| Under attack | From its first hit until 10 seconds pass without a hit. An orange chat message announces each new attack. |
| Regeneration | While **not** under attack: 0.1% of max HP (0.5) every 3 seconds, so a full 10-minute day restores 20% (100 HP). It runs on real time: skipping the day doesn't regenerate the skipped time. It also regenerates during Chud Nights and campaign waves whenever it isn't being hit, and pauses while nobody is online. |
| Health bar | Green when full or regenerating, yellow under attack, red under attack below 30%. Boss bars appear under it. |
| Hits | Every hit shows damage hearts, a red burst and sparks on the crystal, and plays a crystal-crack sound. The sound is lower, with breaking glass, below 30% HP. The health bar updates on each hit. |
| What damages it | Hits from mobs (melee, arrows, spells) and explosions. Players can't damage it. |
| Spawn point | Everyone respawns at the crystal; beds, anchors and `/spawnpoint` are blocked. |
| No-build zone | 5×5 wide, 3 high, from the crystal's level up. No blocks or fluids. The level below is free. Trees and plants there are removed at the start. |
| Bedrock pyramid | The crystal sits on a 3×3 bedrock pad, with 5×5 under it, then 7×7, and so on to the bottom of the world (269 wide at the bottom). Explosions can never leave a pit the melee mobs can't reach. You can't dig below your base's centre. |
| Chud Night failure | The crystal reforms at **90% of its HP at nightfall**; the night's pot is lost. |
| Campaign wave failure | It reforms at **90% of its HP when the wave began**; the pot is lost and difficulty drops to the stage's baseline. |

**The crystal menu** (right-click the crystal, or `/campaign`) is a chest screen with two buttons. It's closed to everyone while a campaign wave runs.

- **Skip day:** daytime only. Jumps the clock so the chuds start spawning **5 seconds** later. Everyone sees who skipped. `/skipday` does the same.
- **Start campaign wave N:** only while the crystal is **not under attack** (full, or regenerating). It works in the middle of a Chud Night too: that night's chuds are removed (no rewards for the night). A **10-second countdown** with titles follows, and everyone sees who started it.
