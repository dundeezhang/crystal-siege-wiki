---
title: Chud Nights
nav_order: 4
---

# Chud Nights
{: .no_toc }

Every night after `/start game` is a **Chud Night**. A big title shows **Chud Night N** and the difficulty. There's no progress bar.

**How a night works:**

- **Spawning:** chuds arrive continuously from nightfall until shortly before dawn, **36–52 blocks** from the crystal.
- **Targeting:** they walk at the crystal. A player who hits one becomes its target for 5 s while within 16 blocks; then it goes back to the crystal.
- **Dawn:** leftover chuds disappear. If the crystal stood, every player who was within 100 blocks of it for at least half the night gets:
  - **1 Goon Bag per 15 team kills.** Spare kills carry over to the next night.
  - **1 + ⌊(difficulty − 1) ÷ 0.5⌋ Wave Bags.**
- **Difficulty** starts at **1.0** and rises **0.1 after every Chud Night**. It's an indicator, not an exact multiplier. Each campaign stage starts at its own baseline (1.0 for stage 1, +0.5 per stage).
- **Restarts:** a restart in the middle of a night resumes it ("Chud Night N resumes").
- **Empty server:** while nobody is online the clock stops (and no chuds spawn), so nights never pass without you. It starts again when someone joins; a night in progress just continues.
- **Skipping the day:** `/skipday` (or `/ready`) is a majority vote. It works only in the daytime, and jumps to **sunset**, so night still falls normally about 50 seconds later. It can't skip a night.

**How hard it gets:**

- **Spawn rate:** 16 points per minute × difficulty^1.5 × warm-up × (0.75 + 0.25 × players).
- **Warm-up:** night 1 of a stage ×0.8, night 2 ×0.9, then ×1.
- **Alive cap:** 30 on night 1, +10 per night, up to 80.
- **Stats:** chuds get **+15% health and +10% damage** per 1.0 difficulty above 1.

| Night | Difficulty | Points per night, 1 player | Points per night, 3 players | Alive cap |
|---|---|---|---|---|
| 1 | 1.0 | ≈100 | ≈155 | 30 |
| 3 | 1.2 | ≈170 | ≈250 | 50 |
| 5 | 1.4 | ≈210 | ≈320 | 70 |
| 10 | 1.9 | ≈335 | ≈505 | 80 |
| 15 | 2.4 | ≈475 | ≈715 | 80 |

**Stage 1 roster (vanilla mobs only):**

| From night | Mob | Role | Cost (points) | What it does |
|---|---|---|---|---|
| 1 | Zombie (15% babies) | Goon | 1 | Walks at the crystal |
| 1 | Spider | Goon | 1.5 | Climbs your walls |
| 1 | Skeleton | Goon | 1.5 | Shoots the crystal |
| 2 | Creeper | Bomber | 3 | Blows up on nearby players; **wall breaker** when a wall stops it |
| 2 | Zombie with pickaxe | Sapper | 2 | Digs through walls |
| 3 | Husk, Stray | Goon | 1, 1.5 | As zombie and skeleton |
| 4 | Zombie with cobblestone | **Builder** | 2 | Bridges gaps and trenches; climbs walls by pillaring |
| 5 | Witch | Goon | 4 | Throws potions |
| 6 | Skeleton on a pillar | **Sniper** | 4 | 8-block pillar 56–68 blocks out, shoots players up to 96 blocks away. Go and get it |

Night 1 is a warm-up: no block breakers, no snipers.
