---
title: Items
description: Follow items with a hidden ID, spot possible duplicates and record a test.
icon: layers
order: 2
since: "2.6"
---

Many server plugins put a hidden ID on items. The **Items** tab follows those items: where each one is, where it has been, and when the server put a slot back after your click.

![The Items tab with a possible duplicate and the history of the item](items.webp)

Click an item to see its history. **Copy ID** copies its ID and **Find packets** shows the packets it was in.

> [!NOTE]
> Tracking starts when you open the page (or have the [MCP server](../ai-tools/mcp-server.md) on). PacketSpy only knows what the server has sent since then.

## Possible duplicates

You get a **possible duplicate** warning when two slots hold the same ID. Moving items, splitting stacks and opening chests do not set it off.

To see warnings while you play, switch on **Duplicate warnings in game** in [Settings](settings.md).

### When a warning is wrong

It is always a *possible* duplicate. Some plugins put one ID on many items. Click **Ignore this kind of ID** and that kind never counts again. You can undo it in Settings.

## Test recording

A test compares your items before and after. It works for every item, with or without an ID.

1. Click **Start test**.
2. Move your items in game.
3. Click **Stop test**.

You see what you gained and lost and which slots the server corrected. You can also show only the packets from that time.

![The result of a test recording](test.webp)

## Hidden IDs in game

An item's tooltip shows the UUIDs in its hidden custom data. [[F3]] + [[H]] also shows the custom data itself. Switch it off with **Item data in tooltips** in Settings.

![A tooltip with a hidden item ID](tooltip.webp)
