---
title: Installation
description: What you need and where the file goes.
icon: download
order: 2
---

## Download

Get it from [CurseForge](https://www.curseforge.com/minecraft/mc-mods/chalkline) or [GitHub](https://github.com/Ander507/Chalkline/releases). The files are the same version.

> [!NOTE]
> Modrinth is still reviewing Chalkline. That page is not open yet.

> [!NOTE]
> This is a test version, 1.0.0-rc.1: the last step before the finished 1.0. It was tested in singleplayer on Windows. Servers and other mods are not tested yet, see [Supported versions](supported-versions.md). Your marks are saved in `config/chalkline`, not in your world.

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
