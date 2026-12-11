Every night (13000 to 23000, about 8 minutes) is a Chud Night once the game has started. The first one comes **5 minutes** after `/start game`. Mobs spawn continuously in the **spawn ring** and walk at the crystal. Spawning stops a little before dawn; at dawn every remaining chud vanishes.

**Difficulty** reads **level-steps**, from **1-00** to **10-15**: the first number is your level, the second the Chud Night steps. It rises one step after a night you survive and drops one after a night you fail, never below the level's start (1-00 on level 1). Winning a campaign wave moves you to the next level at N-00; losing one puts you back to the start of your level. Chud Nights aren't numbered: there are **15 per level** before the campaign wave is forced. From 3 left, chat warns you and the sidebar shows **Chud Nights left** 3, 2, 1; after the last one, the sidebar shows **Next night: Campaign Wave N (forced)** with a countdown. Any campaign wave, won or lost, starts the 15 again.

Difficulty drives the mobs directly, on one curve from 1-00 to 10-15. **The first night (1-00)** is built so four players with stone swords can clear it comfortably: about 90 mobs over the night, 1–2 alive at a time if you keep up, 0–3 elites, vanilla Hard damage and no mob gear. Each tier is matched to the gear and defenses that tier's bags give. Improved Mobs' own difficulty (which used to give mobs gear as days passed) is held at 0, so this curve is the only scaling.

**Since 0.12.0, difficulty adds more mobs instead of stronger ones.** Every non-boss mob has fixed health and damage (see [Mobs](mobs.md)); a higher level or more steps means a bigger spawn budget, so more mobs come. What still rises with the level is the mix: tougher mobs replace early ones from level 5 to 7 ([Late-game replacements](mobs.md#late-game-replacements)), mob gear is enchanted more often, and more mobs are smart.

| Shown | Spawn budget | Wave Bags per participant | Gear the level assumes |
|---|---|---|---|
| 1-00 | ×1.00 | 1 | stone sword, leather/chain, bamboo spikes, cactus, potato cannons |
| 1-15 | about ×1.4 | 4 | |
| 2-00 | ×1.38 | 2 | iron sword, chainmail, bamboo spikes, potato cannons |
| 2-15 | about ×1.9 | 5 | |
| 5-00 | ×2.80 | 5 | diamond, Rare/Epic affixes, crossbow turrets, cannons, a revolver |
| 5-15 | about ×3.8 | 8 | |
| 10-00 | ×6.18 | 10 | netherite, Legendary/Mythic, gun and chemical turrets |
| 10-15 | about ×8.3 | 13 | |

The other levels at N-00: ×1.80 (3), ×2.28 (4), ×3.38 (6), ×4.00 (7), ×4.68 (8), ×5.40 (9).

| | |
|---|---|
| Spawn budget | Base budget × (1 + 0.25 × (tier − 1)) × (1 + 0.02 × night steps) × the **mob count**, 1 + 0.10 × (level − 1) + 0.005 × night steps (the two add, they don't multiply: ×1.00 at 1-00, ×1.90 at 10-00, ×1.975 at 10-15; since 0.12.0, it replaced the old health scaling), scaled by players and by the warm-up (first night of a level ×0.5, second ×0.65, third ×0.8) |
| Mob costs | 1 (zombie, spider) to 12 (Wall Wrecker); each mob's cost is on [Mobs](mobs.md#every-mob). Since 0.14.0 spiders, cave spiders, ghasts, Door Knights, defusers and snipers cost less, and strays, plunderers, vindicators, wither skeletons, provokers, bulwarks and railgunners more |
| Spawn ring | 28–36 blocks from the crystal on level 1, moving 8 blocks out per level (100–108 at level 10) |
| Alive cap | 30 on the first night of a level, +10 per night, up to 80 |
| Stats | Fixed per mob (since 0.12.0): health and damage don't change with the level or steps. Elites have 4× health and 2× damage |
| Mob gear | The chance that each piece of a mob's gear is enchanted rises with the level: 5% at level 1, +2.5% a level, 27.5% at level 10 |
| Elites | **1% per tier** (1% at tier 1, 10% at tier 10); ×4 on a blood moon (40% at tier 10). You hear an ominous trial-spawner sound where an elite appears, up to about 48 blocks away (once per group). |
| Elite guarantees | From **level 2**, every Chud Night has at least one Elite by 7:00. From **level 7**, every Chud Night has an **Elite Miner** and an **Elite Bomber** |
| Jockeys | Same chance, rolled separately: a second mob from anything this level has unlocked rides the spawned one (each rolls its own elite chance). Never a boss or lurker, and the rider never flies; **since 0.14.0 bombers can be in one again**. The rider's cost comes out of the night's budget (no rider if what's left doesn't cover it), and it counts toward the alive cap. Killing one leaves the other. See [Jockeys](mobs.md#intelligence) |
| Roster | Level 1 opens with zombies, skeletons and spiders; Diggers (miners) and creepers join on its 2nd Chud Night; Lumberjacks (builders) on the 4th, witches on the 5th, snipers on the 6th, merchants on the 8th. Since 0.14.0 maggots and aquifers no longer come from the ring (maggots only from dead zombies, see [Mobs](mobs.md#every-mob)). Every later level adds its own mobs from the first night, and from level 5 to 7 twelve early mobs hand over to tougher ones (see [Mobs](mobs.md#every-mob)). **Fewer exploding mobs early:** on level 1, creepers and other bombers are about 2–3% of the mobs (from its 2nd night) and regular goons make up most of the rest; level 2 is in between; from level 3 the mix is the full roster. |
| Empty server | The clock stops while nobody is online, so nights don't pass unattended. |

**Dawn, if the crystal survived:**

1. **The pot pays out.** Each player who was within 100 blocks of the crystal for at least half the night is a participant. The pot holds **tier + night steps ÷ 5** Wave Bags per participant (rounded down: 1 at 1-00, 4 at 1-15, 13 at 10-15): everyone gets one, and the rest are dealt by kill points. **Goon Bags**, one per 12 kill points (a kill is 1 point, an elite 3; the remainder carries to the next night), are split by kill points (since 0.9.3): each participant gets bags × (their points + 2) ÷ everyone's (points + 2), rounded down, and any leftover bags go to whoever was closest to the next one (exact ties at random). The extra Wave Bags are split the same way. Example: 5 Goon Bags at 35 vs 28 kills is always 3 and 2. Only last hits count as your points; turret and trap kills help the team pot but nobody's own points.
2. **Team Emeralds:** 10 + 4 × level (doubled on a blood moon).
3. Traders restock.

Bags from the pot are the current **tier** (level 1 = Tier 1, after the first campaign wave Tier 2, …). Kill credit goes to whoever lands the **finishing blow**. Turret, trap and lava kills still add to the pot (more Goon Bags), but not to anyone's share.

**If the crystal breaks,** the night fails at once and it becomes the next morning: the chuds retreat, the pot is lost (Goon and Elite Bags that dropped during the fight are yours to keep), the crystal loses 20% of its max HP and reforms at 30% of the new max (see [Crystal](crystal.md)), and difficulty drops a step (never below the level's start). **A failed blood moon doesn't cost max HP** (since 0.12.5): the crystal reforms at 30% of the same max; everything else is the same.

## Blood moon

Each Chud Night has a **5%** chance to be a blood moon: a large BLOOD MOON title, a chat announcement (with the Elite chance for your tier) and a sidebar line. **Elite and jockey chances are ×4** (4% each at tier 1, 40% at tier 10), so expect Elite Bags from kills. Surviving pays the normal pot plus **double Team Emeralds**. Losing one doesn't lower the crystal's max HP (since 0.12.5), unlike an ordinary failed night. The moon itself stays white (see Known limits).
