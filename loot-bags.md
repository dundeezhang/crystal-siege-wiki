---
title: Loot bags
nav_order: 8
---

# Loot bags
{: .no_toc }

| Bag | Gear chance | Rarity odds C / U / R / E / M | Material rolls | Gem | Spell item | Accessory | Defense part | Pity |
|---|---|---|---|---|---|---|---|---|
| Goon | 15% | 60 / 35 / 5 / 0 / 0 | 2 | 3% | 5% | 2% | 15% | none |
| Wave | 65% | 25 / 45 / 25 / 5 / 0 | 3 | 12% | 15% | 8% | 35% | **Rare+** on the 6th bag without one |
| Elite | 100% (+30% chance of a 2nd piece) | 0 / 15 / 55 / 27 / 3 | 4 | 35% | 30% | 25% | 60% | **Epic+** on the 5th |
| Boss | 100% + a guaranteed 2nd piece | 0 / 0 / 40 / 52 / 8 | 5 | 70% | 50% | 50% | 100% | **Mythic** on the 6th |

**What's inside:**

- **Gear** is a random Apotheosis affix item at the rolled rarity, built for your world tier.
- **Gem:** a random Apotheosis gem.
- **Spell item:** an Iron's ink (common to legendary), an upgrade orb, or a copper/iron/gold/diamond spellbook.
- **Accessory:** a random Artifacts or Relics item.
- **Defense part:** from the tier's pool:
  - Goon: Simply Traps parts, mines, bombs, razor wire, solid shot.
  - Wave (e.g.): claymores, bouncing betties, cage trap, Supplementaries cannon, HE and shrapnel shells, powder charges, Casull ammo.
  - Elite (e.g.): Sentry, IMS, Protecto, Supplementaries cannon, HE shells, grapeshot, IE HE and buckshot ammo.
  - Boss: IE gun turret, chemthrower turret, Tesla Coil, 2 Sentries, or a cannon mount.
- **Materials** scale by tier: iron and Create alloys at Goon, up to netherite, totems and nether stars at Boss.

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

**Kill loot during a wave is personal:**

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
