---
title: Loot bags
nav_order: 9
---

# Loot bags
{: .no_toc }

**Bags are the only source of materials after the start.** Chud Nights pay Goon and Wave Bags by kills (section 3); waves pay their reward bags plus personal kill loot (below).

| Bag | Gear chance | Rarity odds C / U / R / E / M | Supply stacks | Amounts | Waystone | Gem | Spell item | Accessory | Defense part | Pity |
|---|---|---|---|---|---|---|---|---|---|---|
| Goon | 15% | 60 / 35 / 5 / 0 / 0 | food + 3 | ×1 | 2% | 3% | 5% | 2% | 15% | none |
| Wave | 65% | 25 / 45 / 25 / 5 / 0 | food + 5 | ×1.5 | 6% | 12% | 15% | 8% | 35% | **Rare+** on the 6th bag without one |
| Elite | 100% (+30% chance of a 2nd piece) | 0 / 15 / 55 / 27 / 3 | food + 7 | ×2 | 12% | 35% | 30% | 25% | 60% | **Epic+** on the 5th |
| Boss | 100% + a guaranteed 2nd piece | 0 / 0 / 40 / 52 / 8 | food + 9 | ×3 | 15% | 70% | 50% | 50% | 100% | **Mythic** on the 6th |

**Supply stacks** pick a category by these weights, then an item from it (higher bags unlock more):

| Category | Goon / Wave / Elite / Boss | Items |
|---|---|---|
| Food (always 1) | — | Bread, baked potatoes, apples, cooked meat; golden carrots from Elite, golden apples in Boss |
| Building | 30 / 22 / 15 / 10 | Cobblestone, stone, stone bricks, logs, planks, glass, wool, torches, ladders, chests, sand, gravel, dirt, clay; end stone, deepslate bricks and iron bars from Wave; obsidian from Elite |
| Metals | 20 / 22 / 22 / 25 | Iron, copper, gold, coal, redstone, lapis, quartz, amethyst; diamonds from Wave; netherite scrap from Elite |
| Mod parts | 10 / 16 / 20 / 20 | Andesite alloy, zinc, dried kelp, flax, rope, lead, aluminum, silver, nickel, coal coke, hemp, treated wood, copper wire; brass, steel, constantan, electrum, cast iron and bronze from Wave; more steel from Elite and Boss |
| Mob drops | 15 / 12 / 10 / 10 | String, bones, gunpowder, leather, feathers, slime, ender pearls, spider eyes, ink, glowstone, nether wart; blaze rods and phantom membrane from Wave; ghast tears from Elite |
| Farming | 12 / 8 / 5 / 5 | Seeds, carrots, potatoes, saplings, sugar cane, bone meal, pumpkin and melon seeds, bamboo, kelp, buckets, cow / sheep / chicken spawn eggs |
| Ammo | 8 / 12 / 15 / 15 | Arrows, Casull bullets, powder charges, solid shot, cannonballs, fireworks, fire charges; buckshot, TNT and HE shells from Wave; HE bullets from Elite |
| Enchanting | 5 / 8 / 13 / 15 | XP bottles, books, lapis, gem dust, scrap metal, arcane essence, blaze powder; timeworn fabric and socketing sigils from Wave; crystal shards and enhancement sigils from Elite; godforged pearls in Boss |

**What else is inside:**

- **Gear:** an Apotheosis affix item at the rolled rarity, on a base that matches the rarity (see Weapons).
- **Gem:** a random Apotheosis gem.
- **Spell item:** an Iron's ink, upgrade orb or spellbook.
- **Accessory:** a random Artifacts or Relics item.
- **Defense part:** traps, mines and bombs at Goon; claymores, cannons, shells at Wave; Sentry, IMS, Protecto at Elite; IE turrets, Tesla Coil or a cannon mount at Boss.
- **Emeralds:** none (they're kept for the planned team currency).

**Testing drop rates:** `/bag give <goon|wave|elite|boss> [count] [players]`, `/bag open <tier> [count]`, `/bag sim <tier> <bags>` (up to 100,000, no items), `/bag odds <tier>`, `/bag pity [reset]`, `/bag meters`.

**Pity:**

- It counts bags of that tier opened since your last pull at or above the pity rarity.
- When it triggers, the main gear piece is forced up to that rarity.
- Pity is per player and survives death.

**Opening a bag:**

1. **Right-click** a bag. It is used up and plays a ~1 s reel of flashing rarities on the action bar.
2. The items go to your inventory; anything that doesn't fit drops at your feet.
3. Chat lists everything, with your pity counter, and the action bar shows the best rarity.
4. Epic pulls get a level-up sound. A **Mythic** pull plays a toast sound and totem particles and **announces it to the whole server**.

**Test commands:**

- `/bag give <tier> [count] [players]`
- `/bag open <tier> [count]`: instant, needs no item, and uses your real pity. With a count of 1 it plays the reel.
- `/bag sim <tier> <bags>`: simulates up to 100,000 bags. Gives no items and doesn't touch your pity.
- `/bag odds <tier>`
- `/bag pity [reset]`

**Campaign and test waves pay personal kill loot:**

Nothing drops on the ground, so there is no racing for pickups and lava, saws or hoppers can't destroy bags. Kills by traps and turrets count the same as player kills.

1. Every wave-mob death adds its drop chance to the wave's loot pot:

   | Role killed | Adds to the pot |
   |---|---|
   | Goon | 3% of a Goon Bag |
   | Sapper, Bomber | 8% of a Goon Bag |
   | Sniper, Caster | 30% of a Wave Bag |
   | Brute, Siege flyer, Hunter flyer | 12% of a Wave Bag |

2. At the end of the wave each participant's personal **loot meter** fills by *pot ÷ number of participants*. A full meter pays a bag. The fill line is random between 50% and 150%, so a bag can come early or late, but never more than 1.5 bags' worth late, and leftover progress carries to the next wave (it is never lost).
3. **Bosses:** every participant gets **one bag per boss kill**. The top bag (Elite for the Siege Ram and Invoker, Boss for the Netherite Monstrosity) comes up for exactly **one kill in N** per player (N = participants), in a random order; the other kills give a bag two tiers lower (Goon, or Wave for the Monstrosity). Solo, the top bag is guaranteed every time.
4. To pay for those extra boss bags, that wave's kill loot is trimmed so each player's total stays the same as their fair share of the old shared drops (e.g. wave 5 with 4 players: kill loot ×0.60).
5. `/bag meters` shows your meters. Luck (potions, Apotheosis world tiers) does **not** change how many bags you get, only what's inside them.

**Why:** with 4 players, the old shared drops gave each player the same average loot but a ±25-point spread, and 5% of players saw no boss bag in 10 runs. The personal meters keep the same average (within 1% at 1–4 players in a 10-run simulation) with a ±3–7 spread and every player getting their boss bags.
