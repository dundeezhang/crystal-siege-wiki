---
title: Defenses
nav_order: 7
---

# Defenses
{: .no_toc }

**Barbed wire wears out:** every half second a siege mob spends touching wire wears it by 1, shown as breaking cracks. At full wear the wire is destroyed with **no drop** and can't be repaired. Ivy wire lasts 40, iron 60, Immersive Engineering razor wire 100 (≈20 / 30 / 50 mob-seconds). Since wire also hurts the mobs, a block usually takes several mobs to wear out.

`/kit defenses` holds almost everything here. **Not in the kit** (take from the creative tabs or EMI): SecurityCraft's Universal Block Modifier, Trophy System and Wire Cutters, and IE's Engineer's Screwdriver. **Test damage in survival against real wave mobs**; creative players are immune.

## Immersive Engineering

**Power basics:**

- Free power: Creative Accumulator (`capacitor_creative`).
- Wiring: right-click one connector with a coil, then the other. LV copper and MV electrum reach 16 blocks, HV steel reaches 32. Each LV connector passes 256 IF/t, MV 1,024, HV 4,096. Any block in a wire's path breaks it.
- Accumulators: hit a side with the Engineer's Hammer (blue = in, orange = out).
- Survival generators: Thermoelectric (hot and cold on opposite faces), Kinetic Dynamo (IE windmill or water wheel only), Diesel Generator (4,096 IF/t).

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Gun Turret (`immersiveengineering:turret_gun`) | Fires any IE cartridge at hostile mobs it can see within 16 blocks | 64 IF/t idle, +32 firing; redstone; cartridges | Place (2 tall, you own it) → power → lever, or screwdriver to invert → load ammo → targets in GUI | Animals, Players and Neutrals off: turn on **Neutrals** if a modded mob is ignored. HE ammo breaks terrain. Hits players in the line of fire (unverified). Fire rate (unverified). | Soul sand or cobwebs 8–16 blocks out |
| Chemthrower Turret (`turret_chem`) | Sprays its fluid within 8 blocks; Ignite button lights flammables | As gun turret; 4,000 mB tank | As gun turret, fill with creosote, biodiesel or ethanol, toggle Ignite | Short range; fire spreads to wood; blazes, ghasts and bosses are fire-immune; fluid per shot (unverified) | Magma floor; water moat for cleanup |
| Tesla Coil (`tesla_coil`) | Every ~1.6 s shocks one random living thing within 6 blocks (3 low power): 6 damage + Stunned (no teleporting) | 256 IF/t idle + 512 per shock: **MV or better**; redstone | Place → wire MV or Creative Accumulator → redstone on (sneak-screwdriver while off for low power) | **Hits you, friends and pets**; no owner check. Faraday suit only stops low power. | Cobweb ring or 1-wide corridor inside its radius |
| Razor Wire (`razor_wire`) | Slows to 1/5 speed, cuts for 1.5 (less vs boots/leggings); +2 per shock when electrified | Optional LV wire | Place like a fence (stacks); optionally wire from a powered LV connector | Hurts players; remove only with the Wirecutter | In front of a ditch so mobs queue for turrets |

## SecurityCraft

- **Ownership:** you own what you place. Most devices ignore their owner but **target other players**: set Targeting Mode to mobs only, or add an Allowlist Module, using the Universal Block Modifier.
- **Reinforced blocks** (`reinforced_*`) have effectively infinite blast resistance. Whether Improved Mobs diggers can break them is unverified. **This server sets `allow_breaking_non_owned_blocks = true`**, so any player can break them. Team ownership is off by default.
- **Mines** crater and start fires by default. Creative players don't trigger them. Wire Cutters defuse, flint and steel re-arms, the Mine Remote detonates.

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Sentry (`securitycraft:sentry`) | Unlimited 2-damage bullets, ~20 blocks, line of sight; targets Monsters, flyers, slimes | Top of a block | Right-click to cycle to **Aggressive – hostile mobs only**; Speed Module optional | Low damage; non-Monster modded mobs ignored; fire interval (unverified) | On a pillar; tipped arrows in a passcode chest below |
| I.M.S. (`ims`) | Fires up to 4 homing Bouncing Betties (power 7) within 15 blocks | Bouncing Betties | Place, right-click with betties, set range with the Modifier | Uses up betties (regeneration unverified); craters | Behind a reinforced wall |
| Mine / Claymore / Bouncing Betty (`mine`, `claymore`, `bouncing_betty`) | Power 3 on step / 3.5, 1 s after something enters 5 blocks in front / 6, jumps then blasts | — | Place; face claymores outward | Craters, fire, hit non-owner players | Trapdoor funnel into a minefield |
| Track Mine (`track_mine`) | Power 6, **only when a minecart rolls over it** | Rails, cart | Rail loop with a detector or powered rail | Mobs walking on it do nothing | Manual "nuke" button |
| Block mines (`stone_mine`, `cobblestone_mine`, …) | Power 5 when a non-owner walks into or mines it | — | Hide them in the outer wall | Blows up that wall section | **Anti-sapper** |
| Cage Trap (`cage_trap`) | Cages whoever touches it in reinforced bars | Modifier | Set **Capture mobs: true** (default traps players only) | Creative excluded; re-arming (unverified) | Cage a brute, drop lava or anvils |
| Laser Block (`laser_block`) | Two blocks ≤5 apart form a beam; Harming Module 10 damage, Redstone Module emits a signal | Matching modules on both | Place facing each other, add modules | Hits non-owner players | Signal fires dispensers, trapdoors, CBC |
| Protecto (`protecto`) | Lightning on living things within 10 blocks every 10 s | Rain or snow, open sky | Place outdoors, `/weather rain` | Hits non-owner survival players; may charge creepers (unverified) | Stone ground, water nearby |
| Electrified Iron Fence (`electrified_iron_fence`) | Unbreakable fence that hurts everyone but its owner | — | Place | Damage (unverified) | Behind razor wire |
| Trophy System (`trophy_system`) | Shoots down arrows and fireballs after 0.5 s | — | Near the crystal | Range (unverified); not in the kit | **Counter to snipers, blazes, ghasts** |

## Create

**Kinetic basics:** Creative Motor (up to 256 RPM), Hand Crank, Water Wheel (8 RPM), Windmill Bearing (8+ sails). Shafts, cogs and gearboxes carry rotation; a large cog driving a small one doubles RPM. Stress per RPM: saw, drill, deployer 4 su; fan 2; each crushing wheel 8. Over capacity, the whole network stops (check with Goggles or a Stressometer).

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Saw / Drill (`create:mechanical_saw`, `mechanical_drill`) | Damages anything in the block in front: 1 at 8 RPM, 3.5 at 32, 5 at 64, 8 at 128, 10 at 256 | Rotation | Face the kill spot, motor at 256 RPM | Hurts players; drill breaks blocks; ~1 hit per 10 ticks; XP from machine kills (unverified) | Water stream onto upward saws |
| Deployer with weapon (`deployer`) | Swings its held item 2 blocks ahead | Rotation | Right-click a sword in → **wrench to Punch mode** (default Use won't attack) → power | Redstone stops it; creepers ignore it; enchantments (unverified) | Soul-sand holding cell |
| Encased Fan (`encased_fan`) | Pushes or pulls up to 20 blocks; through lava: fire 10 s + 4 damage; fire: 2 damage; soul fire: Blindness + Slowness | Rotation | Direction sets push or pull; put the block in the airflow | Creative exempt; fire-immune mobs ignore burning | Blow mobs off a cliff into magma |
| Crushing Wheels (`crushing_wheel`) | 4 damage, repeatedly, to anything dropped into the gap | Two wheels spinning inward; heavy stress | Space as in Ponder, feed from the top | Creative exempt; drops may get crushed | Trapdoor drop or water elevator |

## Create Big Cannons

1. **Build** a straight line: end → chamber(s) → barrel(s), open end forward. Survival-placed pieces don't connect (except log and wrought iron): weld them or use the Cannon Crafting Wand.
2. **Mount** it on a `cannon_mount`. The Fixed Cannon Mount is aimed by hand; the Carriage can't be automated.
3. **Load before assembling:** propellant first, then the projectile, with a Cannon Loader + Ram Head or the Ram Rod. A Quick-Firing breech takes projectile first, then propellant, through its side. **Cast iron:** about 1 Powder Charge per barrel, safe up to 2; too few jams, too many bursts. Other materials' limits (unverified).
4. **Assemble** with redstone on the hammer face, **aim** with rotation into the mount (which face is yaw or pitch: unverified, see Ponder), **fire** with redstone into the lit face. Cut the assemble signal to reload.
5. **Autocannon:** breech + barrels (max 3 cast iron, 5 bronze, 7 steel), fed from an `autocannon_ammo_container` (the creative one never runs out). Stronger redstone fires faster.

| Shell (id) | Damage | Use |
|---|---|---|
| `solid_shot` / `ap_shot` | 30 / 50, ignore armor | AP shot for **tank bosses** |
| `he_shell` | 30 + a blast stronger than TNT | Big craters |
| `shrapnel_shell` | 50 fragments × 8 (timed or proximity fuze) | **Hordes** |
| `bag_of_grapeshot` | 25 pellets × 15 | Close range |
| `machine_gun_round` / `ap_autocannon_round` / `flak_autocannon_round` | 8 / 14 / 10 + 15 × 6 | Flak for **flyers** |

No auto-targeting: pre-aim a kill zone and fire it from an SC laser's redstone.

## Simply Traps

All hit every 2 ticks (~2 hits/s after hurt-immunity), are reduced by armor, **hurt players**, and can be waterlogged.

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Spike Trap (`simply_traps:spike_trap`) | 2 damage | — | Floor, wall or ceiling | Hurts players | Under pointed dripstone |
| Barbed Wire, iron / ivy (`circular_barbed_wire_iron`, `_ivy`) | 2 / 1 damage | — | Place | **Wears out** (60 / 40) and breaks with no drop; slows mobs? (unverified) | Behind a magma strip |
| Stake / Stake Wall (`stake`, `stake_wall`) | 1 damage | — | Place | Slows mobs? (unverified) | Line a ditch |
| Slime Trap (`slime_trap`) | Holds like a cobweb, no damage | — | In front of turrets or saws | — | Pair with saws |
| Grass Trap (`grass_trap`) | Fake grass; vanishes 5 ticks after something steps on it | — | Over a 2+ deep pit | Single use | Pit of spikes, lava or crushers |

## Supplementaries

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Cannon (`supplementaries:cannon`) | Shoots anything: cannonballs, TNT, fire charges, bombs, potions | Gunpowder (1 per power level per shot) | Shift-click or Maneuver to aim with a trajectory preview; fire with flint and steel, a gunpowder trail or redstone (2 s fuse, 3 s cooldown) | Cannonballs and TNT damage your base | Turn Table to sweep; clock for fixed fire |
| Bomb / Blue Bomb (`bomb`, `bomb_blue`) | Contact blast, radius 2 / radius 3 + 5 fiery baby bombs | — | Throw, or fire from cannon or slingshot | Breaks only fragile blocks; blue bomb timing and dispenser use (unverified) | Into mobs held by soul sand |
| Spring Launcher (`spring_launcher`) | Powered: flings entities on it; also relaunches anything falling 5+ blocks onto it | Redstone | On a choke point, triggered by plate, tripwire or SC laser | Moves entities only | Launch into lava or dripstone |

## Cross-mod gotchas

1. **Friendly fire:** Tesla Coil, saws and drills, Simply Traps, razor wire, CBC blasts, cannonballs, IE HE and Dragon's Breath ammo and bare IE wire all hurt players. Mines, lasers and Protecto hurt non-owners.
2. **Owner and team settings:** SC devices target other players unless set to mobs only or given an Allowlist. IE turrets answer only to their owner. Reinforced blocks are breakable by anyone here (`allow_breaking_non_owned_blocks = true`).
3. **Self-griefing:** SC mines crater and burn; **CBC defaults to `ALL_DAMAGE` block damage**; IE HE ammo breaks terrain.
4. **Power doesn't cross mods:** the IE Kinetic Dynamo **does not take Create rotation**.
5. **Modded mob classes:** Sentry and IMS target only Monster-type mobs (plus flyers for the Sentry); IE turrets need **Neutrals** on for non-Enemy mobs. Check each wave mob before trusting automation.
