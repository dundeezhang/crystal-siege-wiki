**Defenses last until something breaks them.** Barbed wire and traps no longer wear out, and turrets have no upkeep: only a mob or a nearby explosion destroys them (see [Explosions and defenses](#explosions-and-defenses)). **Defusers** (see [Mobs](mobs.md)) are stronger to make up for it.

In the real game these come from loot bags (see [Loot bags](loot-bags.md)). **Defense kits** in bags contain everything needed to use the defense at once: a gun turret comes with a Creative Accumulator, an Engineer's Hammer, a screwdriver, a lever and 48 bullets; a cannon with cannonballs and gunpowder. Operators can still use `/kit defenses` to test. Creative players are immune to damage, so test in survival.

**Watch for Jammers** (see [Mobs](mobs.md)): while one is alive, IE turrets and tesla coils, SecurityCraft sentries, pistons, dispensers and droppers cut out at random (25% of the time with one, more with several). **Defusers** remove traps, mines, wire, spikes, cobwebs, cactus, magma and TNT near them, and **Aquifers** put out fire and turn lava into cobblestone.

## Siege hardness

Each wall material has a **siege hardness**: how long miners take to dig it and how well it stands up to explosions. Siege mobs (miners, wreckers, builders) and explosions use these numbers; your own mining speed is unchanged. There is one block per tier, so a wall is easy to read at a glance:

| Tier | Block | Siege hardness | Miner dig time | Survives an explosion |
|---|---|---|---|---|
| 1 | Dirt | 0.5 | under 1 s | never |
| 2 | Oak (planks and logs) | 2 | ≈ 3 s | never |
| 3 | Cobblestone | 3 | ≈ 4.5 s | never |
| 4 | Stone bricks | 4.5 | ≈ 7 s | 20% |
| 5 | **Deepslate bricks** (new) | 7 | ≈ 10.5 s | 50% |
| 6 | **IE concrete** (new) | 11 | ≈ 16.5 s | 75% |
| 7 | Obsidian | 50 | Elite miners only | always, except the 2-block core of an elite bomber's blast |

Other blocks:

- Stairs, slabs and walls count as their material wherever they're placed.
- Oak doors, fences, logs and ladders count as oak.
- Natural stone counts as stone bricks.
- Any other block uses its normal hardness.

**Explosions** work like vanilla mob explosions for ordinary blocks: most are deleted and some drop as items. **Defense blocks from bag kits always drop** when a blast destroys them: IE gun and chemical turrets, tesla coils, SecurityCraft mines, claymores, Bouncing Betties and IMS, dispensers, Supplementaries cannons, barbed and razor wire, spike traps and stakes, Arrow Towers (with their arrows), Frost Golems, and Open Modular Turrets bases and turrets. Pick them up quickly: items on the ground are destroyed by the next explosion, fire or lava. **Loot bags on the ground can't be destroyed and never despawn.**

**Repairs:** Fill Balls patch craters and tunnels during the day, and Blueprints drop a finished wall or tower in one click (see [Loot bags](loot-bags.md#building-items)).

### Explosions and defenses

A creeper, demoman or ghast blast **wrecks every defense within its reach**, and any defense standing on or attached to a block the blast blows away. Wrecked defenses always drop. Grab them before the next blast or fire gets them.

| Blast | Wrecks defenses within |
|---|---|
| Creeper | about 2 blocks |
| Elite creeper | about 4 blocks |
| Demoman | about 1.5 blocks |
| Elite demoman | about 2.5 blocks |
| Ghast fireball | under 1 block (a direct hit) |
| Elite ghast fireball | about 2 blocks |

## Turrets and towers

Early defenses that fire on their own, from bag kits only. They can't be crafted.

| | Arrow Tower | Frost Golem | Disposable turret | Potato cannon | Crossbow turret |
|---|---|---|---|---|---|
| Kit (first tier) | Tier 1: 1 tower + 64 arrows | Tier 2: 2 golems | Tier 2: base, turret, 64 cobblestone | Tier 3: base, cannon, 64 potatoes | Tier 4: base, turret, 48 bolts |
| Range | 14 blocks | 10 blocks | 10 blocks | 15 blocks | 15 blocks |
| Attack | 1 arrow every 2.5 s at the nearest siege mob it can see, 4 damage | 1 snowball every 1 s: 1 damage + Slowness II for 2 s | Throws cobblestone | Fires potatoes | Fires bolts (not arrows) |
| Damage per second (measured) | about 1 | about 0.5–0.8 (mainly slows) | about 1.2 | about 1.4 | about 1.6 |
| Ammo | Any arrows, loaded into it (tipped and spectral arrows fire as plain arrows); 64 arrows ≈ 160 s of shooting, so bring more | None | Cobblestone or planks in the base | Potatoes in the base | Bolts in the base |
| Stopped by | Jammers (it cuts out, about 72% of the time with one Jammer) | Hexers (its snowballs fizzle) | Jammers (cut out) | Jammers (cut out) | Jammers (cut out) |

For comparison: the tier-4 SecurityCraft **Sentry** does about 1.6 per second with a 20-block reach and needs no power or ammo, and one player with a stone sword does about 4.

**Where they work:** only between the crystal and the red spawn ring, and they only aim at siege mobs there. They never hurt players: Arrow Tower arrows and golem snowballs pass through players, villagers and the crystal; a turret shot that hits a player is used up and does no damage.

**Limits:** at most **4 machines at once**, Arrow Towers and turrets together, and **3 Frost Golems**. Each needs **4 blocks** to the nearest one of its kind. Placing one past the limit or too close is refused with a message; if more are standing, only the ones closest to the crystal work.

**Setting up an Open Modular Turret:** place the base, put the turret on top and the ammo in the base. A kit base comes **charged for about one night of shooting** and is already set to shoot mobs only. A base you break and place again keeps no free charge: recharge it with Immersive Engineering power. Upgrades and addons aren't available.

**Frost Golems** have 20 HP; rain, water and warm biomes don't hurt them. Pick one up with sneak + empty hand.

**Breaking:** a siege explosion right next to a tower, golem or turret destroys it and it drops (an Arrow Tower keeps its arrows). Mobs digging through your walls can dig out an Arrow Tower like any block (it's as hard as a dispenser) and a turret's base and turret (like iron blocks); use a pickaxe to move your own turret.

## Immersive Engineering

**Power basics:**

- Free power: Creative Accumulator (`capacitor_creative`).
- Wiring: right-click one connector with a coil, then the other. LV copper and MV electrum reach 16 blocks, HV steel reaches 32. Each LV connector passes 256 IF/t, MV 1,024, HV 4,096. Any block in a wire's path breaks it.
- Accumulators: hit a side with the Engineer's Hammer (blue = in, orange = out).
- Survival generators: Thermoelectric (hot and cold on opposite faces), Kinetic Dynamo (IE windmill or water wheel), Diesel Generator (4,096 IF/t). Turret and tesla kits from bags already include a Creative Accumulator.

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
| Block mines (`stone_mine`, `cobblestone_mine`, …) | Power 5 when a non-owner walks into or mines it | — | Hide them in the outer wall | Blows up that wall section | **Anti-miner** |
| Cage Trap (`cage_trap`) | Cages whoever touches it in reinforced bars | Modifier | Set **Capture mobs: true** (default traps players only) | Creative excluded; re-arming (unverified) | Cage a brute, drop lava or anvils |
| Laser Block (`laser_block`) | Two blocks ≤5 apart form a beam; Harming Module 10 damage, Redstone Module emits a signal | Matching modules on both | Place facing each other, add modules | Hits non-owner players | Signal fires dispensers and trapdoors |
| Protecto (`protecto`) | Lightning on living things within 10 blocks every 10 s | Rain or snow, open sky | Place outdoors, `/weather rain` | Hits non-owner survival players; may charge creepers (unverified) | Stone ground, water nearby |
| Electrified Iron Fence (`electrified_iron_fence`) | Unbreakable fence that hurts everyone but its owner | — | Place | Damage (unverified) | Behind razor wire |
| Trophy System (`trophy_system`) | Shoots down arrows and fireballs after 0.5 s | — | Near the crystal | Range (unverified); not in the kit | **Counter to snipers, blazes, ghasts** |

## Simply Traps

All hit every 2 ticks (~2 hits/s after hurt-immunity), are reduced by armor, **hurt players**, and can be waterlogged.

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Spike Trap (`simply_traps:spike_trap`) | 2 damage | — | Floor, wall or ceiling | Hurts players | Under pointed dripstone |
| Barbed Wire, iron / ivy (`circular_barbed_wire_iron`, `_ivy`) | 2 / 1 damage | — | Place | Slows mobs? (unverified) | Behind a magma strip |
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

1. **Friendly fire:** Tesla Coil, Simply Traps, razor wire, cannonballs, IE HE and Dragon's Breath ammo and bare IE wire all hurt players. Mines, lasers and Protecto hurt non-owners.
2. **Owner and team settings:** SC devices target other players unless set to mobs only or given an Allowlist. IE turrets answer only to their owner. Reinforced blocks are breakable by anyone here (`allow_breaking_non_owned_blocks = true`).
3. **Self-griefing:** SC mines crater and burn; IE HE ammo breaks terrain; Supplementaries cannonballs break blocks.
4. **Modded mob classes:** Sentry and IMS target only Monster-type mobs (plus flyers for the Sentry); IE turrets need **Neutrals** on for non-Enemy mobs. Check each wave mob before trusting automation.
