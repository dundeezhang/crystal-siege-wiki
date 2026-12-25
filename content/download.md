[Download pack {{clientPack}}]({{mrpack}}){button primary} [All releases]({{repo}}/releases){button}

**Client pack 0.5.0** (**required**; 0.4.0 and older can't join any more): 0.4.0's mods without **SecurityCraft**, which left the game with server build 0.10.0. It includes **Open Modular Turrets** for the turrets (see [Defenses](defenses.md#turrets)), and it still hides the Improved Mobs "Difficulty" number in the top-left corner. · Minecraft 1.21.1 · NeoForge 21.1.265 · Java 21 · give the game **4 GB** of RAM · server `{{server}}` (whitelisted)

The `.mrpack` is a 1.4 MB Modrinth modpack file. Your launcher downloads 47 of the 48 client mods from Modrinth and checks every file's hash, so you always get exactly the versions the server runs. Open Modular Turrets isn't on Modrinth, so it's included in the file itself.

**When you join, accept the server resource pack.** It holds the game's look: the crystal, menus, items, mobs and buildings. Without it everything works, with plain items and words.

## Prism Launcher (recommended)

1. **Add Instance → Import**.
2. Paste the download link above (or Browse to the downloaded file) and press **OK**. Prism downloads Minecraft, NeoForge and the mods.
3. **Edit → Settings → Java**: Java 21, maximum memory 4096 MB.
4. Launch. The server is already in your multiplayer list as *Crystal Siege Playtest*.

## Modrinth App

1. **+ (Create an instance) → Import from file** and pick the downloaded `.mrpack`.
2. Set memory to 4 GB in the instance settings, then play.

## CurseForge app

The CurseForge app **cannot import `.mrpack` files**, and most of these mods are pinned from Modrinth, so there is no public CurseForge profile. Ask the server admin for the private **CurseForge ZIP**, then:

1. In the CurseForge app open **Minecraft → Create Custom Profile → import** (the small link at the top of the dialog).
2. Choose the ZIP. It creates the profile with the right NeoForge version and all mods.
3. Profile options (⋮) → **Profile Options**: allocate 4 GB of RAM.
4. Launch and join `{{server}}` (no port needed).

Prefer not to wait? Install Prism Launcher and use the `.mrpack` above: it works the same for everyone.

## Updating

Each pack version gets a new release. Import the new file as a new instance (or profile) and copy over your own settings; the server needs the matching version.

**Updated an existing instance instead?** Old mod files can stay behind, and the server then refuses you with *"Channel of mod … failed to connect: This channel is missing on the server side, but required on the client!"*. Click **Open Mods Folder** on that screen (or open the instance's `mods` folder) and delete every mod the current pack removed, then restart the game. From 0.2.0 to 0.3.0, delete these if present:

- `ritchiesprojectilelib-2.1.2+mc.1.21.1-neoforge.jar` (Ritchie's Projectile Library)
- `createbigcannons-5.11.7+mc.1.21.1.jar` (Create Big Cannons)
- `create-1.21.1-6.0.10.jar` (Create)

Each release's notes list the mods it removes.

**From 0.4.0 to 0.5.0** one mod is removed (SecurityCraft) and nothing is added, but you **must** update: the server refuses 0.4.0 with *"This channel is missing on the server side, but required on the client!"*. Import 0.5.0 as a new instance, or in your 0.4.0 instance delete `[1.21.1] SecurityCraft v1.10.2.1.jar` from the `mods` folder (that's the only difference). SecurityCraft blocks and items in the world and in your inventory are gone.

**From 0.3.x to 0.4.0** nothing is removed and one mod is added (Open Modular Turrets), but you **must** update: the server refuses 0.3.x clients. **Disconnected while joining, with a message about missing registry entries mentioning `openmodularturrets`?** You launched your old 0.3.x instance: start the 0.4.0 one instead. Import 0.4.0 as a new instance and copy over your `options.txt` for your settings and keybinds.

**From 0.3.0 to 0.3.1** no mods change, so you didn't need to update. To hide the difficulty number in your 0.3.0 instance instead: in game, **Mods → Improved Mobs → Config**, turn **Show Difficulty** off. Or open the instance's `config/improvedmobs/client.toml` and change `"Show Difficulty" = true` to `"Show Difficulty" = false`.
