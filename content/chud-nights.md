Every night (13000 to 23000, about 8 minutes) is a Chud Night once the game has started. The first one comes **5 minutes** after `/start game`. Mobs spawn continuously in the **spawn ring** and walk at the crystal. Spawning stops a little before dawn; at dawn every remaining chud vanishes.

**Difficulty** starts at **1.0**. It rises **0.1** after a night you survive and drops **0.1** after a night you fail, but never below the stage's starting difficulty. It resets to the stage's starting difficulty when a stage starts or a campaign wave is lost. Starting difficulty: stage 1 = 1.0, +0.5 per stage (stage 10 = 5.5). The night count (k/15) advances whether you win or lose; a lost campaign wave sets it back to 1/15.

| | |
|---|---|
| Spawn budget | 16 points per minute × difficulty^1.5 × (0.75 + 0.25 × players) × warm-up (first night of a stage ×0.5, second ×0.65, third ×0.8): the first nights are easy but still need someone defending |
| Mob costs | 0.5 (maggot) to 18 (giant brutes); see the roster |
| Alive cap | 30 on the first night of a stage, +10 per night, up to 80 |
| Stats | +15% health and +10% damage per 1.0 difficulty above 1 |
| Elites | **1% per tier** (1% at tier 1, 10% at tier 10); ×4 on a blood moon (40% at tier 10). You hear an ominous trial-spawner sound where an elite appears, up to about 48 blocks away (once per group). |
| Jockeys | Same chance, rolled separately: a second mob from the roster rides the spawned one (each rolls its own elite chance). The rider costs no budget but counts toward the alive cap. Killing one leaves the other. Snipers and lurkers never pair. |
| Roster | Stage 1 opens with zombies, skeletons and spiders; maggots and husks join on night 3, miners and creepers on night 2, builders on 4, witches on 5, snipers on 6, merchants on 8. Every later stage adds its own mobs from the first night (section 5). |
| Empty server | The clock stops while nobody is online, so nights don't pass unattended. |

**Dawn, if the crystal survived:**

1. **The pot pays out.** Each player who was within 100 blocks of the crystal for at least half the night gets one Wave Bag. The rest of the pot is dealt one bag at a time to a random participant, weighted by their kill points + 2, so whoever kills more tends to get more:
   - extra Wave Bags: players × (difficulty − 1) / 0.5, rounded down (difficulty 1.0–1.4 = none, 1.5–1.9 = one per player, …);
   - Goon Bags: one per 12 kill points (a kill is 1 point, an elite 3), the remainder carries to the next night.
2. **Team Emeralds:** 10 + 4 × stage (doubled on a blood moon).
3. Traders restock.

Bags from the pot are the current **tier** (stage 1 = Tier 1, after the first campaign wave Tier 2, …). Kill credit goes to whoever lands the **finishing blow**. Turret, trap and lava kills still add to the pot (more Goon Bags), but not to anyone's share.

**If the crystal breaks,** the night fails at once and it becomes the next morning: the chuds retreat, the pot is lost (Goon and Elite Bags that dropped during the fight are yours to keep), the crystal loses 20% of its max HP and reforms at 30% of the new max (see [Crystal](crystal.md)), and difficulty drops 0.1.

## Blood moon

Each Chud Night has a **5%** chance to be a blood moon: a large BLOOD MOON title, a chat announcement and a sidebar line. **Elite and jockey chances are ×4** (4% each at tier 1, 40% at tier 10), so expect Elite Bags from kills. Surviving pays the normal pot plus **double Team Emeralds**. The moon itself stays white (see Known limits).
