---
title: Introduction
description: What PacketSpy does and what it does not do.
icon: compass
order: 1
---

PacketSpy is a client-side mod for Fabric and NeoForge. It shows the network packets your game sends and receives, live, in a web page on your computer. It works in singleplayer and on multiplayer servers. The server does not need the mod.

## What you can do

- Search packets, also [inside their data](../using/web-page.md#search-inside-packets), and filter them by direction, category and [player](../using/web-page.md#filter-by-player).
- Open a packet and read all its fields as JSON.
- Sort by time, or group by packet type with totals.
- Mute packets you do not care about.
- [Follow items with a hidden ID](../using/items.md), get a warning about possible duplicates, and see what changed during a test.
- [Mark a moment](../using/web-page.md#marks) with [[F9]] and find it again in the list.
- [Save packets](../using/captures.md) as text, or as a capture file you can open again.
- See UUIDs from an item's custom data in its tooltip.
- Optionally, let an AI tool on your PC read the captured packets over [MCP](../ai-tools/mcp-server.md).

## Who it is for

Mod and plugin developers, and anyone who wants to know what the game and a server say to each other.

PacketSpy only reads. It does not send, delay, change or block packets, and it does nothing in the game for you.

> [!NOTE]
> Packets are captured only while the web page is open (or the MCP server is on). Open the page before the thing you want to see happens.

Next: [install it](installation.md).
