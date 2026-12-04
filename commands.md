---
title: Commands
nav_order: 10
---

# Commands
{: .no_toc }

**Everyone:**

| Command | What it does |
|---|---|
| `/skipday` (or `/ready`) | Vote to skip the day to sunset (majority; daytime only). `/skipday cancel` withdraws, `/skipday status` shows votes. |
| `/campaign start` | Start this stage's campaign wave early (not during an active Chud Night). |
| `/crystal …` | `status` (position and HP), `give`, `here`, `tp`, `remove`. |
| `/wave list`, `/wave status` | List the handcrafted waves; progress of a running wave. |
| `/bag …` | Loot bag tests (section 8). |
| `/kit …`, `/survival`, `/creative`, `/spectate`, `/heal` | Playtest helpers (open to everyone while we test). |

**Server operators:**

| Command | What it does |
|---|---|
| `/start game` | Start the game: crystal at 0,0, everyone's spawn, Day 1. `/start game again` resets nights, difficulty and the crystal. |
| `/cs book` | The **debug book**: click any mob to spawn it with its real AI, or ×5; last page has test tools. |
| `/cs preset <name> [count]` | Spawn a preset at your position (list below). Test mobs stay until `/cs clear`. |
| `/cs spawn <entity> [count] [role] [tool]` | Spawn any mob as a crystal-hunting test mob. Role: goon, sapper, bomber, brute, builder, caster, hunter_flyer, siege_flyer. Tool: none, pickaxe, axe, sword. |
| `/cs status` | Night, stage, nights this stage, difficulty, chuds alive, kills. |
| `/cs difficulty <d>`, `/cs stage <n>`, `/cs nights <n>` | Set Chud difficulty, stage (resets to its baseline) or the night count. |
| `/cs campaign start`, `/cs clear` | Start the campaign wave; remove all chud and test mobs. |
| `/skipday force` | Skip to sunset without a vote. |
| `/crystal heal`, `/crystal sethp <1–2000>`, `/crystal invulnerable true` or `false` | Crystal test tools. |
| `/wave <1–5>`, `/wave stop` | Run or stop a handcrafted wave as a **test wave**. |
| `/pt …` | Old sandbox labs, eggs and showcase tools. |

**Presets** (`/cs preset <name>` or the debug book):

| Page | Presets |
|---|---|
| Chud Night | zombie, spider, skeleton, creeper, sapper, husk, stray, builder, witch, sniper |
| Wave mobs | vindicator, ravager, blaze, ghast, phantom, vex, pyromancer, cryomancer, pillager |
| Bosses | siege_ram, invoker, monstrosity (with the fair, telegraphed AI) |

Snipers spawn 10 blocks further from the crystal than you, on their pillar. Flyers spawn in the air.
