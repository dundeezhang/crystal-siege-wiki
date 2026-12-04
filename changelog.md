---
title: Changelog
nav_order: 1.6
---

# Changelog
{: .no_toc }

Every change to the playtest, newest first. There are two version numbers:

- **Client pack**: the modpack you install. When it changes, you must update before you can join.
- **Server build**: the server-side Crystal Siege mod that runs the game. Changes to it apply to everyone automatically, with nothing to download.

Pack downloads are on the [releases page](https://github.com/dundeezhang/crystal-siege-wiki/releases). See [Download](download.md) for how to update.

## Server build 0.4.1 (December 4, 2026)
- **Hits on the crystal now show.** Each hit gives off damage hearts, a red burst and crit sparks, and plays a crystal-crack sound. The sound is lower and adds breaking glass below 30% HP. The health bar updates on every hit instead of every half second.
- The world was rolled back to the fresh 0.4.0 start (before the first wave 1 attempt), and the game was started again.

## Server build 0.4.0 + client pack 0.3.0 (December 4, 2026)

**You must update to client pack 0.3.0.** The 0.2.0 pack can't join any more. If you update an existing instance, delete the leftover mods listed on the [Download](download.md#updating) page. When you join, accept the server resource pack: it only adds the name of the Legendary rarity.

### Client pack 0.3.0
- Removed **Create**, **Create Big Cannons** and **Ritchie's Projectile Library** (which only Create Big Cannons used). The pack has 51 locked files, 48 of them client mods. Every other mod keeps the exact 0.2.0 version.
- Create blocks and items in the world are gone. Create's underground rock and zinc ore became air.

### Game start and arena
- Everyone is in adventure mode until an operator runs `/start game`, then everyone switches to survival.
- `/start game` puts the Siege Crystal at 0,0 on a 3×3 bedrock pad, with a bedrock pyramid under it down to the bottom of the world. It also clears trees and plants out of the crystal zone.
- The no-build zone is now 5×5×3 of air around the crystal (it was 3 blocks). The level below the crystal is free, so you can put a floor there.
- Mobs spawn at random angles in a **spawn ring** around the crystal; the four fixed lanes are gone. You can't place or break blocks inside the ring, and red dust marks its edges. The ring starts 28–36 blocks out and moves 8 blocks further out after every campaign wave you win.

### Siege Crystal
- Health lowered from 2,000 to **500**.
- The crystal counts as *under attack* if it was hit in the last 10 seconds. An orange chat message announces each new attack.
- It regenerates 0.1% of max HP every 3 seconds while not under attack: 20% over a full day, in real time, Chud Nights and waves included. Regeneration pauses while nobody is online.
- The health bar is green when full or regenerating, yellow under attack, and red under attack below 30%.
- **Crystal menu** (right-click the crystal, or `/campaign`):
  - **Skip day**: daytime only; chuds arrive 5 seconds later.
  - **Start campaign wave**: only while the crystal isn't under attack. A 10-second countdown, then any Chud Night in progress is cleared.
  - Both actions are announced with the player's name. The menu is closed during a campaign wave.
- `/skipday` now skips immediately (the majority vote is gone). Starting a wave no longer refills the crystal.
- If a campaign wave fails, the crystal reforms at 90% of the HP it had when the wave began.

### Chud Nights
- The roster comes from the new mob classes and grows with each stage.
- **Blood moon** on 5% of nights: a big title and chat announcement, 20% of chuds are Elites, and Team Emeralds are doubled.
- Dawn pays out the **pot**: one Wave Bag to every participant first, then the remaining Wave and Goon Bags are dealt out by kill points (players who kill more tend to get more). A failed night voids the pot.

### Campaign waves
- **Ten handcrafted waves**, one per stage, each with a boss:
  1. Sir Pumpkinhead
  2. the Siege Ram
  3. Krampus
  4. the Invoker
  5. the Netherite Monstrosity
  6. Lord Pumpkinhead
  7. Ignis
  8. the Harbinger
  9. Maledictus
  10. the Dead King
- Beating wave 10 wins the game.
- Bosses have a health bar under the crystal's.
- **Win:** a Boss Bag for every player, Wave and Goon Bags by kills, 40 + 40 × wave number Team Emeralds, and the next stage (bag tier +1, wider ring).
- **Loss:** the pot is lost and difficulty goes back to the stage baseline.

### Mobs
- **Nine classes:** Goon, Miner, Bomber, Builder, Brute, Support, Hunter, Lurker (backline; never attacks the crystal) and Boss.
- 64 regular mobs and 10 bosses from vanilla, Born in Chaos, Cataclysm, Illager Invasion, Raided, Immersive Pillagers, Iron's Spells, Immersive Engineering and Supplementaries. Every mob shows its class as its name.
- **New behaviours:**
  - **Miners** dig through walls; **Wall Wreckers** smash 3×3 holes.
  - **Builders** bridge, pillar and throw bridge eggs (temporary wool ramps).
  - **Aquifers** put out fire and lava and make water columns.
  - **Defusers** remove traps and mines.
  - **Door Knights** and **Bulwarks** taunt: they take half the damage aimed at nearby mobs.
  - **Witches** and **Provokers** buff other mobs; **Medics** heal them.
  - **Hunters** go for players and traders.
  - **Jammers** shut down turrets, tesla coils, sentries, pistons and dispensers.
  - **Hexers** silence Iron's Spells.
  - **Merchants** drain Team Emeralds, and pay them back plus a bonus when killed.
  - Endermen and illusioners are hostile.
- **Aggro rules** (melee / ranged mobs):
  - A mob targets you if you hit it within 5/16 blocks or walk within 2/6 blocks of it.
  - It stays on you until 5 seconds pass without either of you hitting the other, or until you're 8/24 blocks away.
  - All of these distances are halved for mobs that are currently hitting the crystal.
- **Elites:** 5% of non-boss mobs (20% on blood moons).
  - 4× health, 2× damage, bigger, with a gold "Elite" name.
  - Each class has its own Elite ability: summoning goons, obsidian-digging miners, obsidian-breaking bombers, digging builders, unstoppable brutes, thorns supports, relentless hunters, cloaking lurkers.
- Siege mobs drop no items, though XP still drops. Any kill can drop a Goon Bag (2.5%); Elites can drop an Elite Bag (20%).

### Team Emeralds and Traders
- One shared **Team Emeralds** balance, shown on the sidebar. Earned from Chud Nights (10 + 4 × stage), campaign waves and Merchants. Emeralds that reach your inventory are banked 1:1 (emerald blocks count as 9).
- **Trader Eggs** (a rare bag drop; all identical) place a trader with 1–8 random trades, paid in Team Emeralds.
  - Every purchase is announced.
  - Stock refills at dawn and after waves.
  - Players can't pick traders up or hurt them, but mobs can kill them.

### Loot bags and gear
- Bags have a **tier** from 1 to 10, equal to the next campaign wave. There is one loot pool per tier; better bags and higher tiers only shift the odds. Obsidian appears from tier 5.
- Wave Bags come only from completing fights, Elite Bags only from Elites, and Boss Bags only from campaign wins.
- Farming removed. New categories: vanilla traps (dispensers, pistons, dripstone, lava buckets, cobwebs …), workstations (rare), and Traveler's Backpacks with upgrades (rare; better upgrades are rarer).
- **Defense kits** come ready to use. For example:
  - a gun turret with a Creative Accumulator, hammer, screwdriver, lever and bullets;
  - an IMS with Bouncing Betties;
  - a cannon with ammo and gunpowder;
  - a dispenser trap with arrows.
- New **Legendary** rarity (yellow) between Epic and Mythic; Mythic is now red.
  - Elite Bags: 50% Legendary, 5% Mythic.
  - Boss Bags: a guaranteed Legendary and 20% Mythic.
  - Gear strength scales with the tier. Legendary and Mythic pulls are announced in chat.
- Apotheosis world tiers are removed from play; everyone stays on the base tier.

### Commands
- New: `/emeralds`, `/crystal menu`. For operators: `/cs spawn <mob> [count] [difficulty] [elite]`, `/cs mobs`, `/cs book [difficulty]` (a debug book with spawn and Elite links), `/cs bloodmoon`, `/emeralds set`, `/bag sim <kind> <tier> <n>`.
- Now operator-only: `/kit`, `/survival`, `/creative`, `/spectate`, `/heal`, `/bag give`, `/crystal give|here|remove`.

## Server build 0.3.6 (December 4, 2026)
- `/crystal heal`, `/crystal sethp`, `/crystal invulnerable` and starting or stopping waves (`/wave <n>`, `/wave stop`) became operator-only. `/wave list|status` and the rest of `/crystal` stay open to everyone.

## Server build 0.3.5 (December 4, 2026)
- **The clock pauses while the server is empty.** With no player online and no campaign wave running, the day cycle stops and no chuds spawn. The first player to join starts it again. Before this, Chud Nights kept passing overnight with nobody online.
- The game was reset afterwards with `/start game again`.

## Server build 0.3.4 (December 4, 2026)
- Passive crystal regeneration (2 HP/s after 10 seconds without damage) removed, so the failed-night penalty sticks. Starting a wave still refilled the crystal. (0.4.0 brought back a much slower regeneration and removed the refill.)

## Server builds 0.3.1–0.3.3 (December 3, 2026)
- **Debug book** for operators (`/cs book`): clickable presets that spawn every Chud Night, wave and boss mob with their real AI, plus tool links.
- **Harder Chud Nights:**
  - spawn rate 16 points per minute × difficulty^1.5, scaled by the number of players;
  - alive cap of 30 + 10 per night, up to 80;
  - chuds get +15% HP and +10% damage per difficulty point above 1.
- **Barbed wire wears out:** every mob touching it adds wear, shown as breaking cracks, until the block breaks with no drop. Durability: Simply Traps ivy 40, iron 60, Immersive Engineering razor wire 100.
- **Fixes:**
  - A night no longer gets cancelled when the crystal's chunk unloads.
  - A night interrupted by a restart now resumes ("Chud Night n resumes").

## Server build 0.3.0 (December 3, 2026)
- **Chud Nights:**
  - continuous spawns all night, a title at nightfall, cleanup and bags by kills at dawn;
  - a failed night leaves the crystal at 90% of its nightfall HP;
  - difficulty 1.0 + 0.1 per night, with stage baselines of 1.0 + 0.5 per stage;
  - a campaign wave is forced after 15 nights.
- **Campaign waves** with `/campaign start`. Night is frozen until the wave is won or lost, then the next morning begins.
- `/skipday` (alias `/ready`): a majority vote to skip to sunset.
- `/start game [again]`. After the start, players can't set a spawn (beds, anchors and `/spawnpoint` are cancelled) and can't build within 3 blocks of the crystal.
- Bedrock under the crystal (later a 5×5 pad).
- **Mob behaviour:**
  - Mobs fight back when hit (5-second aggro, 16-block leash).
  - Creepers go for players within 5 blocks, and a creeper stuck at a wall for 2 seconds ignites.
  - Snipers stand on pillars from night 6 and shoot up to 96 blocks.
  - Builders bridge gaps and pillar up walls from night 4.
- Gear from bags uses a base material that follows its rarity (stone/leather → chainmail → iron → diamond → netherite).
- A won wave removes all of its leftover mobs.
- Sidebar shows the stage, night count and timer, chud difficulty and crystal HP.

## Server build 0.2.1 (December 3, 2026)
- New "real game" world: survival, no structures, flat plains around 0,0.
- **Sidebar** (sent by the server; no client mod needed) replaces the difficulty text that overlapped the minimap.
- **`/startgame`:** places the crystal at 0,0, makes it everyone's spawn, clears bed spawns, teleports everyone there and starts the clock. The clock stays frozen at morning until then.
- Hostile **reinforcement spawns** (zombies calling for help) are blocked.
- **Loot bags became the only source of supplies** after the start: food plus building blocks, metals, mod parts, mob drops, seeds, ammo and enchanting supplies, with more and bigger stacks in better bags.

## Client pack 0.2.0 + sandbox server build 0.2.0 (December 3, 2026)

### Client pack 0.2.0
- Added **Immersive Engineering**, **Simply Traps**, **Supplementaries** (with Moonlight Lib).
- Removed **Simply Swords**, **GachaAddiction**, **Simply Tooltips**, **Kotlin for Forge** and **Fzzy Config**.
- The pack went from 55 to 54 locked files (51 client mods). This was the first public `.mrpack` download.

### Sandbox build 0.2.0
- A creative sandbox world for trying out defenses.
- **Waves 1–5** (`/wave`) against the **Siege Crystal** (first 1,000 HP, then 2,000). Wave mobs ignore each other.
- **Loot bags** (Goon, Wave, Elite, Boss) with an opening reel and pity, plus `/bag sim` and `/bag odds`.
- **Kits** for defenses, weapons, accessories, bags and gear.
- Sandbox commands open to everyone: `/crystal`, `/kit`, `/survival`, `/creative`, `/spectate`, `/heal`.
- **Personal loot** (later the same day): no more ground drops to race for. Each player's share of a wave's bags is personal and doesn't depend on who got the kills, and every participant gets a bag from each boss. (0.4.0 replaced this with the kill-weighted pot.)

## Client pack 0.1.0 + server build 0.1.0 (December 3, 2026)
- First playtest server: Minecraft 1.21.1, NeoForge 21.1.265, 55 pinned mods (Apotheosis, Iron's Spells, Cataclysm, Born in Chaos, Create, Create Big Cannons, SecurityCraft, Improved Mobs, Traveler's Backpack, Waystones and more).
- Test-only tools: spawn eggs for every mob, a mob showcase, a siege lab with wall-digging attackers, and a fair-AI Netherite Monstrosity.
- Fix for a server crash in Improved Mobs when the game asked for a path with no mob attached (for example around Drowned).
