**Defenses last until something breaks them.** Spikes and traps no longer wear out, and turrets have no upkeep: only a mob or a nearby explosion destroys them (see [Explosions and defenses](#explosions-and-defenses)). **Defusers** (see [Mobs](mobs.md)) are stronger to make up for it.

In the real game these come from loot bags (see [Loot bags](loot-bags.md)). **Defense kits** in bags contain everything needed to use the defense at once: a gun turret comes with a Creative Accumulator, an Engineer's Hammer, a screwdriver, a lever and 48 bullets; a cannon with cannonballs and gunpowder. Operators can still use `/kit defenses` to test (Open Modular Turrets aren't in it). Creative players are immune to damage, so test in survival.

**Watch for Jammers** (see [Mobs](mobs.md)): while one is alive, IE turrets, Open Modular Turrets, pistons, dispensers and droppers cut out at random (25% of the time with one, more with several). **Defusers** remove traps, spikes, cobwebs, cactus, magma and TNT near them, and **Aquifers** put out fire and turn lava into cobblestone.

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

**Explosions** work like vanilla mob explosions for ordinary blocks: most are deleted and some drop as items. Mob blasts and your own explosives (TNT, bombs, cannons, IE high-explosive cartridges) **always break blocks**, whatever the server's mob griefing setting. **Fire goes out like normal fire** after a few seconds (it never burns forever). **Defense blocks from bag kits always drop** when a blast destroys them: IE gun and chemical turrets, dispensers, Supplementaries cannons, bamboo spikes, and Open Modular Turrets bases and turrets. Pick them up quickly: items on the ground are destroyed by the next explosion, fire or lava. **Loot bags on the ground can't be destroyed and never despawn.**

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

## Turrets

Defenses that fire on their own (Open Modular Turrets), from bag kits only. They can't be crafted. The Arrow Tower and Frost Golem are gone: a placed Arrow Tower is now a plain dispenser, and placed Frost Golems disappear.

| | Disposable turret | Potato cannon | Crossbow turret |
|---|---|---|---|
| Kit (first tier) | Tier 1: base, turret, 64 cobblestone | Tier 3: base, cannon, 64 potatoes | Tier 4: base, turret, 48 bolts; or the **Turret pair**: 2 bases, 2 turrets, 96 bolts |
| Range | 10 blocks | 15 blocks | 15 blocks |
| Attack | Throws cobblestone | Fires potatoes | Fires bolts (not arrows) |
| Damage per second (measured) | about 1.2 | about 1.4 | about 1.6 |
| Ammo | Cobblestone or planks in the base | Potatoes in the base | Bolts in the base |
| Stopped by | Jammers (it cuts out about 25% of the time with one Jammer, more with several) | Jammers (cut out) | Jammers (cut out) |

For comparison, one player with a stone sword does about 4.

**Where they work:** only between the crystal and the red spawn ring, and they only aim at siege mobs there, including mobs that other siege mobs make (split skeletons, summons). They never hurt players: a turret shot that hits a player is used up and does no damage.

**No limit:** every turret between the crystal and the red spawn ring fires, however many you place (the old limit was 4 machines). The limit is what your bags give you.

**Setting up an Open Modular Turret:** place the base, put the turret on top and the ammo in the base. A kit base comes **charged for about one night of shooting** and is already set to shoot mobs only. A base you break and place again isn't topped up again: recharge it with Immersive Engineering power. Upgrades and addons aren't available.

**Breaking:** a siege explosion right next to a turret destroys it and it drops. Mobs digging through your walls can dig out a turret's base and turret (like iron blocks); use a pickaxe to move your own turret.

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

## Trap kits

Kits from bags with everything to set the trap up. **Defusers** (see [Mobs](mobs.md)) remove traps near them, and **Jammers** make dispensers cut out.

| Kit (first tier) | What's in it | How to set it up |
|---|---|---|
| Dispenser trap (1) | 2 dispensers, 48 arrows, 2 tripwire hooks, string, redstone, a lever | Load the arrows into the dispensers. Attach a tripwire hook to the side of each dispenser (a hook powers the block it's on) and run the string between the two hooks across the path; or put the lever on a dispenser, or run redstone from the lever to them |
| TNT trap (1) | 2 TNT, 2 tripwire hooks, string | Attach a tripwire hook to the TNT (or a block touching it) and run the string to the second hook across a path: a mob walking through sets it off. It breaks blocks, yours too |
| Slowing floor (2) | 16 soul sand, 6 cobwebs | Soul sand and cobwebs slow anything that walks into them, players too |
| Lava trap (3) | 2 dispensers, 2 lava buckets, 2 tripwire hooks, string, an empty bucket | Put a lava bucket in each dispenser. There's no redstone, so attach the tripwire hooks straight onto the dispensers' sides and run the string between them in front: a mob walking through pours the lava. Pick it back up with the empty bucket |

Your own traps never damage the crystal (see [Crystal](crystal.md)). SecurityCraft (land mines, claymores, Bouncing Betties, Sentries, the IMS) is no longer in the game.

## Supplementaries

### Bamboo spikes

Spike kits from bags: **Bamboo spikes** ×8 (from Tier 1), **Poison spikes** ×6 (Poison for 9 s, from Tier 1) and **Harming spikes** ×4 (Harming II, from Tier 2).

- They **slow and hurt anything that walks on them, players too**, unless you sneak (or are in creative).
- Tipped spikes (poison, harming) **never run out**.
- **Undead siege mobs** (zombies, skeletons…) take Poison and Harming damage like living mobs, from spikes, potions or arrows. Other undead (and players) work as in vanilla.
- **Measured** on a caged siege zombie: plain spikes about 5 damage per second, poison spikes 5 plus the poison, harming spikes about 10.
- **Defusers** can remove them.
- Combo ideas: a spike strip in front of a wall, where mobs stop; under a choke point covered by a turret.

### Other Supplementaries items


| Item (id) | What it does | Needs | Setup steps | Gotchas | Vanilla combo idea |
|---|---|---|---|---|---|
| Cannon (`supplementaries:cannon`) | Shoots anything: cannonballs, TNT, fire charges, bombs, potions | Gunpowder (1 per power level per shot) | Shift-click or Maneuver to aim with a trajectory preview; fire with flint and steel, a gunpowder trail or redstone (2 s fuse, 3 s cooldown) | Cannonballs and TNT damage your base | Turn Table to sweep; clock for fixed fire |
| Bomb / Blue Bomb (`bomb`, `bomb_blue`) | Contact blast, radius 2 / radius 3 + 5 fiery baby bombs | — | Throw, or fire from a cannon | Breaks only fragile blocks; blue bomb timing and dispenser use (unverified) | Into mobs held by soul sand |
| Spring Launcher (`spring_launcher`) | Powered: flings entities on it; also relaunches anything falling 5+ blocks onto it | Redstone | On a choke point, triggered by plate or tripwire | Moves entities only | Launch into lava or dripstone |

## Cross-mod gotchas

1. **Friendly fire:** bamboo spikes (unless you sneak), TNT and lava traps, cannonballs, IE HE and Dragon's Breath ammo and bare IE wire all hurt players.
2. **Owner settings:** IE turrets answer only to their owner.
3. **Self-griefing:** TNT traps, bombs, IE HE ammo and Supplementaries cannonballs break blocks; lava sets wood on fire.
4. **Modded mob classes:** IE turrets need **Neutrals** on for non-Enemy mobs. Check each wave mob before trusting automation.
