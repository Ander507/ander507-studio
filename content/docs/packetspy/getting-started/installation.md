---
title: Installation
description: Install Fabric or NeoForge, pick the right jar and open the web page.
icon: download
order: 2
---

## Requirements

- Minecraft Java Edition 1.21 to 1.21.11, or 26.1 to 26.4.1
- One of these mod loaders:
  - [Fabric Loader](https://fabricmc.net/use/) with [Fabric API](https://modrinth.com/mod/fabric-api) for your exact Minecraft version
  - [NeoForge](https://neoforged.net/), with nothing else to install
- Java 21 for 1.21.x, Java 25 for 26.x

## Install

1. Install Fabric Loader and Fabric API, or NeoForge, for your Minecraft version.
2. Download the jar that covers your version from [Modrinth](https://modrinth.com/mod/packet-spy/versions). NeoForge jars have `neoforge` in the name. See [Supported versions](../help/supported-versions.md).
3. Put the jar in your `.minecraft/mods` folder.
4. Start the game.

If you pick the wrong jar, the game refuses to load it and tells you.

## Open the web page

In game, press [[F12]]. Your browser opens the PacketSpy page. You can also open this address yourself:

```
http://127.0.0.1:8888
```

Join a world or a server. Its traffic shows up in the list.

[[F9]] [marks a moment](../using/web-page.md#marks) in the packet list. You can change both keys in Minecraft's controls settings.

> [!NOTE]
> On some keyboards you need [[Fn]] + [[F12]].
