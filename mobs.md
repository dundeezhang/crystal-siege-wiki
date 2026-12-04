---
title: Mob roster
nav_order: 6
---

# Mob roster
{: .no_toc }

**Roles** (our code decides what each mob targets):

- **Everyone fights back:** Chud Night, wave and test mobs that are hit by a player chase that player for 5 s while within 16 blocks, then return to the crystal.
- **Goon:** walks at the crystal; can't dig. 15% of goon zombies are babies (fit through half-block gaps).
- **Sapper:** zombie named "Sapper" with an iron pickaxe: an Improved Mobs digger. It can dig only the whitelisted blocks: cobblestone, stone, stone bricks, planks, logs, glass and glass panes, fence gates, wooden doors, wool and end stone. Other blocks (bricks, deepslate, obsidian, concrete…) stop it. Creeper blasts and bosses break blocks too, and builders place them.
- **Bomber:** creeper walking at the crystal. It goes for any player within 5 blocks it can see, and when a wall has stopped it for 2 s it ignites against the wall (**wall breaker**).
- **Builder:** zombie named "Builder" with cobblestone. When stuck it bridges a gap or trench ahead, or pillars up a wall in front of it (up to 32 blocks each).
- **Brute:** vindicator or ravager walking at the crystal.
- **Siege flyer:** blaze or ghast spawned 14 blocks up (ghasts 22), attacking the crystal over your walls.
- **Sniper:** in waves it spawns ~52 blocks out on a **6-high mossy cobblestone pillar**; on Chud Nights 56–68 blocks out on an **8-high** pillar. It never moves. **1 s audible draw, then a shot every 4 s** at the nearest survival or adventure player it can see within **96 blocks**, else the crystal. It needs line of sight, so a roof or wall hiding the crystal from the pillars stops crystal shots.
- **Hunter flyer / Caster:** hunt the nearest survival or adventure player within 64 blocks, else the crystal.
- **Boss:** walks at the crystal but keeps a player target once it has one. Every participant gets a bag for each boss kill (section 8).

**HP** is the base default. Chud Night mobs get +15% HP and +10% damage per 1.0 difficulty above 1 (section 3). Improved Mobs adds gear with its own slowly rising difficulty (everything except Cataclysm mobs), and Apotheosis World Tiers add armor (section 7).

| Mob (id) | Wave role | HP | Abilities | Best counter: automation / player |
|---|---|---|---|---|
| `minecraft:zombie` | Goon, Sapper | 20 | Melee 4.5 on Hard. Sappers dig. | Razor wire + gun turret, Tesla, saws / sweeping melee. Hide block mines in the wall for sappers. |
| `minecraft:husk` | Goon | 20 | Melee applies Hunger. Doesn't burn in daylight. | As zombie / keep food handy |
| `minecraft:skeleton` | Goon (W1), Sniper | 20 | Bow. Sniper version: see above. | Trophy System (range unverified) / go out in survival and kill the sniper; it can't dodge. |
| `minecraft:stray` | Sniper | 20 | Arrows give Slowness for 30 s. | As skeleton / milk |
| `minecraft:pillager` | Sniper | 24 | Crossbow; the draw sounds like crossbow loading. | Roof or wall to break line of sight / railgun, CBC, or hunt it |
| `minecraft:creeper` | Bomber | 20 | Explosion power 3; breaks blocks. | Kill at range: sentry, gun turret, claymore lane / bow, railgun |
| `minecraft:vindicator` | Brute | 24 | Axe hits 19.5 on Hard and disables shields for 5 s. | Razor wire + Tesla, turrets / don't shield-tank it |
| `minecraft:ravager` | Brute | 100 | Bite 18 on Hard, roar knockback, 70% knockback resistance. Breaks leaves. | AP cartridges, CBC AP shot / shield the bite (it may get stunned), then punish |
| `minecraft:phantom` | Hunter flyer | 20 | Dives at players. | Sentry or gun turret with sky view / bow, roof |
| `minecraft:vex` | Hunter flyer | 14 | Flies **through walls**. | Tesla Coil / sweeping melee |
| `minecraft:blaze` | Siege flyer | 20 | Fireball volleys; immune to fire. | Sentry, turret with AP or Casull ammo (not fire) / snowballs, water |
| `minecraft:ghast` | Siege flyer | 10 | Fireballs from up to 64 blocks. They blow holes in walls (unverified, general knowledge). | Trophy System, flak autocannon / one arrow or railgun shot; deflect fireballs |
| `irons_spellbooks:pyromancer` | Caster | 60 | Firebolt, Fire Breath, Blaze Storm, Burning Dash, Magma Bomb | Gun turret / Fireward Ring, fire resistance, close the gap |
| `irons_spellbooks:cryomancer` | Caster | 60 | Ice spells, Counterspell (cancels your spells), Frost Step, summons a polar bear | Bullets and other non-magic damage / Frostward Ring |
| Siege Ram (`minecraft:ravager`) | Boss (W3) | **300** | Ravager attacks; **full knockback resistance**. Charges the crystal. | Focused fire: CBC AP shot, AP cartridges, IMS / burst melee |
| `illagerinvasion:invoker` | Boss (W4) | **250** | **Immune to magic.** **Projectiles can't hurt it while its shield is up**, and they may break the shield. Fangs, 6-block knockback, teleports, summons 4 Surrendered. Its melee blinds. | Explosions, cannons, Tesla for the Surrendered / **melee** |
| `cataclysm:netherite_monstrosity` | Boss (W5) | **600** | **Our fair AI:** a flame ring telegraph for **1.5 s** (it turns to soul fire just before impact), then a slam for **8 damage** to everything inside, then a **1.5 s punish window**. Targets the nearest survival player within 48 blocks, else the crystal. Armor 12. Cataclysm caps damage at 25 per hit. | Many small hits beat one big hit / leave the ring, punish the recovery |

**Testing mobs:** spawn eggs make ordinary mobs that ignore the crystal (its target is hidden). Use the **debug book** (`/cs book`) or `/cs preset <name>` instead: they spawn every mob above with its real Chud Night or wave AI (see Commands). Every other modded mob (266 in total) can still be spawned with `/pt eggs <mod>` or viewed with `/pt showcase <mod>`.
