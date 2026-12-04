---
title: Changelog, page 3
nav_exclude: true
---

# Changelog
{: .no_toc }

<nav class="cl-pager" data-cl-pager aria-label="Changelog pages" markdown="0"><a class="cl-prev" href="changelog-2.html" rel="prev">←<span class="cl-word">&nbsp;Newer</span></a><ol class="cl-pages"><li><a href="changelog.html" title="0.4.1 · 0.4.0"><span class="cl-num">1</span><span class="cl-label">0.4.1 · 0.4.0</span></a></li><li><a href="changelog-2.html" title="0.3.6 · 0.3.5"><span class="cl-num">2</span><span class="cl-label">0.3.6 · 0.3.5</span></a></li><li><a href="changelog-3.html" title="0.3.4 · 0.3.1–0.3.3" aria-current="page"><span class="cl-num">3</span><span class="cl-label">0.3.4 · 0.3.1–0.3.3</span></a></li><li><a href="changelog-4.html" title="0.3.0 · 0.2.1"><span class="cl-num">4</span><span class="cl-label">0.3.0 · 0.2.1</span></a></li><li><a href="changelog-5.html" title="0.2.0 · 0.1.0"><span class="cl-num">5</span><span class="cl-label">0.2.0 · 0.1.0</span></a></li></ol><span class="cl-where">Page 3 of 5 · 0.3.4 · 0.3.1–0.3.3</span><a class="cl-next" href="changelog-4.html" rel="next"><span class="cl-word">Older&nbsp;</span>→</a></nav>

Older versions, newest first. Use the arrows, the page numbers or ← / → on your keyboard.

## Server build 0.3.4 (December 4, 2026)
- Passive crystal regeneration (2 HP/s after 10 seconds without damage) removed, so the failed-night penalty sticks. Starting a wave still refilled the crystal. (0.4.0 brought back a much slower regeneration and removed the refill.)

## Server builds 0.3.1–0.3.3 (December 3, 2026)
- **Debug book** for operators (`/cs book`): clickable presets that spawn every Chud Night, wave and boss mob with their real AI, plus tool links.
- **Harder Chud Nights:**
  - spawn rate 16 points per minute × difficulty^1.5, scaled by the number of players;
  - alive cap of 30 + 10 per night, up to 80;
  - chuds get +15% HP and +10% damage per difficulty point above 1.
- **Barbed wire wears out:** every mob touching it adds wear, shown as breaking cracks, until the block breaks with no drop. Durability: Simply Traps ivy 40, iron 60, Immersive Engineering razor wire 100.
- **Fixes:**
  - A night no longer gets cancelled when the crystal's chunk unloads.
  - A night interrupted by a restart now resumes ("Chud Night n resumes").

<nav class="cl-pager" data-cl-pager aria-label="Changelog pages" markdown="0"><a class="cl-prev" href="changelog-2.html" rel="prev">←<span class="cl-word">&nbsp;Newer</span></a><ol class="cl-pages"><li><a href="changelog.html" title="0.4.1 · 0.4.0"><span class="cl-num">1</span><span class="cl-label">0.4.1 · 0.4.0</span></a></li><li><a href="changelog-2.html" title="0.3.6 · 0.3.5"><span class="cl-num">2</span><span class="cl-label">0.3.6 · 0.3.5</span></a></li><li><a href="changelog-3.html" title="0.3.4 · 0.3.1–0.3.3" aria-current="page"><span class="cl-num">3</span><span class="cl-label">0.3.4 · 0.3.1–0.3.3</span></a></li><li><a href="changelog-4.html" title="0.3.0 · 0.2.1"><span class="cl-num">4</span><span class="cl-label">0.3.0 · 0.2.1</span></a></li><li><a href="changelog-5.html" title="0.2.0 · 0.1.0"><span class="cl-num">5</span><span class="cl-label">0.2.0 · 0.1.0</span></a></li></ol><span class="cl-where">Page 3 of 5 · 0.3.4 · 0.3.1–0.3.3</span><a class="cl-next" href="changelog-4.html" rel="next"><span class="cl-word">Older&nbsp;</span>→</a></nav>
