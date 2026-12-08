One handcrafted wave per level, each ending with a boss. A wave starts from the crystal menu after **every** player online votes yes (when the crystal hasn't been hit for 10 seconds; the wave starts after a 10-second countdown), or by itself, with no vote, on the night after the 15th Chud Night of the level (chat warns you when 3 are left, and the sidebar counts them down). It stays night until the wave is won or lost; the crystal menu is closed meanwhile.

- **Groups** arrive on a schedule. Five seconds before each, a raid horn and a portal cloud mark where in the ring it will appear, and the Commander names notable groups and their compass direction.
- **Difficulty:** campaign wave n plays at **n-05** (wave 1 at 1-05, wave 10 at 10-05) on the same curve as Chud Nights (see [Chud Nights](chud-nights.md)). Since 0.12.0 every non-boss mob has fixed health and damage, so the difficulty no longer makes wave mobs stronger (whether boss stats are fixed too is unverified, see [Bosses](mobs.md#bosses)); later waves are harder through their mobs and numbers. Elite and jockey chances follow the wave's tier: 1% per tier (10% at wave 10).
- **Cap:** at most 100 wave mobs alive; the rest queue.
- **Enemies left** on the sidebar counts the mobs alive plus the ones still to come. Summons (maggots a mob leaves behind, split skeletons, Elite Goon copies) don't count.
- **The title** shows "Campaign Wave N" and the wave's name; the full brief is in chat.
- **Stragglers** glow two minutes after the last group spawns.
- **Bosses** show a health bar under the crystal's.

**Started during a Chud Night?** That night ends at once (its chuds vanish, no rewards, no penalty) and doesn't resume. When the wave ends, won or lost, it's the next morning and the 15 Chud Nights before the next forced wave start again.

**Win:** every player online gets **one Boss Bag**; participants also get a Wave Bag each and more by kills (players × ⌈wave ÷ 3⌉ extra Wave Bags, one Goon Bag per 10 kill points), the team gets **40 + 40 × wave** Team Emeralds, and the participant with the most kill points gets a **Keeper Egg**. Bags are the wave's tier (wave 1 = Tier 1). You move up a level: bag tier +1, spawn ring 8 blocks further out, Chud difficulty to the new baseline. Beating wave 10 wins the game; Chud Nights carry on at Tier 10.

**Loss:** it becomes the next morning and the pot is lost. The crystal keeps its max HP and reforms at **30% of max**. Chud difficulty goes back to the start of your level (for example 3-07 → 3-00) and the 15 Chud Nights before the next forced wave start again.

| # | Wave | Boss | Enemies | What's new |
|---|---|---|---|---|
| 1 | First Contact | Sir Pumpkinhead (160 HP, teleports) | 74 | Miners, creepers, maggot swarm, two snipers, witches |
| 2 | Diggers and Rams | The Siege Ram (300 HP ravager that wrecks walls) | 94 | Builders that pillar and bridge, aquifers, a Merchant, a Wall Wrecker |
| 3 | Frost and Fang | Krampus (250 HP) | 92 | Hunters (hounds, endermen), phantoms, defusers, Door Knight taunters |
| 4 | Iron Tide | The Invoker (250 HP, magic-immune, projectile shield) | 91 | The first **Jammer**, medics, provokers, demomen, savagers |
| 5 | The Monstrosity | Netherite Monstrosity (600 HP, fair telegraphed slam) | 128 | Ghasts, inquisitors, engineers |
| 6 | Harvest of Heads | Lord Pumpkinhead (666 HP; horse, lord, head) | 110 | Deeplings, wither skeletons, bulwarks, railgunners |
| 7 | Ignition | Ignis (450 HP, fire phases) | 98 | Berserkers, firecallers, a Kobolediator |
| 8 | Steel Rain | The Harbinger (390 HP, flies, missiles and lasers) | 115 | Two Jammers, three Wall Wreckers, sniper ring |
| 9 | Curse of the Deep | Maledictus (420 HP, leaps) | 105 | Two Jammers, defusers, medics, Merchants |
| 10 | The Dead King | The Dead King (1000 HP, flies in phase two) | 163 | Everything: two Jammers again, four Wall Wreckers, the biggest horde |

`/wave list` prints the same list in game. Operators can start any wave with `/wave <n>`, **with no vote**: it goes straight to the 10-second countdown and then plays like a normal campaign wave at that number (night, rewards). It's refused in the same cases as a normal start (the crystal was hit in the last 10 seconds, or a wave is already starting or running). The level only moves up when n is this level's wave. The rewards are wave n's: Tier n bags and 40 + 40 × n Team Emeralds, while bags from kills during it are your level's tier.

## Votes

**Skip day** and **Start campaign wave** (the crystal menu buttons, `/skipday`, `/ready`, `/campaign start`) start a vote instead of acting at once.

- Chat names who started it, with clickable **[Accept]** and **[Decline]** (or type `/vote yes` / `/vote no`). The starter's vote counts as accept.
- **Voters** are the players online and not spectating when the vote starts.
- **Skip day** passes with at least half the voters accepting **and** at least 2 accepts. Alone on the server, your own vote is enough.
- **Campaign wave** needs **every** voter to accept.
- The vote ends as soon as the result is certain, or fails after **30 seconds**. One vote at a time. The campaign wave forced after 15 Chud Nights, and an operator's `/wave <n>`, need no vote.
