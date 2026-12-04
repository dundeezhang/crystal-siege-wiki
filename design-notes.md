---
title: Design notes
nav_order: 13
---

# Design notes
{: .no_toc }

Opinions on how this design compares with similar mechanics in other games, and what to watch in playtests. These are judgment calls, not measurements.

- **Shared team currency (Team Emeralds).** Shared economies in co-op games (Deep Rock Galactic's team resources, the shared gold of co-op tower defense modes) remove loot arguments but can let one player spend for everyone. Announcing every purchase is the usual fix and is in. If it causes friction, a per-stage spending vote or a "requests" sign is the next step.
- **Blood moons.** Terraria's Blood Moon is random and well liked because it is a short spike with better rewards; 7 Days to Die's horde nights are scheduled, and players there mostly build one optimised kill corridor for them. A 5% random blood moon follows Terraria: no time to cheese it, but rare enough that losing one doesn't feel unfair. Watch whether 20% elites at high stages (Elite Goons summoning) snowball beyond the alive cap's protection.
- **Elite Goons that summon** (the Dancing Zombie from Plants vs. Zombies). Summoners are memorable but are the classic snowball risk; the summons cap at 8 per elite, earn nothing, and the elite is the priority target. If nights stall, lower the cap.
- **Wall Wreckers and wall-breaker classes** (Clash of Clans). Clash's wall breakers are effective because walls are the player's main investment; the counter is layered walls and killing breakers before they arrive. Mixing miners, bombers, builders and wreckers in later waves should keep a single wall type from solving everything; obsidian (Tier 5) only stops non-elites.
- **Bridge eggs** (Hypixel Bed Wars). In Bed Wars they are strong because they're instant and cheap. Here they cost the builder a 15-second cooldown and vanish after 30 seconds, so the right answer is to kill builders at range.
- **Disablers (Jammer, Hexer)** are common in tower defense (stun/silence enemies). Players tend to accept them when they are visible, killable and announced, and to hate them when they are off-screen. Both are announced by the Commander, marked with particles, and stand in the open ring; if they hide too well, add glowing.
- **Taunting tanks.** In MMOs taunt works on AI, not players; in tower defense, "shield" units that protect others are well received because they create a priority puzzle. Damage sharing does that without fighting the turret mods.
- **Aggro leashes.** Many survival and RTS-style games use a leash so mobs don't chase forever. The halved numbers for mobs locked on the crystal make defenders choose: pull mobs off the crystal with a close hit, or kill them from range while they hit it.
- **Tiered loot with Legendary and Mythic** (Diablo, Borderlands, Destiny). The common complaint is rarity inflation: once Legendaries are everywhere they stop feeling special. Keeping Legendary guaranteed only in Boss Bags, 50% in Elite Bags and rare elsewhere, plus tier-scaled strength (like item level in Diablo), keeps an early Mythic exciting without making it the end-game item.
- **Gambling (identical Trader Eggs, bag reels).** Mystery rewards are fun in small doses; the visible odds (`/bag odds`) keep it honest.
- **Losing.** Failing a night costs the pot and 10% crystal HP, not the run. Games like They Are Billions end the run on one leak and are often called punishing for it; this design keeps failures recoverable, and the regeneration rate (20% per day) sets how fast.
