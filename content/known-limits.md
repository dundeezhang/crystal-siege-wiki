**Not yet confirmed in real games** (tested on an empty test server; only the first few Chud Nights have been played on the live server so far):

- The crystal menu and trader screens (chest screens), Skip day and Start campaign buttons.
- Aggro rules against real players: hit ranges, proximity, leash, the locked-on halving.
- Gear tiers across many bags and the Legendary/Mythic announcements, Trader Eggs and purchases.
- Elite visuals (size, gold names), the red ring particles, boss health bars, the crystal bar colours.
- Aquifer water columns on real walls; defusers on real traps; jammers against real turrets.
- The 0.8.0 to 0.9.4 additions with a real client (tested on a test server only): bamboo spikes, the rope Support, reworked Gate Pearls, the pause, the kill-point split of the pot.
- The 0.5.0 additions with a real client: votes, the Crystal Keeper shop, Fill Balls, Blueprints and their preview, Gate Pearls, the new builders and the tunneler on real walls, jockeys.
- The grave accessory re-equip (0.6.2, refined in 0.6.3) hasn't been tested with a real client.
- Open Modular Turrets haven't been tested with a real client, in a real night with players, nor with no limit on how many fire.
- The 0.10.0 changes with a real client: mob intelligence (dumb and smart creepers on real bases), mobs climbing ropes to the top, rigger ladders, ghasts and demomen firing at the crystal behind walls.
- The 0.11.0 changes with a real client: the new defense kits and generators, IE turrets on a lever, traders and keepers on beds, the new Fill Ball fill, spent cartridges being cleared.
- The 0.12.0 changes with a real client: the new mob looks, late-game replacements, the shulker and alchemist, elite brutes breaking doors and gates, the elite guarantees in Chud Nights, `/cs areareset`.
- The 0.12.1 changes with a real client: summons attacking the crystal, the reworked tunnelers, plunderer staircases, rigger ladders and roper ropes on real walls, builders covering lava and pits, defusers on real traps, sniper and railgunner aim against moving players.
- The 0.12.2 changes with a real client (tested on a test server only): gate pearls used on a block, the mining sounds and how far they carry, the experience from opening bags, the "Thanks for playing" book, the redstone reminder in chat and the Crystal Keeper's deal lines, an IE gun turret firing high-explosive rounds next to itself, old stone brick and Floor/Roof Blueprints renaming themselves.
- The 0.12.3 changes with a real client (tested on a test server only): phantom creeper copies and siamese halves (their names, sizes and blasts as you see them), inquisitors in 1×2 holes and Elite Wall Wreckers on real walls, boxed-in creepers, rigger swords, ropers on grooved walls, ranged mobs stepping aside, tunnelers digging out, the illusioner's blindness, and how fast dread hounds and savagers really are. Whether a phantom creeper also splits when a turret, trap or fire hurts it (not only a player) is unconfirmed.
- The 0.12.4 changes in a real game (seen in a real client on a test server only: tiered egg names and tooltips, trader and keeper names, a trader's first two trades, buying the self-defense and its upgrade rows in the keeper menu, its lines in the crystal menu). Not yet seen in a client: the self-defense blast itself (its particles and sound), mobs breaking doors, the Wall Wrecker's cracks. Only a zombie was tested going through a door; which other mobs break doors follows their size. Whether a builder's plank bridge over lava catches fire hasn't been checked.
- The 0.12.5 changes in a real game (tested on a test server; the lit chemical thrower, the full barrels and the slower Wall Wrecker were also seen in a real client). Not yet checked: the countdown's new chime by ear, a bedless trader walking into real danger, natural deepslate underground, the slower Wall Wreckers in every wave they're in, the vex change in a fight, and how fast you use up a full fuel barrel.
- The 0.13.0 changes in a real game. Seen in a real client on a test server: gear tooltips with the new affixes, sockets and the "ignores X% of durability damage" line, and every test base as placed. Not yet seen in a client: gems, sigils, workstations and shelves from real bags, socketing, salvaging and reforging with the new affix counts, the gem name colours, the new experience from mobs in a real fight, and the new trades. The test bases haven't been played from by real players, and `moats`, `floors` and `walls-high` haven't had a wave sent at them.
- The 0.13.1 changes in a real game. Seen in a real client on a test server: the Blueprint preview with orange marks, a concrete Wall built over weaker blocks, and the craters TNT and creepers leave with only a few blocks dropped. Not yet checked: each mod's own blasts one by one (IE high-explosive cartridges, Supplementaries cannons and bombs, boss attacks) and how many blocks a team gets back in a real fight. Boss attacks that break blocks without an explosion (some Cataclysm attacks) don't follow the new drop chance.

**Known limits of this build:**

- **The moon stays white on a blood moon.** The server can't recolour the sky without a client mod; the blood moon is shown by the title, chat and the sidebar.
- **The spawn ring is marked with red dust**, visible within 48 blocks, not a ground tint. Explosions and mob building still change blocks inside it; only players are stopped.
- **"Legendary" needs the server resource pack** (accept it when you join). Without it the rarity shows as `rarity.crystalsiege:legendary`. Gear rolled before 0.4.0 keeps its old colours.
- **Taunting tanks can't force turrets to target them**; they soak half the damage aimed at mobs near them instead.
- **Jammers** stop IE turrets and tesla coils, Open Modular Turrets, pistons, dispensers and droppers anywhere in the world; other redstone (lamps, doors, TNT) still works.
- **Bosses use their own mod's AI** (only the Netherite Monstrosity has our fair version). Cataclysm bosses keep their built-in damage caps and drift back toward where they spawned.
- **Elite brutes** break doors, gates and anything weaker than bricks in their path (stone bricks included since 0.12.2); bricks and harder blocks still stop them.
- **Merchants** that survive until dawn or the end of the wave keep what they drained and vanish. The balance never goes below 0.
- **Kill credit** goes to the player who landed the killing blow. Turret, trap and lava kills still add to the team pot (more Goon Bags at payout), but not to anyone's share weight.
- **The bedrock pyramid** fills everything under the crystal down to the bottom of the world, 269 blocks wide at the bottom; ores and caves there are gone.
- **The crystal starts at 500 max HP** and later levels hit it up to ×10.6 harder (bosses ×5 more). Without Crystal Keeper upgrades, late waves will break it fast.
- **Blueprint previews are particle outlines,** not a full hologram of the blocks like Litematica; that needs a client mod.
- **Siege hardness is for mobs and explosions only.** Your own mining speed is vanilla, so deepslate and concrete don't take longer for you to break.
- **Jammers have no markers.** Their effect flickers on and off at random; find them in the spawn ring.
- **Some gear gets one affix fewer than the rarity table** when its item has no affix of that kind left to give (armour has few abilities, so Mythic armour most often). The piece is otherwise normal. See [Weapons](weapons.md#apotheosis-main-late-game-power).
- **Open Modular Turrets bundles omlib, an alpha library.** It ran without errors on the test server, but it's less proven than the rest of the pack.
- **Mob names** show when you look at a mob (and in Jade), not above every mob all the time (bosses always show their name).
- **Client pack 0.5.0 is required** (SecurityCraft removed); 0.4.0 and older clients can't join.
