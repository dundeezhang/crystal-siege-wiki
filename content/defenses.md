**Defenses last until something breaks them.** Spikes and traps no longer wear out, and turrets have no upkeep: only a mob or a nearby explosion destroys them (see [Explosions and defenses](#explosions-and-defenses)). **Defusers** (see [Mobs](mobs.md)) are stronger to make up for it.

In the real game these come from loot bags (see [Loot bags](loot-bags.md)). **Defense kits** in bags contain everything needed to use the defense at once: a gun turret comes with a Creative Accumulator, an Engineer's Hammer, a screwdriver, a lever and 48 bullets; a cannon with cannonballs and gunpowder. Operators can still use `/kit defenses` to test (Arrow Towers, Frost Golems and Open Modular Turrets aren't in it). Creative players are immune to damage, so test in survival.

**Watch for Jammers** (see [Mobs](mobs.md)): while one is alive, IE turrets, SecurityCraft sentries, Arrow Towers, Open Modular Turrets, pistons and dispensers (not droppers, for now) cut out at random (25% of the time with one, more with several). **Defusers** remove traps, mines, spikes, cobwebs, cactus, magma and TNT near them, and **Aquifers** put out fire and turn lava into cobblestone.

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

**Explosions** work like vanilla mob explosions for ordinary blocks: most are deleted and some drop as items. **Defense blocks from bag kits always drop** when a blast destroys them: IE gun and chemical turrets, SecurityCraft mines, claymores, Bouncing Betties and IMS, dispensers, Supplementaries cannons, bamboo spikes, Arrow Towers (with their arrows), Frost Golems, and Open Modular Turrets bases and turrets. Pick them up quickly: items on the ground are destroyed by the next explosion, fire or lava. **Loot bags on the ground can't be destroyed and never despawn.**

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
| Stopped by | Jammers (it cuts out about 25% of the time with one Jammer, more with several) | Hexers (its snowballs fizzle) | Jammers (cut out) | Jammers (cut out) | Jammers (cut out) |

For comparison: the tier-4 SecurityCraft **Sentry** does about 1.6 per second with a 20-block reach and needs no power or ammo, and one player with a stone sword does about 4.

**Where they work:** only between the crystal and the red spawn ring, and they only aim at siege mobs there. They never hurt players: Arrow Tower arrows and golem snowballs pass through players, villagers and the crystal; a turret shot that hits a player is used up and does no damage.

**Limits:** at most **4 machines at once**, Arrow Towers and Open Modular Turrets together (IE turrets and Sentries don't count), and **3 Frost Golems**. Arrow Towers and Frost Golems each need **4 blocks** to the nearest one of their kind. Placing one past the limit or too close is refused with a message; if more are standing, only the ones closest to the crystal work.

**Setting up an Open Modular Turret:** place the base, put the turret on top and the ammo in the base. A kit base comes **charged for about one night of shooting** and is already set to shoot mobs only. A base you break and place again isn't topped up again: recharge it with Immersive Engineering power. Upgrades and addons aren't available.

**Frost Golems** have 20 HP; rain, water and warm biomes don't hurt them. Pick one up with sneak + empty hand.

**Breaking:** a siege explosion right next to a tower, golem or turret destroys it and it drops (an Arrow Tower keeps its arrows). Mobs digging through your walls can dig out an Arrow Tower like any block (it's as hard as a dispenser) and a turret's base and turret (like iron blocks); use a pickaxe to move your own turret.

## Immersive Engineering

**Power basics:**

- Free power: Creative Accumulator (`capacitor_creative`).
- Wiring: right-click one connector with a coil, then the other. LV copper and MV electrum reach 16 blocks, HV steel reaches 32. Each LV connector passes 256 IF/t, MV 1,024, HV 4,096. Any block in a wire's path breaks it.
- Accumulators: hit a side with the Engineer's Hammer (blue = in, orange = out).
- Survival generators: Thermoelectric (hot and cold on opposite faces), Kinetic Dynamo (IE windmill or water wheel), Diesel Generator (4,096 IF/t). Turret kits from bags already include a Creative Accumulator.

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Gun Turret (`immersiveengineering:turret_gun`) | Fires any IE cartridge at hostile mobs it can see within 16 blocks | 64 IF/t idle, +32 firing; redstone; cartridges | Place (2 tall, you own it) → power → lever, or screwdriver to invert → load ammo → targets in GUI | Animals, Players and Neutrals off: turn on **Neutrals** if a modded mob is ignored. HE ammo breaks terrain. Hits players in the line of fire (unverified). Fire rate (unverified). | Soul sand or cobwebs 8–16 blocks out |
| Chemthrower Turret (`turret_chem`) | Sprays its fluid within 8 blocks; Ignite button lights flammables | As gun turret; 4,000 mB tank | As gun turret, fill with creosote, biodiesel or ethanol, toggle Ignite | Short range; fire spreads to wood; blazes, ghasts and bosses are fire-immune; fluid per shot (unverified) | Magma floor; water moat for cleanup |

## SecurityCraft

- **Ownership:** you own what you place. Most devices ignore their owner but **target other players**: set Targeting Mode to mobs only, or add an Allowlist Module, using the Universal Block Modifier.
- **Reinforced blocks** (`reinforced_*`) have effectively infinite blast resistance. Whether Improved Mobs diggers can break them is unverified. **This server sets `allow_breaking_non_owned_blocks = true`**, so any player can break them. Team ownership is off by default.
- **Mines** crater and start fires by default. Creative players don't trigger them. Wire Cutters defuse, flint and steel re-arms, the Mine Remote detonates.

| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Sentry (`securitycraft:sentry`) | Unlimited 2-damage bullets, ~20 blocks, line of sight; targets Monsters, flyers, slimes | Top of a block | Right-click to cycle to **Aggressive – hostile mobs only**; Speed Module optional | Low damage; non-Monster modded mobs ignored; fire interval (unverified) | On a pillar; tipped arrows in a passcode chest below |
| I.M.S. (`ims`) | Fires up to 4 homing Bouncing Betties (power 7) within 15 blocks | Bouncing Betties | Place, right-click with betties, set range with the Modifier | Uses up betties (regeneration unverified); craters | Behind a reinforced wall |
| Mine / Claymore / Bouncing Betty (`mine`, `claymore`, `bouncing_betty`) | Power 3 on step / 3.5, 1 s after something enters 5 blocks in front / 6, jumps then blasts | — | Place; face claymores outward | Craters, fire, hit non-owner players | Trapdoor funnel into a minefield |
| Electrified Iron Fence (`electrified_iron_fence`) | Unbreakable fence that hurts everyone but its owner | — | Place | Damage (unverified); not in bags | Behind bamboo spikes |

## Supplementaries

### Bamboo spikes

Spike kits from bags: **Bamboo spikes** ×8 (from Tier 1), **Poison spikes** ×6 (Poison for 9 s, from Tier 1) and **Harming spikes** ×4 (Harming II, from Tier 2).

- They **slow and hurt anything that walks on them, players too**, unless you sneak (or are in creative).
- Tipped spikes (poison, harming) **never run out**.
- **Undead siege mobs** (zombies, skeletons…) take Poison and Harming damage like living mobs, from spikes, potions or arrows. Other undead (and players) work as in vanilla.
- **Measured** on a caged siege zombie: plain spikes about 5 damage per second, poison spikes 5 plus the poison, harming spikes about 10.
- **Defusers** can remove them.
- Combo ideas: a spike strip in front of a wall, where mobs stop; under a choke point covered by an Arrow Tower or turret.

### Other Supplementaries items


| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Cannon (`supplementaries:cannon`) | Shoots anything: cannonballs, TNT, fire charges, bombs, potions | Gunpowder (1 per power level per shot) | Shift-click or Maneuver to aim with a trajectory preview; fire with flint and steel, a gunpowder trail or redstone (2 s fuse, 3 s cooldown) | Cannonballs and TNT damage your base | Turn Table to sweep; clock for fixed fire |
| Bomb / Blue Bomb (`bomb`, `bomb_blue`) | Contact blast, radius 2 / radius 3 + 5 fiery baby bombs | — | Throw, or fire from cannon or slingshot | Breaks only fragile blocks; blue bomb timing and dispenser use (unverified) | Into mobs held by soul sand |
| Spring Launcher (`spring_launcher`) | Powered: flings entities on it; also relaunches anything falling 5+ blocks onto it | Redstone | On a choke point, triggered by plate or tripwire | Moves entities only | Launch into lava or dripstone |

## Cross-mod gotchas

1. **Friendly fire:** bamboo spikes (unless you sneak), cannonballs, IE HE and Dragon's Breath ammo and bare IE wire all hurt players. Mines hurt non-owners.
2. **Owner and team settings:** SC devices target other players unless set to mobs only or given an Allowlist. IE turrets answer only to their owner. Reinforced blocks are breakable by anyone here (`allow_breaking_non_owned_blocks = true`).
3. **Self-griefing:** SC mines crater and burn; IE HE ammo breaks terrain; Supplementaries cannonballs break blocks.
4. **Modded mob classes:** Sentry and IMS target only Monster-type mobs (plus flyers for the Sentry); IE turrets need **Neutrals** on for non-Enemy mobs. Check each wave mob before trusting automation.
