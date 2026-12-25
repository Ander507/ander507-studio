---
title: Introduction
description: What PacketSpy does and what it does not do.
icon: compass
order: 1
---

PacketSpy is a client-side Fabric mod. It shows the network packets your game sends and receives, live, in a web page on your computer. It works in singleplayer and on multiplayer servers. The server does not need the mod.

## What you can do

- Search packets and filter them by direction and category.
- Open a packet and read all its fields as JSON.
- Sort by time, or group by packet type with totals.
- Mute packets you do not care about.
- Export what is on screen to a text file.
- See UUIDs from an item's custom data in its tooltip.
- Optionally, let an AI tool on your PC read the captured packets over [MCP](../ai-tools/mcp-server.md).

## Who it is for

Mod and plugin developers, and anyone who wants to know what the game and a server say to each other.

PacketSpy only reads. It does not send, change or block packets, and it does nothing in the game for you.

> [!NOTE]
> Packets are captured only while the web page is open (or the MCP server is on). Open the page before the thing you want to see happens.

Next: [install it](installation.md).
