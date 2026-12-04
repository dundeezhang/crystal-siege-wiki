---
title: Download
nav_order: 1.5
---

# Download the modpack
{: .no_toc }

**Client pack 0.3.0**, required since server build 0.4.0 (Create and Create Big Cannons removed; the 0.2.0 pack can't join any more) · Minecraft 1.21.1 · NeoForge 21.1.265 · Java 21 · give the game **4 GB** of RAM · server `mc.dhz.app:28173` (whitelisted)

[Download Crystal-Siege-Playtest-0.3.0.mrpack](https://github.com/dundeezhang/crystal-siege-wiki/releases/download/v0.3.0/Crystal-Siege-Playtest-0.3.0.mrpack){: .btn .btn-primary }
[All releases](https://github.com/dundeezhang/crystal-siege-wiki/releases){: .btn }

The `.mrpack` is a 9 KB Modrinth modpack file. It contains no mods itself: your launcher downloads all 48 client mods from Modrinth and checks every file's hash, so you always get exactly the versions the server runs.

**When you join, accept the server resource pack.** It only adds the name of the new Legendary gear rarity.

## Prism Launcher (recommended)

1. **Add Instance → Import**.
2. Paste the download link above (or Browse to the downloaded file) and press **OK**. Prism downloads Minecraft, NeoForge and the mods.
3. **Edit → Settings → Java**: Java 21, maximum memory 4096 MB.
4. Launch. The server is already in your multiplayer list as *Crystal Siege Playtest*.

## Modrinth App

1. **+ (Create an instance) → Import from file** and pick the downloaded `.mrpack`.
2. Set memory to 4 GB in the instance settings, then play.

## CurseForge app

The CurseForge app **cannot import `.mrpack` files**, and these mods are pinned from Modrinth, so there is no public CurseForge profile. Ask the server admin for the private **CurseForge ZIP**, then:

1. In the CurseForge app open **Minecraft → Create Custom Profile → import** (the small link at the top of the dialog).
2. Choose the ZIP. It creates the profile with the right NeoForge version and all mods.
3. Profile options (⋮) → **Profile Options**: allocate 4 GB of RAM.
4. Launch and join `mc.dhz.app:28173` (type the port).

Prefer not to wait? Install Prism Launcher and use the `.mrpack` above: it works the same for everyone.

## Updating

Each pack version gets a new release. Import the new file as a new instance (or profile) and copy over your own settings; the server needs the matching version.

**Updated an existing instance instead?** Old mod files can stay behind, and the server then refuses you with *"Channel of mod … failed to connect: This channel is missing on the server side, but required on the client!"*. Click **Open Mods Folder** on that screen (or open the instance's `mods` folder) and delete every mod the current pack removed, then restart the game. From 0.2.0 to 0.3.0, delete these if present:

- `ritchiesprojectilelib-2.1.2+mc.1.21.1-neoforge.jar` (Ritchie's Projectile Library)
- `createbigcannons-5.11.7+mc.1.21.1.jar` (Create Big Cannons)
- `create-1.21.1-6.0.10.jar` (Create)

Each release's notes list the mods it removes.
