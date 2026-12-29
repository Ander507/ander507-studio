---
title: Settings
description: Settings in the web page and the options in config/packetspy.json.
icon: settings
order: 4
---

## In the web page

| Setting | Default | What it does |
| --- | --- | --- |
| Player movement | On | Captures your position and look packets, sent many times a second. |
| Deep inspection | Off | Shows nested data in full, such as bundles and entity metadata. Busy servers send much more data with it. |
| Item data in tooltips | On | Shows UUIDs from an item's hidden custom data in its in-game tooltip. [[F3]] + [[H]] also shows the custom data itself. |
| Duplicate warnings in game | Off | Shows a short message above your hotbar when two slots hold the same hidden item ID, at most once a minute per item. See [Items](items.md). |
| Group repeats | On | Meant to merge identical packets in a row into one line with a count. It has a bug in versions 2.4 to 2.6 and does nothing there. |
| AI tools (MCP) | Off | See [MCP server](../ai-tools/mcp-server.md). |
| Theme | System | System, Dark or Light. |
| Muted packets | None | Add a packet name such as `keep_alive`, or remove one from the list. |
| Item IDs that never count as duplicates | None | Appears after you click **Ignore this kind of ID** in a warning. Remove one to get warnings again. |

Theme, sorting, category and Group repeats are remembered by your browser. The others are saved by the mod.

## Config file

The mod saves its settings in `config/packetspy.json` in your game folder. Restart the game after editing it by hand.

| Key | Default | Meaning |
| --- | --- | --- |
| `silencedPackets` | `[]` | Muted packet names |
| `logPlayerMovementPackets` | `true` | Capture your movement packets |
| `deepInspection` | `false` | Show nested data in full |
| `itemTooltips` | `true` | UUIDs and custom data in item tooltips |
| `ignoredItemKeys` | `[]` | Kinds of item ID that never count as a duplicate |
| `dupeMessages` | `false` | Show possible duplicates in game too |
| `httpServerPort` | `8888` | Port of the web page |
| `webSocketPort` | `8887` | Port of the packet stream. The page picks it up by itself. |
| `allowLanAccess` | `false` | Let other devices on your network open the page |
| `mcpEnabled` | `false` | Run the MCP server |
| `mcpPort` | `8889` | Port of the MCP server |
| `mcpToken` | `""` | Secret for AI tools, created when MCP is first turned on |

> [!WARNING]
> Treat `mcpToken` like a password. Remove it before you share your config file.

If the file is broken, PacketSpy leaves it alone and uses the defaults for that session. The game does not crash.

## View from a phone

1. Set `"allowLanAccess": true` in `config/packetspy.json`.
2. Restart the game.
3. Find the line starting with `>> Mobile :` in the game log and open that address on your phone.

Read [Ports and privacy](../help/ports-and-privacy.md) first.
