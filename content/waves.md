One handcrafted wave per level, each ending with a boss. A wave starts from the crystal menu after **every** player online votes yes (when the crystal hasn't been hit for 10 seconds; the wave starts after a 10-second countdown, which chimes each second), or by itself, with no vote, on the night after you win the level's last Chud Night, N-10 (since 0.15.0; before, after the 15th Chud Night). The sidebar counts down the wins left from 3. It stays night until the wave is won or lost; the crystal menu is closed meanwhile.

- **Groups** arrive on a schedule. Five seconds before each, a raid horn and a portal cloud mark where in the ring it will appear, and the Commander names notable groups and their compass direction.
- **Difficulty:** campaign wave n plays at **n-05** (wave 1 at 1-05, wave 10 at 10-05). Campaign waves didn't change in 0.15.0: they keep the spawn curve Chud Nights used before (Chud Nights now spawn in cycles, see [Chud Nights](chud-nights.md#cycles)). Since 0.12.0 every mob, bosses included, has fixed health and damage, so the difficulty no longer makes wave mobs stronger (see [Bosses](mobs.md#bosses)); it sends more of them instead, and later waves are harder through their mobs and numbers. Elite and jockey chances follow the wave's tier: 1% per tier (10% at wave 10).
- **Cap:** at most 100 wave mobs alive; the rest queue.
- **Enemies left** on the sidebar counts the mobs alive plus the ones still to come. Summons (maggots a mob leaves behind, siamese halves, phantom creeper copies, Elite Goon copies) don't count, and **since 0.14.0 they vanish** once the last other mob is dead and nothing is left to come, so the wave ends there.
- **Gate Pearls** work during a wave (since 0.14.0); a gate's mobs aren't the wave's, so a won wave leaves them and a gate still running keeps running (see [Gate pearls](loot-bags.md#gate-pearls)).
- **The title** shows "Campaign Wave N" and the wave's name; the full brief is in chat.
- **Stragglers** glow two minutes after the last group spawns.
- **Bosses** show a health bar under the crystal's: their own mod's bar if they have one, else our purple one (since 0.16.4, one bar per boss; see [Bosses](mobs.md#bosses)).

**Started during a Chud Night?** (Not possible on a blood or flood moon since 0.16.0.) That night ends at once (its chuds vanish, no rewards, no penalty) and doesn't resume. When the wave ends, won or lost, it's the next morning and Chud Nights start again at N-01 (of the next level if you won).

**Win:** every player online gets **one Boss Bag**; participants also get a Wave Bag each and more by kills (players × ⌈wave ÷ 3⌉ extra Wave Bags, one Goon Bag per 10 kill points), and the team gets **40 + 40 × wave** Team Emeralds (since 0.12.4 there's no Keeper Egg for the top killer any more). Bags are the wave's tier (wave 1 = Tier 1). You move up a level: bag tier +1, spawn ring 4 blocks further out (8 before 0.16.7; 64–72 blocks at level 10), Chud difficulty to N-01 of the new level. Beating wave 10 wins the game; Chud Nights carry on at Tier 10.

**Loss:** it becomes the next morning and the pot is lost. The crystal keeps its max HP and reforms at **30% of max**. Chud difficulty goes back to the start of your level (for example 3-07 → 3-01), so the wave is forced again only once you win N-10.

| # | Wave | Boss | Enemies | Mobs in the wave |
|---|---|---|---|---|
| 1 | First Contact | Sir Pumpkinhead (164 HP, teleports) | 74 | Zombies, skeletons, spiders, a maggot swarm, Diggers, creepers, witches, snipers |
| 2 | Diggers and Rams | The Siege Ram (338 HP ravager that wrecks walls) | 135 | Zombies, maggots, Diggers, tunnelers, creepers, Lumberjacks that pillar and bridge, riggers, snipers, a Merchant |
| 3 | Frost and Fang | Krampus (306 HP) | 144 | Hunters (wolves, endermen, alchemists), zombies, skeletons, spiders, koboletons, phantoms, tunnelers, creepers, Door Knight taunters, defusers |
| 4 | Iron Tide | The Invoker (331 HP, magic-immune, projectile shield) | 135 | The first **Jammer** and **Wall Wrecker**, demomen, vindicators, wolves, vexes, medics, witches, Diggers, creepers, zombies, snipers |
| 5 | The Monstrosity | Netherite Monstrosity (855 HP, fair telegraphed slam) | 203 | Ghasts, siamese, engineers, illusioners, blazes, shulkers, a Wall Wrecker, Diggers, creepers, koboletons, zombies, witches |
| 6 | Harvest of Heads | Lord Pumpkinhead (1,016 HP; horse, lord, head) | 165 | **Dread hounds, jammed machines** (a Jammer), ropers, persecutors, cave spiders, vindicators, ghasts, Door Knights, creepers, zombies, skeletons, snipers, Merchants |
| 7 | Ignition | Ignis (731 HP, fire phases) | 125 | Husks, wither skeletons, inquisitors, Wall Wreckers, demomen, firecallers, blazes, railgunners, provokers, endermen, koboletons |
| 8 | Steel Rain | The Harbinger (673 HP, flies, missiles and lasers) | 189 | Jammers, Wall Wreckers, phantom creepers, inquisitors, engineers, railgunners, bulwarks, provokers, vexes, persecutors, ghasts, wither skeletons, husks, strays |
| 9 | Curse of the Deep | Maledictus (767 HP, leaps) | 184 | Jammers, a big siamese horde, dread hounds, defusers, medics, illusioners, alchemists, bulwarks, firecallers, phantoms, ghasts, Wall Wreckers, wither skeletons, husks, Merchants |
| 10 | The Dead King | The Dead King (963 HP, flies in phase two) | 330 | Everything: Jammers, Wall Wreckers, phantom creepers, dread hounds, ropers, railgunners, persecutors, shulkers, bulwarks, provokers, inquisitors, wither skeletons, husks, strays, koboletons, ghasts, Merchants: the biggest horde |

The Enemies column is each wave's count as of 0.12.0 (counts went up then, when mobs got fixed stats), less the aquifers taken out in 0.16.4 (waves 2, 5 and 7 had 138, 209 and 130); groups that split (siamese, phantom creepers) add summons that aren't counted. **Since 0.12.3, waves 3 and 4 have savagers and waves 6, 9 and 10 dread hounds** (they swapped places, see [Mobs](mobs.md#late-game-replacements)). Wave 3's callout now reads "Savagers go for players and traders within 32 blocks before the crystal.", and wave 6 is briefed as "Dread hounds, jammed machines and the three-stage Lord Pumpkinhead". **Since 0.16.13 the savager is a wild wolf** (always angry, 15 HP) and dread hounds have 30 HP (40 before). **The archivist is gone:** wave 6's archivists no longer come (the rest of the wave is unchanged). Campaign waves keep their own mobs, even ones that now first come at a later level in Chud Nights.

`/wave list` prints the same list in game. Operators can start any wave with `/wave <n>`, **with no vote**: it goes straight to the 10-second countdown and then plays like a normal campaign wave at that number (night, rewards). It's refused in the same cases as a normal start (the crystal was hit in the last 10 seconds, or a wave is already starting or running). The level only moves up when n is this level's wave. The rewards are wave n's: Tier n bags and 40 + 40 × n Team Emeralds, while bags from kills during it are your level's tier.

## Votes

**Skip day** and **Start campaign wave** (the crystal menu buttons, `/skipday`, `/ready`, `/campaign start`) start a vote instead of acting at once.

- Chat names who started it, with clickable **[Accept]** and **[Decline]** (or type `/vote yes` / `/vote no`). The starter's vote counts as accept.
- **Voters** are the players online and not spectating when the vote starts.
- **Skip day** passes with at least half the voters accepting **and** at least 2 accepts. Alone on the server, your own vote is enough.
- **Campaign wave** needs **every** voter to accept. Since 0.16.0 it can't be started during a blood moon or a flood moon: the button and the vote say "Not during a blood moon: survive it first." (or flood moon).
- The vote ends as soon as the result is certain, or fails after **30 seconds**. One vote at a time. The campaign wave forced after you win N-10, and an operator's `/wave <n>`, need no vote.
