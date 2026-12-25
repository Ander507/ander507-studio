---
title: Troubleshooting
description: Fixes for the most common problems.
icon: bug
order: 3
---

## Marks do not show

Check these in order:

1. *Chalkline on* and *Show markers in the world* on the **Mark** page.
2. *Recording mode* is off.
3. The profile and group are visible.
4. The mark is within the marker distance, 96 blocks by default.
5. Nothing is in front of it. Marks are hidden behind blocks on purpose.

## The mark key does nothing

A message above the hotbar says why, for example that no block is in reach or that the profile is locked. If there is no message, another mod may have the key. See [Keys](../configuration/keys.md).

## My marks are gone

Marks belong to one world or server. If the address of a server changed, Chalkline sees a new place. Open **Share**, **This world** and double-click the old set to use it here.

## The saved markers could not be read

Open the menu and restore a backup. See [Files and backups](files.md#backups).

## The game does not start

- On Fabric, check that Fabric API is in `mods`.
- Check that the file is for your loader and your exact Minecraft version.

## It looks wrong with shaders or another renderer

Chalkline has not been tested with Sodium, Iris or shader packs yet, so problems there are possible.
