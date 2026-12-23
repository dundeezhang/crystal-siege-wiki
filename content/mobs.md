## Classes

| Class | Goes for | Role | Elite ability |
|---|---|---|---|
| **Goon** | Crystal | Standard grunt; since 0.17.7 melee goons hit walls that hold them up (see [Mobs hitting walls](#mobs-hitting-walls)) | Summons up to 8 normal copies of itself around it, 5 s after it appears and then every 10 s. The copies have no armour and no weapon, and give no drops and no experience. Since 0.12.4 an Elite Skeleton's or Elite Stray's copies hold a plain bow and shoot (a stray's copies shoot Slowness arrows) |
| **Miner** | Crystal | Holds a pickaxe and digs through walls toward the crystal, about 1.5 s per point of **siege hardness** (cobblestone ≈ 4.5 s, bricks ≈ 7 s, white concrete ≈ 10.5 s, deepslate or deepslate bricks ≈ 16.5 s; see [Defenses](defenses.md#siege-hardness)); never obsidian. Since 0.17.5 only **built** blocks: it goes round or over natural ground (see [What mobs can break](#what-mobs-can-break)). **Tunnelers** go under walls instead | Digs twice as fast and **can dig obsidian** (diamond pickaxe) |
| **Bomber** | Crystal | Explosions that break built blocks (since 0.17.5 never the natural ground, so no craters; see [What mobs can break](#what-mobs-can-break)): creepers blow up on the wall that blocks them, and since 0.14.0 they go for players by the aggro rules too (below), like every class; ghasts and demomen fire at the crystal even when a wall is in the way. Creeper blast 3, phantom creeper 5, demoman 2.6; damage to players grows with blast power. Since 0.12.3 a creeper **boxed in for 3 seconds** blows up where it is | Bigger blasts (creeper 5, phantom creeper 7, demoman 3.5) that **break obsidian** within 2 blocks (the elite phantom creeper within 3, and every tiered block in its blast) |
| **Builder** | Crystal | Every builder bridges gaps and pillars up walls (32 blocks each: oak planks for the builder since 0.12.4, cobblestone for plunderers and engineers), covers lava, fire, lit campfires and drops of 3+ blocks on its path with them (one that stops at a moat's edge covers the next block toward the crystal and steps onto it, since 0.13.2), and each type has one extra trick (below). No builder places a block in the 2 blocks above a staircase step, so staircases stay walkable (since 0.13.2). Since 0.16.3 a plunderer pillars only after 15 s stuck with no staircase, and builders don't take random strolls off their stairs and ladders | Starts building almost as soon as it's stuck (normal builders wait 0.5 s), up to 64 blocks, and digs through any built non-obsidian block. Since 0.13.2 it checks for room over its (taller) head before it pillars, so it doesn't suffocate under an overhang |
| **Brute** | Crystal | Stronger, faster, tougher goons: the stat check | No knockback or slowness, fire immune, full speed in water, and **breaks doors, gates and any built block weaker than bricks** in its path (never natural ground, since 0.17.5), walking straight through them without stopping (since 0.13.2; bricks and anything harder by [siege hardness](defenses.md#siege-hardness) stop it; since 0.12.2 stone bricks are an ordinary block it breaks) |
| **Support** | Crystal | Buffs, heals, taunts, trap clearing (by mob, below) | Strong thorns: hitting it in melee hurts you for 2 + 40% of your hit |
| **Hunter** | Players, Traders and Crystal Keepers within 32 blocks, else the crystal (Vexes: see below) | Fast or flying attackers that pick off players | Hunts the nearest player at any distance, 60% faster, hits slow (II) and weaken you |
| **Lurker** | Never the crystal | Backline: snipers, casters, disablers, shulkers and Merchants **stay in the spawn ring** | Cloaked: invisible 3 s, visible 2 s, and **dashes 4–6 blocks along the ring** every 1–2 s while invisible (straggler glow still shows them) |
| **Boss** | Crystal | One per campaign wave, with its own health bar under the crystal's (see [Bosses](#bosses)). Since 0.17.0 each boss has its own health for your team size and its own damage to you and to the crystal | — |

Every siege mob shows only its class as its name when you look at it: "Goon", "Elite Miner", "Lurker" (Merchants and Jammers too), "Miner" (Wall Wreckers too). **Since 0.14.0 that's true of the Lumberjack and the Digger again**: they show "Builder" and "Miner" ("Elite Builder", "Elite Miner"), as before 0.13.2. Chat, bag messages, `/cs spawn`, `/cs mobs` and the debug book still call them the **Lumberjack** (the builder mob) and the **Digger** (the miner mob). Bosses keep their names. Elites have **4× health and 2× damage** and a gold name. They're 25% bigger (1.25×), except that ground elites are never taller than 2.9 blocks (so the elite wither skeleton, at 1.21×, fits 3-high gaps). Two elites are bigger still (since 0.14.0): the **elite enderman** is 1.34× (3.9 blocks tall; before, it wasn't bigger at all), and the **elite phantom** is **2×** (it was 1.25×), so from the ground you can tell it from the normal phantoms it summons. Maggots are never Elite. Since 0.12.0 an Elite gets **only its class's elite ability** from the table above. The Elite chance is 1% per level (×4 on a blood moon), with guaranteed Elites from level 2 (see [Chud Nights](chud-nights.md)).

**Fixed stats:** every mob has its own fixed health and damage. They don't change with the level or the Chud Night; a higher difficulty sends **more** mobs instead (see [Chud Nights](chud-nights.md)). Bosses are the exception since 0.17.0: their health grows with your team size (see [Bosses](#bosses)).

**One look per role:** each role has a single model, so you can tell what a mob does from how it looks. Mobs have no random sizes: only Elites and baby zombies (zombies are the only babies) differ. Mobs wear armour only if their model can visibly show it.

**No siege mob burns in daylight** (since 0.12.1; before, only gate mobs were sun-proof). Your fire, lava and campfires still work on them.

**Smarter mobs:** siege mobs react almost instantly: no more standing still for seconds after hitting a wall or losing a target. Since 0.17.7 a melee mob that a wall holds up hits the wall down (see [Mobs hitting walls](#mobs-hitting-walls)).

## Intelligence

Every siege mob is **dumb**, **normal** or **smart**, rolled when it spawns. The higher your level, the more smart mobs. **Elites are always smart**; bosses are always normal.

- **Dumb:** walks straight at the crystal and deals with the first thing in its way. A dumb creeper blows up on the first wall it reaches; dumb miners and wreckers dig straight ahead through built blocks with no plan; spiders still climb.
- **Normal:** works as described on this page.
- **Smart:** works out the cheapest way in. A smart creeper walks around your base to a gap, or to the weakest spot nearest the crystal (dirt and wood before stone), and blows up there. It won't waste itself on obsidian, except an elite creeper (always smart), whose bigger blast breaks obsidian, so it blows that open too. A smart rigger (since 0.16.3) looks for a stretch of wall its ladder can get over, with no overhang, before it hangs one.

| Level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Dumb | 50% | 45% | 40% | 35% | 30% | 25% | 20% | 15% | 10% | 5% |
| Normal | 40% | 40% | 40% | 40% | 40% | 40% | 40% | 40% | 40% | 40% |
| Smart | 10% | 15% | 20% | 25% | 30% | 35% | 40% | 45% | 50% | 55% |

In a test with the crystal inside an obsidian ring with one weak spot on the far side, a dumb creeper blew up on the obsidian 7 blocks out; a smart one walked round and blew up beside the crystal.

**Boxed-in creepers explode** (since 0.12.3): any creeper, of any intelligence and Elites included (unless it's after a player), that stays within 2 blocks of one spot for 3 seconds with a solid block beside it blows up there (jumping in place counts as staying). So a creeper penned in by your walls, or crowded at a gap, goes off at the wall instead of waiting.

**Wooden doors don't stop melee mobs** (since 0.12.4): any melee siege mob small enough for a 1×2 doorway (zombies, husks, vindicators, piglins, cave spiders and the like) breaks a wooden door the moment it walks into it, and mobs walk at wooden doors as if they were open instead of going around. **Iron doors still hold** against that (since 0.17.7 a crowd can hit one down like any other block: see [Mobs hitting walls](#mobs-hitting-walls)). Mobs too big for the doorway (spiders, wither skeletons, Wall Wreckers, most Elites), ranged mobs, flying mobs and lurkers don't break doors; Elite Brutes break doors anyway.

**Planned digging:** normal and smart miners and wall wreckers pick the cheapest route to the crystal (by siege hardness) when they spawn and dig straight through without hesitating. They work the route out in small pieces over a few moments, so planning never slows the server. They only change plan if a player or villager distracts them, a block on their route changes (for example you swap in obsidian), or they're completely blocked. Tunnelers go under walls instead (see [Tunnelers](#tunnelers)).

**Digging mobs stop as soon as a way is open** (since 0.12.3): after each block it mines, a miner-class mob checks whether it can now walk or step up into the next spot, and if so it leaves the rest of the wall standing. A miner that tries to jump up 3 times and fails mines the block after all. Digging mobs dig holes as tall as they are, so the 2.5-block-tall **inquisitor** mines the third block of a 1×2 hole and walks through.

**Miners climb the bedrock pyramid** (since 0.17.2) **and natural steps** (since 0.17.5): the pyramid under the crystal has 1-high bedrock steps on every side. When a built block covers a step (dirt left on the steps, a roof, a tunnel), a Digger or inquisitor, Elites and dumb ones included, mines the block over its own head and the block over the step, climbs up and keeps going to the crystal. Before 0.17.2 it stood at the step for good. Since 0.17.5 it does the same at any 1-high step of natural ground, which it can't dig: in a test, a Digger climbed four covered natural stone steps in 9–10 s (the old build dug through them in 34 s). Walls are dug exactly as before. **Wall Wreckers don't do this and can still get stuck on covered steps**; tunnelers pillar straight up at the pyramid instead (see [Tunnelers](#tunnelers)).

### What mobs can break

**Since 0.17.5 siege mobs only break what was built**, by players or by mobs. The world's own blocks are off limits to them, like bedrock.

- **Natural (mobs can't break it):** a block of a kind the world makes, where the world put it, that nobody has placed since 0.17.5: stone, granite, diorite, andesite, tuff, deepslate, the nether's ground, dirt and grass (podzol, mycelium, mud, moss), sand, gravel, clay, ores, logs and leaves, flowers, saplings and grass, snow and ice, terracotta, sandstone, dripstone, amethyst, magma, pumpkins, melons, cactus, sugar cane, bamboo, kelp, mushrooms, berry bushes, coral and a few more.
- **Built (mobs break it as before):** every block a player places (by hand or with a Create deployer), Blueprint and Fill Ball blocks, and every block a mob places (Lumberjack planks, cobblestone pillars and bridges, tunneler dirt, sniper pillars, ladders, staircases, engineer sand, ropes). So a dirt or stone wall you place now is built. **Crafted blocks are always built**, whoever placed them and whenever: planks, cobblestone, bricks, concrete, glass, wool, obsidian, deepslate bricks and their stairs, slabs and walls, turrets and machines.
- **Bombers** (creepers, phantom creepers, demomen, ghasts, elite and boss blasts, and TNT a creeper set off) hurt you and wreck defenses as before, but their blasts only remove built blocks: **no craters** in the ground. Your own TNT, cannons and high-explosive rounds still break anything.
- **Diggers, inquisitors and Wall Wreckers** plan their way round natural ground, or climb it, instead of digging through. Elite Brutes and Elite Builders don't break it either.
- **Tunnelers are the exception:** they still dig their shaft, tunnel and climb through natural ground (see [Tunnelers](#tunnelers)).
- **Blocks from before 0.17.5** go by what they are, and some by where they stand; an old dirt wall or cactus trap counts as natural (see [Natural and built blocks](defenses.md#natural-and-built-blocks)).

### Mobs hitting walls

**Since 0.17.7 every melee mob can break your walls by hitting them.** Before, a wall held a zombie until something else opened it; now a crowd held up at a wall hits it down. Each built block has **health** by its material (dirt 15, oak 60, cobblestone 90, bricks 135, white concrete 210, deepslate 330, obsidian 1,500; full list on [Block health](defenses.md#block-health)).

- **Who:** melee siege mobs on foot, Elites too: zombies, husks, spiders, cave spiders, maggots, koboletons, siamese, vindicators, wither skeletons, Door Knights, bulwarks, defusers, riggers, wolves, dread hounds, endermen, alchemists, and the flood moon's drowned, lionfish, deeplings, anglers, deepling brutes and coral golems.
- **Never:** ranged mobs (skeletons, strays, engineers, witches, provokers, medics, ropers, illusioners and the like), flyers, bombers (they have their blasts), builders (they build over walls), lurkers, bosses, harmless mobs, and miners, tunnelers and Wall Wreckers, which keep their own, faster digging. A mob riding another doesn't hit: its mount does.
- **When:** after a wall has held it up for **1.5 seconds**, if a built block within reach stands between it and what it's after (the crystal, or the player it's hunting) and it's more than 3 blocks from that. Dumb mobs pressing straight at the crystal do it too. A mob held up by other mobs, with the way ahead open, hits nothing.
- **Which block:** it looks straight ahead and a little to either side and picks the **weakest spot**: the one with the least health left to clear for a hole it fits through (2 high, 3 for the biggest Elites). So a crowd gathers on a wall's weakest, most damaged spot. A spot with a block it can't break (natural ground, bedrock, obsidian for a non-Elite) is no way through, and it doesn't hit there.
- **How hard:** half the mob's attack damage, once a second. Elites hit twice as hard; weapons and Strength count. A plain zombie needs 60 hits, a minute, for one cobblestone block; four zombies open a 1×2 cobblestone hole in about 30 s, four husks or vindicators in about 15 s.
- **Healing:** a block nobody hits for 15 seconds is whole again; dawn, the end of a campaign wave and a server restart heal everything.
- **You see and hear it:** the mob swings, the block shows mining cracks (to everyone within 32 blocks) and plays its hit sound (wood bangs, iron clangs), and looking at a damaged block within 6 blocks shows its health above your hotbar ("Cobblestone 61/90").
- **Drops:** a wall block hit to pieces drops nothing; a turret, cannon, spike, dispenser or other defense block drops with whatever was inside.

**Ranged mobs that hit another mob step aside** (since 0.12.3): when an archer's or shooter's shot hits another siege mob, it stops shooting, walks about 4 blocks to one side and picks a target again within 2 seconds. Snipers, railgunners, flyers, shulkers, bosses and riders don't do this, and since 0.16.5 neither do engineers: they hold fire while a mob is in the way (see [Engineers](#engineers)).

**Mobs far out always come in** (since 0.13.2): a siege mob that spawns beyond the area the server keeps moving around players (before 0.16.7 the ring was about 100 blocks out on later levels; about 70 now) no longer stands frozen there; it keeps moving and comes in.

**No mob rides a phantom** (since 0.16.1): another mod's flying mounts, which looked like phantoms with a mob such as a maggot on top, no longer come with siege mobs, and a mob already on one is taken off it. Real phantoms only come from level 3.

**Flyers fly in** (since 0.13.2): ghasts, phantoms, vexes, Scarlet Persecutors and the Harbinger fly straight toward their target, about 12 blocks above it, while they're more than 24 blocks from it, then fight with their own moves. Blazes are lurkers and stay at the ring.

**Aggro rules** (melee / ranged mobs): a mob turns on you if you hit it from within **5 / 16** blocks, or walk within **2 / 6** blocks. It stays on you until **5 seconds** pass without either of you hitting the other, or you get **8 / 24** blocks away. Hitting it again, or it hitting you, refreshes the 5 seconds. A mob that has hit the crystal in the last 3 seconds is **locked on**: every one of those numbers is halved (2.5 / 8 hit range, 1 / 3 proximity, 2.5 s, 4 / 12 leash). **Bosses** stay on you 3× longer, follow you twice as far, and are never halved by locking on. Mobs treat **Traders and Crystal Keepers** like players for the proximity rule (they never hit back, so the hit rule doesn't apply). Wall Wreckers, Merchants and Jammers ignore players entirely. **Bombers follow these rules too since 0.14.0** (before, they ignored players). Siege mobs never hurt each other.

**Creepers at a player** (since 0.14.0) are stricter than vanilla's, so you can't set one off on purpose and step back: one going for you only starts to swell within **2 blocks** of you (vanilla 3) and stops again once you're more than **3.5 blocks** away or out of sight (vanilla 7). While it's after a player it doesn't blow up on walls, roofs or when boxed in. At the crystal, walls and anything else it swells as vanilla's (3 / 7). **Flint and steel and fire charges don't light any creeper.**

**Jockeys:** some mobs arrive with a rider, an extra mob on top. **In Chud Nights the rider comes from tonight's mix** (since 0.16.4): half the time from tonight's goons, half the time from tonight's other mobs, each by tonight's percentages, and always a goon on a night with only goons (1-01). Kinds that can't ride are skipped and the rest of their mix takes their share. Before 0.16.4 it could be anything the level had unlocked, even mobs tonight's mix hasn't reached yet (that's how creepers and Lumberjacks came on 1-02). **In gates** it still can. **In campaign waves** (since 0.17.0) the rider is any kind of mob already seen in this wave, each kind at the same chance; wave 8 has no jockeys. Neither is ever a boss or a lurker (so no snipers), the rider never flies, and a tunneler carries no rider; a flyer can carry one. **Since 0.14.0 bombers are back in jockeys**, as riders and mounts (a creeper on a hunter, say). Each rolls its own elite chance, and killing one leaves the other fighting as a normal mob. The chance is the same as the elite chance (1% per tier, so 10% at tier 10; ×4 on a blood moon; 20% in campaign wave 10). Mobs with weight 0 (maggots, the [flood moon mobs](#flood-moon-mobs)) are never in one, and a flood moon has no jockeys at all. **Since 0.16.2 no siege mob brings an extra mob of its own when it spawns:** before, the rare vanilla spider jockey's skeleton (and the flood moon angler's lionfish) came along as wild mobs that clears didn't remove and that dropped loot. A siege mob found on a lead loses it, and no lead drops.

- **A creeper or phantom creeper that blows up** in a jockey leaves the other one as a normal mob (the blast never hurts siege mobs).
- **Splitting mobs** (siamese, phantom creepers) come apart from their partner when they split, and the halves and copies never ride or carry anything.
- A mob whose partner died or vanished in any other way gets off within a second and carries on alone.

**Lurkers stay in the ring:** a lurker that strays more than 2 blocks outside the ring band drops its target and walks back, and one more than 8 blocks out is moved back. Shulkers never leave the ring. Lurkers that deal damage (snipers, blazes, firecallers, railgunners) first go for players within 16 blocks of a Jammer or Merchant, which deal no damage themselves.

**Gear on mobs:** melee mobs never carry bows or crossbows (the rigger always holds a golden sword since 0.12.3), every miner-class mob holds a pickaxe (iron; diamond on elites), and witches and provokers hold nothing. No mob carries snowballs, eggs, ender pearls, eyes of ender, TNT, fire charges, flint and steel or any other throwable in either hand (arrows, tridents and splash and lingering potions excepted), and no siege mob throws snowballs (the only snowballs are your Fill Balls); since 0.13.2 bosses and mobs another mod spawns alongside a siege mob are checked too, and since 0.16.3 every hostile mob in the overworld, with item pickup turned off again every second. **Since 0.16.3 siege mobs don't change into other mobs**: a siege zombie doesn't become a drowned in water, nor a husk a zombie. Only the alchemist throws potions; witches neither throw nor drink them. Gear is re-checked every second, so other mods can't hand mobs helmets or weapons later. Since 0.12.4 that includes items another mod would make them throw or use (wind charges, bombs, splash potions, tridents), so siege mobs don't throw bombs or wind charges any more; shields stay, and so does the trident some flood moon drowned hold (since 0.16.0). **In Chud Nights** (since 0.15.0) armour-wearing mobs spawn bare and get **vanilla** armour and a sword or axe by the level's gear chance and quality, 10% and plain leather and stone on level 1 up to 60% on level 10 (see [Mob gear](chud-nights.md#mob-gear)); miners keep their pickaxes and riggers their swords. **Since 0.17.0 campaign waves** gear their mobs the same way, by the level's Chud Night gear. In gates the chance that a mob's gear is enchanted **rises with the level**. Any armour or weapon from another mod is taken off every siege mob (since 0.15.0), and **since 0.16.1** gear with Apotheosis affixes too, on summons as well (a mob from another mod may still hold its own weapons). **Since 0.17.3 an archer whose bow or crossbow is taken off gets a plain vanilla one back** (skeletons and strays a bow, crossbow mobs a crossbow), so it still shoots; before, some skeletons whose bow had affixes were left holding nothing and never shot. **Since 0.16.1 no siege mob or summon wears or holds anything better than its level's Chud Night gear**: no iron before level 3, no diamond before level 6 (bows, crossbows, tridents, miners' pickaxes and riggers' swords aren't limited; see [Mob gear](chud-nights.md#mob-gear)). Armour only goes on mobs whose model can visibly wear it. Archers carry nothing in their off hand, so they always shoot (the engineer keeps its shield, which its revolver needs, since 0.13.2); ridden archers (a skeleton with a rider, say) shoot too. Mobs never carry Iron's Spells items.

**Drops:** none: no gear (helmets, shields…) and no mod loot, bosses included, and mobs can't pick items up. **Blocks a blast breaks mostly vanish** (since 0.13.1): each one drops with a chance of 1 in the blast's power, so a creeper drops about a third, a demoman about 38%, TNT a quarter and an elite creeper a fifth (see [Defenses](defenses.md#siege-hardness)). The blocks that do drop aren't swept away as mob loot, even when the same blast kills a siege mob, and destroyed defenses still always drop. Each kill except bosses and mobs made by other mobs (Elite Goon summons, maggots, siamese halves, phantom creeper copies and the like) has a 2.5% chance of a Goon Bag, and each Elite a 20% chance of an Elite Bag, straight into the killer's inventory (on the ground if a turret or trap got it). Experience drops from every siege mob except the ones other mobs make: since 0.13.0 **three times** a mob's normal experience (in Chud Nights, campaign waves and gates) and **five times** for bosses, counting a boss as at least 50 first. **Mobs killed during a flood moon drop twice that again** (since 0.16.0). A zombie gives 15, a skeleton 18, a Wall Wrecker 60, an inquisitor 81–93. Bosses: for example the Dead King 300, the Invoker 400 and the Harbinger about 1,500.

**Mobs that siege mobs make** (Elite Goon summons, maggots a zombie leaves, the two halves a siamese splits into, the two creepers a hit phantom creeper splits into and the like) are **summons**: real siege mobs that go for the crystal (since 0.12.1; siamese halves and phantom creeper copies only since 0.12.3, see [Splitting mobs](#splitting-mobs)). They have no armour and hold nothing, give no drops, no experience, no emeralds, no bags, kill points or pot, and don't count toward a wave's or gate's enemy count. Mod items they would drop (like the maggot item) are removed; vanilla items, block drops, player drops and loot bags are never touched. They belong to the night or wave: every clear removes them too. **At the end of a campaign wave** (since 0.14.0), once every other mob is dead and nothing is left to come, the summons still standing vanish in a puff and the wave is won. Turrets shoot them like any siege mob.

**Maggots come only from dead zombies** (since 0.14.0): a zombie, husk or other zombie-type siege mob has a 15% chance to leave one when it dies. No other mob's death makes one, the copies an Elite Goon summons never leave any, and maggots never come from the spawn ring, gates or jockeys any more.

**Blocks mobs place stay until you break them:** ladders, stairs, ropes, cover, oak planks and cobblestone no longer vanish after a while or at dawn.

**Mining cracks** on your blocks clear as soon as a miner stops digging, the block changes or the miner dies. Cracks from melee hits (since 0.17.7) stay until the block heals, 15 seconds after the last hit, or breaks.

**You can hear mobs digging** (since 0.12.2): every mob that digs (Diggers, inquisitors, tunnelers, Wall Wreckers, Elite Builders) plays the block's normal hit sound while it works, heard up to about 16 blocks away. An **Elite Miner breaking obsidian-class blocks** is much louder and lower, heard up to about 64 blocks away.

## Every mob

Every mob has a **level range**: the first and last level it comes in Chud Nights, gates and jockeys (at level 1, the Chud Night it first comes on is in brackets, since 0.15.0 N-01 to N-10). From level 5 to 7, twelve early mobs hand over to a tougher one (since 0.16.13 most of them on level 6) (see [Late-game replacements](#late-game-replacements)). Every mob below is in the game; `/cs mobs` lists them all with their spawn names. The flood moon's water mobs have their own table under [Flood moon mobs](#flood-moon-mobs).

- **HP / Dmg:** fixed at every level and difficulty; the Elite's numbers are in brackets (4× health, 2× damage). A shooter's damage is its melee hit; its arrows, bolts and spells do their own damage (except the sniper's and railgunner's shots, given in the notes).
- **Armour:** "gear" means it can wear armour it visibly shows: in Chud Nights (since 0.15.0) and campaign waves (since 0.17.0) by the level's [gear chance and quality](chud-nights.md#mob-gear), in gates enchanted more often at higher levels (5% a piece at level 1 up to 27.5% at level 10); "none" means it wears none.
- **Speed:** its movement speed, to compare mobs with each other (a zombie's is 0.23; players use another scale, so you can't compare yours). For mobs whose own mod sets the speed, the number was read from a live mob of this build (since 0.14.0; the column said "model" before). For flyers it isn't their flying speed, so they say "flies". Elite Hunters are 60% faster.
- **Cost / Weight:** the mob's spawn cost, and how often it's picked against the other mobs of its level. Since 0.15.0 Chud Nights have no spawn budget and pick from each level's own goon and other-mob mix ([Cycles](chud-nights.md#cycles); level 1's mix is in a table there). Weight 0: never picked for Chud Nights, gates or jockeys (only the flood moon's own mixes and campaign wave 8 send the flood moon mobs; the maggot is only a summon).
- **Waves:** the campaign waves it comes in since 0.17.0 (see [Waves](waves.md)).

| Mob | Looks like | Class | Levels | HP | Dmg | Armour | Speed | Cost | Weight | Waves | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `zombie` | Zombie | Goon | 1 (night 1)–6 | 20 (80) | 3 (6) | gear | 0.23 | 1 | 40 | 1–5 | Grunt. 5% are babies (small and fast, the only babies, never Elite; 15% before 0.16.4) |
| `husk` | Husk | Goon | 7–10 | 40 (160) | 6 (12) | gear | 0.23 | 2 | 40 | 7, 9, 10 | Replaces the zombie. Hunger on hit |
| `skeleton` | Skeleton | Goon (ranged) | 1 (1)–6 | 20 (80) | 2 (4) | gear | 0.25 | 1.5 | 15 | 1, 2, 4, 5, 6 | Archer, shoots the crystal. Steps aside after hitting a mob |
| `stray` | Stray | Goon (ranged) | 7–10 | 30 (120) | 3 (6) | gear | 0.25 | 2.5 | 15 | 7, 9, 10 | Replaces the skeleton. Slowing arrows; steps aside after hitting a mob |
| `spider` | Spider | Goon | 1 (1)–5 | 16 (64) | 2 (4) | none | 0.3 | 1 | 20 | 1, 2, 4 | Climbs walls |
| `cave_spider` | Cave spider | Goon | 6–10 | 28 (112) | 4 (8) | none | 0.3 | 2 | 20 | 6, 7, 9, 10 | Replaces the spider. Poison; fits 1-block gaps |
| `maggot` | Maggot | Goon | — | 8 (32) | 2 (4) | none | 0.2 | 0.5 | 0 | — | Tiny swarm. **Since 0.14.0 only a summon**: a dead zombie-type mob leaves one 15% of the time (see summons above); no longer from the ring, gates or jockeys. No campaign wave sends maggots since 0.17.0 (waves 1 and 2 had maggot groups before). Summons give no drops, and maggots are never Elite |
| `koboleton` | Koboleton | Goon | 4–10 | 24 (96) | 4 (8) | none | 0.4 | 1.5 | 10 | 4, 5, 6, 9, 10 | Runner: the fastest mob on foot. From level 4 since 0.16.13 (level 3 before) |
| `siamese` | Siamese skeletons | Goon | 5–10 | 30 (120) | 4 (8) | none | 0.3 | 3 | 6 | 5, 6, 9, 10 | **Splits into two halves when killed** (10 HP each, never Elite) that go for the crystal; see [Splitting mobs](#splitting-mobs) |
| `phantom` | Phantom | Goon (flying) | 3–10 | 20 (80) | 4 (8) | none | flies | 2 | 6 | 4, 5, 7, 10 | Flying grunt, dives at the crystal in open-air bases. Flies in from far out (since 0.13.2). Since 0.14.0 the Elite is twice normal size |
| `miner` (or `digger`) | Zombie villager | Miner | 1 (2)–5 | 20 (80) | 3 (6) | gear | 0.23 | 2 | 8 | 1–5 | **Digger** (named since 0.13.2; since 0.14.0 its name tag says "Miner" again, chat still says Digger). Iron pickaxe; digs through walls toward the crystal and stops once it can walk or step up through the gap |
| `inquisitor` | Inquisitor | Miner | 6–10 | 50 (200) | 6 (12) | none | 0.33 | 5 | 8 | 6, 9, 10 | Replaces the Digger (from level 6 since 0.16.13; 7 before). Pickaxe and shield; faster on its feet than the Digger. About 2.5 blocks tall, so it digs 3-high holes (it gets through a 1×2 hole by mining the third block) |
| `tunneler` | Zombified piglin | Miner | 2–10 | 20 (80) | 5 (10) | gear | 0.23 | 3 | 5 | 2, 4, 5, 10 | Pickaxe. **An attack from below** (see [Tunnelers](#tunnelers)) |
| `wall_wrecker` | Ravager | Miner | 5–10 | 150 (600) | 12 (24) | none | 0.22 | 12 | 2 | 5, 6, 9, 10 | **Wall Wrecker** (from level 5 since 0.16.13; 4 before): a stuck wrecker rams a 3-wide, 3-high hole; since 0.12.4 ramming takes longer on harder blocks (see [Defenses](defenses.md#siege-hardness)): 1.5 s on oak, 2 s cobblestone, 2.75 s bricks, 4 s white concrete, 6 s deepslate and deepslate bricks (it was 1.5 s for everything). **Since 0.12.5 it walks about a quarter slower** than a ravager (0.22, was 0.3; about a zombie's speed), so it takes longer to reach your walls; ramming is as fast as before, and the Siege Ram boss (wave 2 until 0.17.0) kept its full speed. The block cracks and you hear the ram while it works. **Since 0.13.2 the hole always goes across its way in**, so it gets through corners and walls it meets at an angle (before, it could ram a 1-wide or diagonal hole and get stuck), and it rams blocks beside a gap too narrow for it. Ignores players. The only ravager in the roster. Since 0.12.3 it reliably gets to the wall it means to smash, and the Elite (which never did) breaks walls too. **It can get stuck on the bedrock pyramid's steps under the crystal when blocks cover them** (not fixed in 0.17.2, which fixed this for Diggers and inquisitors). **Since 0.17.5 it can't ram natural ground** (it goes round or over hills) and no longer tramples leaves by walking into them; its ram still breaks built blocks, leaves you placed included |
| `creeper` | Creeper | Bomber | 1 (3)–6 | 20 (80) | — | none | 0.25 | 3 | 8 | 1–4 | Blast 3 (elite 5). Since 0.14.0 it goes for players by the aggro rules, but only swells within 2 blocks of you and stops past 3.5 ([above](#intelligence)); flint and steel can't light it. One stuck on a roof right over the crystal blows up on the roof. **Boxed in for 3 seconds, it explodes where it is** |
| `phantom_creeper` | Phantom creeper | Bomber | 7–10 | 30 (120) | — | none | 0.25 | 4.5 | 8 | 7, 9, 10 | Replaces the creeper. Blast 5 (elite 7, breaks obsidian within 3 blocks). **Hitting it splits it into two creepers** (see [Splitting mobs](#splitting-mobs)). Boxed in, it explodes like a creeper. **Since 0.16.13 its blast knocks out every turret for 10 seconds** (see [Splitting mobs](#splitting-mobs)) |
| `demoman` | Demoman | Bomber (ranged) | 5–10 | 24 (96) | 3 (6) | none | 0.22 | 4 | 6 | 5, 6, 10 | Throws its own bombs at players, lobs blind bombs over walls at the crystal and charges walls. Blast **2.6** (2.2 before 0.12.3), elite 3.5. From level 5 since 0.16.13 (4 before) |
| `ghast` | Ghast | Bomber (flying, ranged) | 5–10 | 10 (40) | — | none | flies | 5 | 3 | 5, 7, 10 | Flying artillery: fires at the crystal even behind walls, and since 0.13.2 flies in to within about 24 blocks of it instead of drifting around the ring; its fireballs blow holes (blast 2, elite 3). A fireball that hits the crystal directly damages it (6; 9 on Hard, before 0.16.11). Since 0.14.0 half the health (was 20) and cheaper (cost 8 before) |
| `builder` (or `lumberjack`) | Zombie lumberjack | Builder | 1 (4)–4 | 20 (80) | 4 (8) | none | 0.2 | 2 | 5 | 1, 2, 4 | **Lumberjack** (named since 0.13.2; since 0.14.0 its name tag says "Builder" again, chat still says Lumberjack). Pillars up walls and bridges gaps with oak planks (cobblestone before 0.12.4) |
| `plunderer` | Plunderer | Builder | 5–10 | 30 (120) | 4 (8) | none | 0.35 | 4 | 5 | 5, 6, 9, 10 | Replaces the Lumberjack. **Stairs**: at a wall h blocks high it steps back h+1 blocks and builds a 45° oak plank staircase, 1 wide, to the top, which other mobs use (if it can't step back within 5 s it builds from where it is). Since 0.16.3 it plans the staircase straight toward the crystal, **walks up it** like any mob and steps off the top onto the wall, without placing cobblestone there (it only bridges over lava, fire or a pit). Under an **overhang** (since 0.13.2) it walks in until something is right above it and builds out from there, so the top step ends beside the overhang's edge and it climbs on top. It climbs its own staircase within 24 blocks again if it still leads up, and builds **at most 3**, at least 10 s apart |
| `engineer` | Engineer | Builder (ranged) | 6–10 | 30 (120) | 3 (6) | none | 0.25 | 5 | 4 | 6, 7, 10 | Revolver, **no shield** since 0.16.5 (and slower: 0.35 before). Walks in until it has a clear shot within 12 blocks, then **stops** and shoots (**since 0.13.2 it really hits the crystal**; before, it never did). Hides behind **sand cover** when you can see it, peeks out to shoot a player it's fighting, and walls itself into a **sand fort** to shoot the crystal. Pillars and bridges with cobblestone. From level 6 since 0.16.13 (5 before). See [Engineers](#engineers) |
| `vindicator` | Vindicator | Brute | 4–6 | 40 (160) | 6 (12) | none | 0.35 | 5 | 6 | 4, 6 | Axe brute |
| `wither_skeleton` | Wither skeleton | Brute | 7–10 | 60 (240) | 8 (16) | gear | **0.35** | 8 | 6 | 7, 9, 10 | Replaces the vindicator. Wither on hit. As fast as a vindicator since 0.12.3 (was 0.25). The Elite is 1.21× (2.9 blocks tall), so it fits 3-high gaps |
| `witch` | Witch | Support (ranged) | 1 (5)–5 | 26 (104) | — | none | 0.25 | 4 | 4 | 1–5 | Holds nothing and throws or drinks no potions. **Aura**: every 8 s gives itself and mobs within 8 blocks Strength I and Speed I for 10 s (no Fire Resistance since 0.12.4) |
| `provoker` | Provoker | Support (ranged) | 6–10 | 40 (160) | 4 (8) | none | 0.38 | 6 | 4 | 6, 9, 10 | Replaces the witch. Holds nothing. Aura like the witch's, plus Resistance I and (since 0.12.4) Fire Resistance |
| `door_knight` | Door Knight | Support | 3–5 | 40 (160) | 4 (8) | none | 0.21 | 4 | 4 | 3, 5 | **Taunt**: takes half the damage aimed at any non-Support mob within 6 blocks (witches, medics and other taunters aren't covered) |
| `bulwark` | Bulwark | Support | 6–10 | 60 (240) | 2.5 (5) | none | 0.25 | 8 | 4 | 9, 10 | Replaces the Door Knight (from level 6 since 0.16.13; 7 before). Taunt, plus a shield. **Flamethrower**: starts at 9 blocks, spray reaches 9 blocks, sets you on fire for 5 s. Since 0.13.2 half the range and damage (was 18 blocks, 10 s of fire, melee 5 (10)) |
| `defuser` | Zombie fisherman | Support | 3–10 | 20 (80) | 3 (6) | none | 0.2 | 3 | 4 | 3, 10 | Walks to the crystal; any **trap or input device within 2 blocks** of it makes it walk over and take it apart (one a second, including the block over its head), then carry on. Since 0.17.5 it leaves wild sweet berry bushes, cactus, pointed dripstone and magma alone and only takes apart traps you placed. It gives up on one it can't reach in 5 s. It also breaks any **redstone dust** it walks over (it doesn't go looking for it) |
| `medic` | Necromancer | Support (ranged) | 4–10 | 30 (120) | 2 (4) | none | 0.25 | 5 | 3 | 5, 9, 10 | Every 5 s heals mobs within 8 for 4 + 5% of their max health |
| `rigger` | Piglin | Support | 2–5 | 20 (80) | 4 (8) | gear | 0.35 | 2.5 | 4 | 2, 4 | **Ladders**: places ladders on a wall next to it (the side facing the crystal first) that it and other mobs climb, at most 2 working ladder columns. Since 0.16.3: a **smart or elite** rigger first looks for a stretch of wall where the ladder reaches the top with room to stand, no overhang above it, and a way to walk there (within 6 blocks, then 12). A **normal** rigger hangs its ladder where it stands, and if it gains no height for 3 s (1 s if blocked from the start) or spends 20 s on one ladder, it steps off and looks for a better wall the same way. It tries at most 4 ladders; with no wall it can climb, it fights. On a ladder it climbs straight up and onto the wall top (no fall damage), unless a player in reach makes it fight. It doesn't bridge or pillar. **Since 0.12.3 it always holds a golden sword** (never a crossbow) and hits the crystal, and players who aggro it, like any melee mob |
| `roper` | Pillager | Support (ranged) | 6–10 | 24 (96) | 4 (8) | none | 0.35 | 4 | 4 | 6, 10 | Replaces the rigger. **Rope**: when a wall 4–20 blocks ahead stands between it and the crystal, fires a rope to the top (see [Ropes](#ropes)) and, since 0.12.3, **climbs its own rope** before it shoots anything else. A second rope goes 2 columns to the side. After that it shoots ordinary bolts |
| `savager` (or `wolf`) | Wolf, always angry | Hunter | 2–5 | 15 (60) | 5 (10) | none | 0.3 | 3 | 6 | 1, 2 | **The early hunter.** Since 0.16.13 it's Minecraft's own wild wolf, always angry (red eyes; it can't be tamed, a bone does nothing), called the **wolf**, with 15 health (20 before, when it was the savager model). It hunts players, Traders and Crystal Keepers within 32 blocks like every hunter, and leaves sheep, rabbits and skeletons alone; siege skeletons don't run from it. In level 1's Chud Nights from 1-07 |
| `dread_hound` | Dread hound | Hunter | 6–10 | 30 (120) | 7 (14) | none | 0.34 | 4.5 | 6 | 7, 9, 10 | **The late hunter since 0.12.3** (it was the early one); replaces the wolf. Fast. 30 health since 0.16.13 (40 before) |
| `enderman` | Enderman | Hunter | 3–10 | 40 (160) | 7 (14) | none | 0.3 | 4 | 5 | 3, 4, 10 | Teleports to players; doesn't steal blocks. From level 3 since 0.16.13 (2 before). Since 0.14.0 the Elite is 1.34× (3.9 blocks tall; it used to be normal size) |
| `alchemist` | Alchemist | Hunter (ranged) | 4–10 | 24 (96) | 2 (4) | none | 0.25 | 4 | 4 | 4, 6, 10 | Throws harmful splash potions within 10 every 3 s; moves at witch speed. From level 4 since 0.16.13 (3 before) |
| `illusioner` | Illusioner | Hunter (ranged) | 6–10 | 32 (128) | 4 (8) | none | 0.5 | 6 | 3 | 6, 10 | **Blinds the player it hunts for 5 s, at most every 10 s,** while it can see you within 16 blocks (since 0.12.3; it used to cast one 20 s blindness per new target). Decoys. From level 6 since 0.16.13 (4 before) |
| `vex` | Vex | Hunter (flying) | 6–10 | 8 (32) | 5 (10) | none | flies | 4 | 4 | 6, 7, 10 | **Trader killer**: flies through walls to the nearest Trader or Crystal Keeper at any distance (since 0.13.2 straight in from far out); goes for players when no villager is left (or when a player hits it or gets close). From level 6 since 0.16.13 (4 before) |
| `persecutor` | Scarlet persecutor | Hunter (flying) | 5–10 | 30 (120) | 6 (12) | none | flies | 6 | 3 | 5, 7, 10 | Flying player hunter. Flies in from far out (since 0.13.2). From level 5 since 0.16.13 (6 before) |
| `sniper` | Undead pillager | Lurker | 1 (8)–5 | 24 (96) | 4 (8) | none | stays on its pillar | 3 | 3 | 1, 2 | On an 8-high pillar in the ring, 128-block range, 1 s audible draw; waits when nobody is in sight. Bolt: 7 damage (elite 14) |
| `railgunner` | Fusilier | Lurker | 6–10 | 30 (120) | 3 (6) | none | 0.35 | 8 | 3 | 6, 10 | Replaces the sniper (from level 6 since 0.16.13; 7 before). Pillar railgun sniper, 128-block range. Shot: 20 damage (elite 40), enough to one-shot an unarmoured player at full health on any difficulty; armour reduces it. Since 0.13.2 the shot should stay on its line on your screen (it used to look off-track) |
| `merchant` | Wandering trader | Lurker | 1 (6)–10 | 20 (80) | 0 | none | 0.7 | 4 | 2 | 1–7, 9 | Deals no damage and never drinks potions (it doesn't turn invisible at night). **Drains Team Emeralds every 5 s: as many as your level** (since 0.14.0; it was 1 at every level), so 1 at level 1 and 10 at level 10. Killing it pays a fixed **10 + 4 × level**, however much it drained, so kill it within about 70 s on level 1 and 25 s on level 10 to come out ahead (it was 250 s on level 10). The balance never goes below 0. **Since 0.16.13 the sidebar's Team Emeralds line turns red and bold while any Merchant is alive** |
| `blaze` | Blaze | Lurker (flying) | 4–10 | 20 (80) | 6 (12) | none | flies | 5 | 3 | 7, 10 | Hovers at the ring and fires at players within 32 |
| `jammer` | Electromancer | Lurker | 6–10 | 24 (96) | 0 | none | 0.3125 | 8 | 2 | 6, 7, 10 | Deals no damage. **Jams machines** (below). From level 6 since 0.16.13 (4 before) |
| `firecaller` | Firecaller | Lurker | 6–10 | 30 (120) | 4 (8) | none | 0.38 | 7 | 2 | 10 | Rains fire on players |
| `shulker` | Shulker | Lurker | 3–10 | 30 (120) | — (bullets) | none (20 while closed) | stays put | 6 | 2 | 3, 6, 10 | Levitating bullets. Never leaves the spawn ring. From level 3 since 0.16.13 (5 before) |

**Snipers and railgunners aim properly** (since 0.12.1): they allow for arrow drop, lead a moving target and correct their aim after each miss. Both raise their weapon while they have a target.

**Jammer:** while any Jammer is alive, IE gun and chemical turrets, tesla coils, Open Modular Turrets, pistons, dispensers and droppers **cut out at random**, anywhere in the world: off 1–4 s at a time, 25% of the time with one Jammer, 40% with two, 49% with three, never more than 62.5%. **Since 0.16.13 a machine that's cut out glows light blue**, a glowing box every player can see through walls, so the glow flickers on and off with the jamming and is gone within a second of the last Jammer's death. The Jammer itself has no marker; find it in the ring.

### Engineers

Since 0.16.5 the engineer fights from cover instead of running about with a shield:

- **No shield, no strafing.** It holds its revolver, walks at 0.25 (a skeleton's speed; 0.35 before) until it has a **clear shot within 12 blocks**, then stands and shoots: **bursts of 4 shots** 1–2 s apart, then a 9–13 s pause. Its ammunition is as before: mostly Casull, sometimes dragon's breath or a firework round.
- **It doesn't shoot through other mobs.** While another siege mob is in its line of fire it holds fire; only after 3 s of that does it step 2 blocks aside (before, it walked 4 blocks aside after every mob it hit).
- **Cover:** when a player within 24 blocks can see it, it raises a **3-wide, 2-high sand** wall 2 blocks out toward them and **stays behind it**. If a player sees it again (from another side), it builds another cover toward them (at most one every 8 s; every 15 s before) or walks to a spot within 6 blocks that nobody watching can see. It moves on toward the crystal once no player has been within 24 blocks for 5 s, or after 30 s unseen with nothing in a clear shot.
- **Against a player it's fighting** (one who came close or hurt it): it gets cover between you, then **peeks out**, fires **2 shots** and ducks back out of sight, again and again. It never runs at you and doesn't leave its cover. With no sand left it stands and shoots.
- **Fort:** with a clear shot at the crystal and no player watching, it walls itself in with **10 sand**, 2 high on its left, right, back and back corners, **open toward the crystal**, and shoots the crystal from inside for as long as the shot stays clear.
- **Sand:** at most **24 per engineer (36 for an Elite)** for cover and forts together. It never places sand in the crystal's no-block zone, in water or lava. Sand is an ordinary block: explosions and pickaxes break it. Its pillars and bridges are cobblestone, 32 blocks (64 Elite), as before.
- **Moats:** an engineer that can already shoot the crystal over a moat stands outside and shoots; it only bridges in when your walls block its shot.

In tests the new engineer did about the same damage to the crystal as before (32 hits a minute from two engineers) and about the same to a player standing 12 blocks in front of it, but it was out of that player's sight about 80% of the time (never before). Get round its cover, or break the sand: a blast at a fort brings all of it down.

### Splitting mobs

Since 0.12.3 the pieces of a splitting mob are full siege mobs that go for the crystal (before, they stood still or wandered). Like every summon they drop nothing, give no experience and don't count toward a wave's enemies, and every clear removes them.

- **Phantom creeper:** **hitting it** replaces it with **two creepers** (20 HP each) that walk at the crystal and blow up like an ordinary creeper: blast 3, or 5 for the copies of an **Elite** phantom creeper, which are Elite Bombers themselves (elite size and blast, but still 20 HP each, not the Elite's usual 4×). The copies never split again. So a phantom creeper you hit costs you one hit plus 40 HP of copies, and two smaller blasts instead of one big one (one you never hit still blasts at 5, elite 7).
- **Turret blackout** (since 0.16.13): when a phantom creeper's own blast goes off, **every turret on the map stops for 10 seconds**: IE gun and chemical turrets and Open Modular Turrets. Those turrets glow orange, and everyone reads "A phantom creeper's blast knocked out every turret for 10 s!" above the hotbar. Another full blast starts the 10 seconds again. Tesla coils, pistons, dispensers and droppers keep working. **The copies' blasts don't do it**, and neither does a phantom creeper that's killed or split before it goes off, so hit it before it reaches your base.
- **Siamese:** **killing it** leaves its **two halves** (10 HP each) that go for the crystal like any goon. Halves are never Elite, even from an Elite siamese.

### Ropes

A roper's rope goes to the top of the wall in front of it:

- On a **flat wall**, from the top.
- Under an **overhang** up to 3 blocks above the wall's top, the rope hangs from the furthest-out block.
- On a **grooved wall** (two overhangs, one above the other), since 0.12.3 the rope goes from the highest ledge it can hang straight down to the ground from, so it hangs past the lower overhang instead of into the groove, where climbers used to get stuck.

Mobs within 12 blocks that are still outside walk to the rope and climb over. A mob on the rope climbs to the top unless it's knocked off or the rope above it is cut; one stuck under the top lets go after 20 s and looks for another way in. Since 0.12.3 the roper climbs its own rope right after shooting it (it gives up if it can't reach the rope's foot in 10 s). The rope stays until broken.

### Tunnelers

Each tunneler picks a spot between the spawn ring and the crystal, digs **4 blocks straight down** there and tunnels toward the crystal: 1 wide and 2 high (Elites 1×3), a covered tunnel, not an open trench. It digs up and **pillars to the surface** when it reaches the bedrock pyramid, comes within 5 blocks of the crystal or hits a block it can't dig; after 2 minutes underground it pillars up wherever it is. Once up, it walks and fights like any mob and only tunnels again if a wall stops it (30 s later). **Since 0.17.5 tunnelers are the only siege mobs that dig natural ground** (see [What mobs can break](#what-mobs-can-break)); built blocks they treat as before.

**Stuck under a ceiling** (since 0.12.3): a tunneler that has been blocked for 3 s with a block over its head and its target more than 3 blocks away mines and pillars straight up to the surface, without waiting the 30 s. A climb only gives up (and lifts it to the surface) after 30 s without gaining height, so a long climb carries on as long as it keeps rising.

## Flood moon mobs

Since 0.16.0. These come **only on a [flood moon](chud-nights.md#flood-moon)** and, since 0.17.0, in **campaign wave 8** (weight 0: never on a normal night, in another wave, a gate or a jockey), from the level's flood mixes. They **swim**, so they go over your walls. They can be Elites at the normal chance (1% per tier): 4× health, 2× damage and their class's elite ability from the table above. Each gets a chat line the first time it comes in a game, like other new mobs.

| Mob | Looks like | Class | Levels | HP | Dmg | Armour | Cost | Notes |
|---|---|---|---|---|---|---|---|---|
| `drowned` | Drowned | Goon | 2–10 | 20 (80) | 3 (6) | gear | 1 | 15% hold a **trident** (the mob's weapon; it doesn't drop) |
| `lionfish` | Lionfish (Cataclysm) | Goon | 2–10 | 12 (48) | 2 (4) | none | 1 | Small and fast. Since 0.16.2 lionfish come only from the flood mix, as ordinary siege mobs (in 0.16.0 every angler also brought one on a lead) |
| `deepling` | Deepling (Cataclysm) | Goon | 4–10 | 26 (104) | 4 (8) | none | 2 | |
| `guardian` | Guardian | Support | 2–10 | 30 (120) | — | none | 4 | **Tether** (since 0.16.13): it **never attacks**. Its own beam locks onto the siege mob it can see within 12 blocks with the **most max health** (a coralssus first) and switches whenever a stronger one comes into sight or it loses sight of its mob. That mob gets **Resistance III** (takes 40% of all damage), **Regeneration III** (about 1.7 health a second), **Strength III** (+9 damage) and Speed I while the beam holds, so it's very hard to kill: **kill the guardian first**. Never a Support mob, a summon or a boss. Its spikes still hurt you when you hit it. Before 0.16.13 the nearest non-Support mob got Strength II, Resistance I and Speed I, shown by particles, and the guardian also shot its beam (6 damage) |
| `elder_guardian` | Elder guardian | Support | 6–10 | 80 (320) | 8 (16) | none | 15 | **Mining Fatigue III** on players within 50 blocks (vanilla's curse), gone as soon as no elder guardian is alive |
| `deepling_priest` | Deepling priest (Cataclysm) | Support | 5–10 | 45 (180) | 3 (6) | none | 6 | Heals nearby mobs, like the medic |
| `deepling_angler` | Deepling angler (Cataclysm) | Hunter | 2–10 | 30 (120) | 4 (8) | none | 4 | Goes for players. Comes alone since 0.16.2 (no lionfish on a lead) |
| `deepling_brute` | Deepling brute (Cataclysm) | Brute | 4–10 | 60 (240) | 5 (10) | none | 6 | |
| `coral_golem` | Coral golem (Cataclysm) | Brute | 7–10 | 100 (400) | 9 (18) | none | 10 | |
| `coralssus` | Coralssus (Cataclysm) | Brute | 9–10 | 160 (640) | 10 (20) | none | 15 | The biggest flood mob |
| `deepling_warlock` | Deepling warlock (Cataclysm) | Lurker | 6–10 | 45 (180) | 4 (8) | none | 7 | Ranged caster that keeps to the spawn ring like every lurker, on the sea floor under the flood (since 0.16.7; in 0.16.2 to 0.16.6 it kept near the flood's edge) |

- **Guardians, elder guardians and deepling priests swim in:** they stop to shoot wherever they are, so on a flood moon they're pushed toward the crystal until they're within about 12 blocks.
- **Where they come from:** since 0.16.7, the sea floor in the red spawn ring (64–72 blocks from the crystal on level 10), like a normal night's mobs. In 0.16.2 to 0.16.6 they came from a band 2 to 8 blocks inside the water's edge (64–70 on level 10). See [Flood moon](chud-nights.md#flood-moon).
- **Every flood mob vanishes with every clear** (dawn, a lost night, an operator's clear), drops no items and gives double experience when killed on a flood moon. In 0.16.0 the lionfish an angler brought along was a wild mob: it stayed after dawn, dropped loot and left a lead when it broke free. Since 0.16.2 those leftovers are removed when their area loads.
- **The guardian's tether and the elder guardian's Mining Fatigue** work with every siege mob around, not only the flood moon's own.
- In a test, every flood mob spawned 18 blocks from the crystal under water came at least 5 blocks closer within 30 seconds, except the warlock, which goes back to the spawn ring.

## Late-game replacements

From the level shown, the new mob takes the old one's place in the roster: the old one stops spawning.

| From level | Out | In |
|---|---|---|
| 5 | Lumberjack (builder) | Plunderer |
| 6 | Spider | Cave spider |
| 6 | Witch | Provoker |
| 6 | Rigger | Roper |
| 6 | Wolf (savager) | Dread hound |
| 6 | Digger (miner) | Inquisitor |
| 6 | Door Knight | Bulwark |
| 6 | Sniper | Railgunner |
| 7 | Zombie | Husk |
| 7 | Skeleton | Stray |
| 7 | Creeper | Phantom creeper |
| 7 | Vindicator | Wither skeleton |

**Since 0.16.13** the Digger, Door Knight and sniper hand over on level 6 (it was level 7). **Dread hound and savager swapped in 0.12.3:** the savager became the early hunter and the dread hound the tougher late one. Since 0.16.13 the early hunter is the **wolf** (levels 2–5, 15 HP, 5 damage; the savager model had 20 HP) and the dread hound has 30 HP (40 before; 7 damage).

## Inactive mobs

These were in earlier builds and are no longer in the game: nothing spawns them (their mods are still in the pack).

| Mob | Last in | Was | Notes |
|---|---|---|---|
| Piglin brute | 0.11.0 | Brute | Wave 4 in 0.11.0 |
| Skeleton thrasher, zombie bruiser, barrel zombie, fallen chaos knight | 0.11.0 | Brutes | |
| Ravager (as a Brute) | 0.11.0 | Brute | Ravagers are only the **Wall Wrecker** now (and the Siege Ram boss, in wave 2 until 0.17.0) |
| Ignited berserker, aptrgangr | 0.11.0 | Brutes | |
| Kobolediator | 0.11.0 | Brute (giant wall wrecker) | Waves 7, 9 and 10 in 0.11.0 |
| Draugr | 0.11.0 | Goon | The deepling and deepling brute, which left with it, are back since 0.16.0 as [flood moon mobs](#flood-moon-mobs) |
| Decaying zombie, decrepit skeleton, zombie clown, pumpkin dunce | 0.11.0 | Goons | |
| Armoured zombie | 0.11.0 | Goon | Its iron helmet and chainmail became the zombie's level-based gear |
| Undead pillager (as a goon), crossbow sniper | 0.11.0 | Goon / Lurker | The undead pillager is the sniper now |
| Lumberjack, termite (as miners) | 0.11.0 | Miners | The lumberjack model is the builder (the Lumberjack) now |
| Endermaptera | 0.11.0 | Hunter | |
| Hexer | 0.11.0 | Lurker | Removed in 0.12.0 |
| Catacomb zombie | 0.9.1 | Goon | Replaced by the armoured zombie in 0.9.2 |
| Bridge egg (a builder's item, not a mob) | 0.12.0 | | Removed in 0.12.1: builders only pillar and bridge now |
| Archivist | 0.16.12 | Support | Enchanted other mobs and levitated players. Levels 6–10 and campaign wave 6; removed in 0.16.13. One left in an old world is removed when its area loads |
| Aquifer (drowned) | 0.16.3 | Support | Put out fire, turned lava into cobblestone and swam up walls on water columns. Only in campaign waves 2, 5 and 7 from 0.14.0; removed in 0.16.4. The flood moon's `drowned` looks the same |

## Bosses

**Since 0.17.0 every campaign wave has a new boss.** Each has its own health for your team size and its own damage to you and to the crystal, the same for any team size:

| Wave | Boss (`/cs spawn` name) | From | HP for 1 / 2 / 3 / 4 players | Damage to you | Damage to the crystal | Music |
|---|---|---|---|---|---|---|
| 1 | Umvuthi, the Sunbird (`umvuthi`) | Mowzie's Mobs | 220 / 330 / 440 / 550 | ×0.5 | ×5 | its own theme |
| 2 | Frostmaw (`frostmaw`) | Mowzie's Mobs | 360 / 540 / 720 / 900 | ×0.6 | ×1.2 | its own theme |
| 3 | Ender Guardian (`ender_guardian`) | Cataclysm | 490 / 740 / 980 / 1,230 | ×0.65 | ×1.2 | its own theme |
| 4 | Scylla (`scylla`) | Cataclysm | 750 / 1,130 / 1,500 / 1,880 | ×0.7 | ×1.6 (×1.9 before 0.17.1) | its own theme |
| 5 | The Dead King (`dead_king`) | Iron's Spells | 960 / 1,440 / 1,920 / 2,400 | ×0.8 | ×0.65 (×0.8 before 0.17.1) | its own theme |
| 6 | The Invoker (`invoker`) | Illager Invasion | 1,210 / 1,820 / 2,420 / 3,030 | ×0.85 | ×1.5 | none (its mod has none) |
| 7 | The Harbinger (`harbinger`) | Cataclysm | 1,700 / 2,550 / 3,400 / 4,250 | ×0.9 | ×1.7 | its own theme |
| 8 | The Leviathan (`leviathan`) | Cataclysm | 2,070 / 3,110 / 4,140 / 5,180 | ×0.95 | ×1.6 | its own theme |
| 9 | Ancient Remnant (`ancient_remnant`) | Cataclysm | 2,500 / 3,750 / 5,000 / 6,250 | ×1 | ×1.4 | its own theme |
| 10 | Echo of Tyros, First Flamebearer (`tyros`) | Iron's Spells | 2,970 / 4,460 / 5,940 / 7,430 | ×1 | ×0.7 (×1.2 before 0.17.1) | its own theme |

- **Health:** the 1-player number, +50% for each extra player, rounded to 10. It's set so that one player with the level's expected weapon needs about 45 seconds of hits at wave 1, up to about 108 seconds at wave 10; a bigger team has more health to get through but more players hitting.
- **Above 1,024 health:** Minecraft can't give a mob more than 1,024 max health. A boss meant to have more gets 1,024 and takes proportionally less damage from every hit, so it takes exactly as many hits as its full health. Its health bar shows the real share left; the number you see in Jade or similar is out of 1,024.
- **Damage to you:** that many times its own mod's damage, scaled to the armour the level allows (leather on wave 1, netherite on waves 9 and 10).
- **Damage to the crystal:** set so that a boss on its own, with nobody fighting it, takes the crystal in about 100 seconds at the [recommended max HP](crystal.md) for its wave (98 to 114 seconds as measured on a test server). Umvuthi is the exception: its beam alone takes wave 1's crystal in about 3½ minutes. What a boss summons (the Dead King's skeletons, the Invoker's vexes, Tyros's citadel keepers, Umvuthi's Umvuthana) does its own damage on top, the same whatever the boss's multiplier: the Invoker's vexes do most of its damage to the crystal, and Tyros's keepers almost as much as Tyros itself.
- **Since 0.17.1** Scylla hits the crystal about 16% softer, the Dead King about 19% and Tyros about 42%, after every boss's damage to the crystal was measured: those three took it in 74 to 84 seconds. Tyros's keepers hit as hard as before.
- **The Commander** says where the boss comes from 5 seconds before it arrives ("[Commander] Umvuthi the Sunbird comes from the WEST in 5 seconds!"), with a raid horn and a portal cloud there. The boss spawns in the middle of the spawn ring with a portal cloud and the wither's spawn sound.
- **Music:** a boss with a theme of its own plays it on the music channel, on a loop, while it lives; it stops when the boss dies or the wave ends. The Invoker has none. Turn up the Music slider to hear it.
- **Umvuthi can't move.** It lands 24 blocks from the crystal, within reach of its **sun beam**, and stays there: it can't be pushed or knocked back (it's put back if anything moves it). It turns to the crystal and fires the beam at it 2 seconds after it lands and then about every 11.5 seconds, at any health, so go out and kill it. Its Umvuthana followers gather round the crystal.
- **Tyros rises out of the ground** with its own animation before it fights, and **Frostmaw** wakes up when it arrives.
- **Health bars:** every one of these bosses has its own mod's bar, under the crystal's. A mod's bar shows only to players near the boss.

Bosses come only in their campaign wave, never in Chud Nights or gates. Operators can test any wave's boss with `/wave boss <n> [players]`, as in its wave, or spawn bosses with `/cs boss` with their own mod's health and damage (see [Testing bosses](commands.md#testing-bosses)).

**Before 0.17.0** the wave bosses were Sir Pumpkinhead, the Siege Ram, Krampus, the Invoker, the Netherite Monstrosity, Lord Pumpkinhead, Ignis, the Harbinger, Maledictus and the Dead King, with fixed health (164 up to 1,016) for any team size, hitting the crystal exactly as hard as an unarmoured player. Sir Pumpkinhead, the Siege Ram, Krampus and Lord Pumpkinhead are in no wave now; nor are the Netherite Monstrosity, Ignis and Maledictus, which `/cs boss` can still spawn.

**Testing mobs:** spawn eggs make ordinary mobs that ignore the crystal. Use the debug book or `/cs spawn <mob> [count] [elite]` (see [Commands](commands.md)).
