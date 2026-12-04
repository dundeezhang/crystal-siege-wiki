---
title: Changelog, page 4
nav_exclude: true
---

# Changelog
{: .no_toc }

<nav class="cl-pager" data-cl-pager aria-label="Changelog pages" markdown="0"><a class="cl-prev" href="changelog-3.html" rel="prev">←<span class="cl-word">&nbsp;Newer</span></a><ol class="cl-pages"><li><a href="changelog.html" title="0.4.1 · 0.4.0"><span class="cl-num">1</span><span class="cl-label">0.4.1 · 0.4.0</span></a></li><li><a href="changelog-2.html" title="0.3.6 · 0.3.5"><span class="cl-num">2</span><span class="cl-label">0.3.6 · 0.3.5</span></a></li><li><a href="changelog-3.html" title="0.3.4 · 0.3.1–0.3.3"><span class="cl-num">3</span><span class="cl-label">0.3.4 · 0.3.1–0.3.3</span></a></li><li><a href="changelog-4.html" title="0.3.0 · 0.2.1" aria-current="page"><span class="cl-num">4</span><span class="cl-label">0.3.0 · 0.2.1</span></a></li><li><a href="changelog-5.html" title="0.2.0 · 0.1.0"><span class="cl-num">5</span><span class="cl-label">0.2.0 · 0.1.0</span></a></li></ol><span class="cl-where">Page 4 of 5 · 0.3.0 · 0.2.1</span><a class="cl-next" href="changelog-5.html" rel="next"><span class="cl-word">Older&nbsp;</span>→</a></nav>

Older versions, newest first. Use the arrows, the page numbers or ← / → on your keyboard.

## Server build 0.3.0 (December 3, 2026)
- **Chud Nights:**
  - continuous spawns all night, a title at nightfall, cleanup and bags by kills at dawn;
  - a failed night leaves the crystal at 90% of its nightfall HP;
  - difficulty 1.0 + 0.1 per night, with stage baselines of 1.0 + 0.5 per stage;
  - a campaign wave is forced after 15 nights.
- **Campaign waves** with `/campaign start`. Night is frozen until the wave is won or lost, then the next morning begins.
- `/skipday` (alias `/ready`): a majority vote to skip to sunset.
- `/start game [again]`. After the start, players can't set a spawn (beds, anchors and `/spawnpoint` are cancelled) and can't build within 3 blocks of the crystal.
- Bedrock under the crystal (later a 5×5 pad).
- **Mob behaviour:**
  - Mobs fight back when hit (5-second aggro, 16-block leash).
  - Creepers go for players within 5 blocks, and a creeper stuck at a wall for 2 seconds ignites.
  - Snipers stand on pillars from night 6 and shoot up to 96 blocks.
  - Builders bridge gaps and pillar up walls from night 4.
- Gear from bags uses a base material that follows its rarity (stone/leather → chainmail → iron → diamond → netherite).
- A won wave removes all of its leftover mobs.
- Sidebar shows the stage, night count and timer, chud difficulty and crystal HP.

## Server build 0.2.1 (December 3, 2026)
- New "real game" world: survival, no structures, flat plains around 0,0.
- **Sidebar** (sent by the server; no client mod needed) replaces the difficulty text that overlapped the minimap.
- **`/startgame`:** places the crystal at 0,0, makes it everyone's spawn, clears bed spawns, teleports everyone there and starts the clock. The clock stays frozen at morning until then.
- Hostile **reinforcement spawns** (zombies calling for help) are blocked.
- **Loot bags became the only source of supplies** after the start: food plus building blocks, metals, mod parts, mob drops, seeds, ammo and enchanting supplies, with more and bigger stacks in better bags.

<nav class="cl-pager" data-cl-pager aria-label="Changelog pages" markdown="0"><a class="cl-prev" href="changelog-3.html" rel="prev">←<span class="cl-word">&nbsp;Newer</span></a><ol class="cl-pages"><li><a href="changelog.html" title="0.4.1 · 0.4.0"><span class="cl-num">1</span><span class="cl-label">0.4.1 · 0.4.0</span></a></li><li><a href="changelog-2.html" title="0.3.6 · 0.3.5"><span class="cl-num">2</span><span class="cl-label">0.3.6 · 0.3.5</span></a></li><li><a href="changelog-3.html" title="0.3.4 · 0.3.1–0.3.3"><span class="cl-num">3</span><span class="cl-label">0.3.4 · 0.3.1–0.3.3</span></a></li><li><a href="changelog-4.html" title="0.3.0 · 0.2.1" aria-current="page"><span class="cl-num">4</span><span class="cl-label">0.3.0 · 0.2.1</span></a></li><li><a href="changelog-5.html" title="0.2.0 · 0.1.0"><span class="cl-num">5</span><span class="cl-label">0.2.0 · 0.1.0</span></a></li></ol><span class="cl-where">Page 4 of 5 · 0.3.0 · 0.2.1</span><a class="cl-next" href="changelog-5.html" rel="next"><span class="cl-word">Older&nbsp;</span>→</a></nav>
