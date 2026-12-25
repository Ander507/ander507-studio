---
title: Installation
description: What you need and where the file goes.
icon: download
order: 2
---

## Download

- [GitHub](https://github.com/Ander507/Chalkline/releases)
- [Modrinth](https://modrinth.com/mod/chalkline)
- [CurseForge](https://www.curseforge.com/projects/1904263)

> [!NOTE]
> Modrinth and CurseForge are still reviewing Chalkline, so those two pages open when it is approved. Until then, use GitHub.

> [!IMPORTANT]
> Do not trust a file from anywhere else.

## Pick the right file

There is one file for each mod loader and Minecraft version. The name says which: `chalkline-fabric-1.0.0-rc.1+mc26.4.1.jar` is for Fabric on 26.4.1. [Supported versions](supported-versions.md) lists what has been tested.

## Fabric

1. Install Fabric Loader for your Minecraft version.
2. Put Fabric API in the `mods` folder. Chalkline does not start without it.
3. Put the Fabric file of Chalkline in the same folder.
4. Start the game with the Fabric profile.

## NeoForge

1. Install NeoForge for your Minecraft version.
2. Put the NeoForge file of Chalkline in the `mods` folder.
3. Start the game with the NeoForge profile.

## Check that it works

Join a world and press [[I]]. The Chalkline menu opens. If it does not, another mod may use the same key. See [Keys](../configuration/keys.md).

## Remove it

Delete the file from `mods`. Your marks stay in `config/chalkline`, so they are back if you install it again. Delete that folder too if you want them gone.
