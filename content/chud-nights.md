Every night (13000 to 23000, about 8 minutes) is a Chud Night once the game has started. The first one comes **5 minutes** after `/start game`. Mobs spawn continuously in the **spawn ring** and walk at the crystal. Spawning stops a little before dawn; at dawn every remaining chud vanishes.

**Difficulty** reads **tier.nights**, from **1.00** to **10.15**: the whole number is the campaign tier, the hundredths are Chud Night steps. It rises **0.01** after a night you survive and drops **0.01** after a night you fail, never below X.00 (the night still counts). Winning a campaign wave moves you to the next tier at X.00; losing one puts you back to X.00 of your tier. The night count (k/15) advances whether you survive the night or not. Any campaign wave, won or lost, starts it again (the next night is 1/15). It's shown with two decimals everywhere (sidebar, crystal menu, chat).

Difficulty drives the mobs directly, on one curve from 1.00 to 10.15. **Night 1 (1.00)** is built so four players with stone swords can clear it comfortably: about 90 mobs over the night, 1–2 alive at a time if you keep up, 0–3 elites, vanilla Hard damage and no mob gear. Each tier is matched to the gear and defenses that tier's bags give. Improved Mobs' own difficulty (which used to give mobs gear as days passed) is held at 0, so this curve is the only scaling.

| Shown | Spawn budget | Mob health | Mob damage | Wave Bags per participant | Gear the tier assumes |
|---|---|---|---|---|---|
| 1.00 | ×1.00 | ×1.000 | ×1.000 | 1 | stone sword, leather/chain, bamboo spikes, land mines |
| 1.15 | ×1.30 | ×1.075 | ×1.060 | 4 | |
| 2.00 | ×1.25 | ×1.100 | ×1.080 | 2 | iron sword, chainmail, claymores, cannon |
| 2.15 | ×1.63 | ×1.175 | ×1.140 | 5 | |
| 5.00 | ×2.00 | ×1.400 | ×1.320 | 5 | diamond, Rare/Epic affixes, sentries, gun turret, IMS |
| 5.15 | ×2.60 | ×1.475 | ×1.380 | 8 | |
| 10.00 | ×3.25 | ×1.900 | ×1.720 | 10 | netherite, Legendary/Mythic, chemical turret |
| 10.15 | ×4.23 | ×1.975 | ×1.780 | 13 | |

| | |
|---|---|
| Spawn budget | Base budget × (1 + 0.25 × (tier − 1)) × (1 + 0.02 × night steps), scaled by players and by the warm-up (first night of a stage ×0.5, second ×0.65, third ×0.8) |
| Mob costs | 0.5 (maggot) to 18 (giant brutes); see the roster |
| Spawn ring | 28–36 blocks from the crystal in stage 1, moving 8 blocks out per stage won (100–108 at stage 10) |
| Alive cap | 30 on the first night of a stage, +10 per night, up to 80 |
| Stats | Health × (1 + 0.10 × (tier − 1) + 0.005 × night steps); damage × (1 + 0.08 × (tier − 1) + 0.004 × night steps) |
| Elites | **1% per tier** (1% at tier 1, 10% at tier 10); ×4 on a blood moon (40% at tier 10). You hear an ominous trial-spawner sound where an elite appears, up to about 48 blocks away (once per group). |
| Jockeys | Same chance, rolled separately: a second mob from anything this stage has unlocked (never a boss or lurker, whatever the night) rides the spawned one (each rolls its own elite chance). The rider costs no budget but counts toward the alive cap. Killing one leaves the other. Snipers and lurkers never pair. |
| Roster | Stage 1 opens with zombies, skeletons and spiders; miners and creepers join on night 2; maggots, husks and strays on 3; builders on 4, witches on 5, snipers on 6, merchants on 8. Every later stage adds its own mobs from the first night (see [Mobs](mobs.md#every-mob)). **Fewer exploding mobs early:** in stage 1, creepers and other bombers are about 2–3% of the mobs (from night 2) and regular goons make up most of the rest; stage 2 is in between; from stage 3 the mix is the full roster. |
| Empty server | The clock stops while nobody is online, so nights don't pass unattended. |

**Dawn, if the crystal survived:**

1. **The pot pays out.** Each player who was within 100 blocks of the crystal for at least half the night is a participant. The pot holds **tier + night steps ÷ 5** Wave Bags per participant (rounded down: 1 at 1.00, 4 at 1.15, 13 at 10.15): everyone gets one, and the rest are dealt by kill points. **Goon Bags**, one per 12 kill points (a kill is 1 point, an elite 3; the remainder carries to the next night), are split by kill points (since 0.9.3): each participant gets bags × (their points + 2) ÷ everyone's (points + 2), rounded down, and any leftover bags go to whoever was closest to the next one (exact ties at random). The extra Wave Bags are split the same way. Example: 5 Goon Bags at 35 vs 28 kills is always 3 and 2. Only last hits count as your points; turret, tower and trap kills help the team pot but nobody's own points.
2. **Team Emeralds:** 10 + 4 × stage (doubled on a blood moon).
3. Traders restock.

Bags from the pot are the current **tier** (stage 1 = Tier 1, after the first campaign wave Tier 2, …). Kill credit goes to whoever lands the **finishing blow**. Turret, trap and lava kills still add to the pot (more Goon Bags), but not to anyone's share.

**If the crystal breaks,** the night fails at once and it becomes the next morning: the chuds retreat, the pot is lost (Goon and Elite Bags that dropped during the fight are yours to keep), the crystal loses 20% of its max HP and reforms at 30% of the new max (see [Crystal](crystal.md)), and difficulty drops 0.01 (never below X.00).

## Blood moon

Each Chud Night has a **5%** chance to be a blood moon: a large BLOOD MOON title, a chat announcement (with the Elite chance for your tier) and a sidebar line. **Elite and jockey chances are ×4** (4% each at tier 1, 40% at tier 10), so expect Elite Bags from kills. Surviving pays the normal pot plus **double Team Emeralds**. The moon itself stays white (see Known limits).
