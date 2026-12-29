---
title: Ports and privacy
description: What PacketSpy listens on, who can connect and where your data goes.
icon: shield
order: 1
---

## Ports

| Port | Used for | Reachable from |
| --- | --- | --- |
| `8888` | The web page | This PC. Your network if LAN access is on. |
| `8887` | The packet stream (WebSocket) | This PC. Your network if LAN access is on. |
| `8889` | The MCP server, only when turned on | This PC only |

You can change all three in the [config file](../using/settings.md#config-file).

## Who can connect

By default only your own PC can connect. The packet stream also checks which page a browser is on, so other websites you visit cannot read your packets.

> [!WARNING]
> With `allowLanAccess` on, anyone on your network can open the page and see your packets. Scripts on your network can connect to the stream too. Only use it on a network you trust.

Programs running on your own PC can connect to the packet stream.

## Where your data goes

The captured packets stay on your computer. The web page is served by the mod itself and loads nothing from the internet.

Packet data leaves your PC in these cases:

- You use the [MCP server](../ai-tools/mcp-server.md). The AI tool sends what it reads to its provider.
- You share a saved file or a screenshot.
- You turn on LAN access. Data then crosses your local network without encryption.

PacketSpy does not write packets to disk. A file is made only when you [save one](../using/captures.md). Chat and commands are left out of it unless you choose otherwise, but it can still show coordinates, player names and what is in your inventory.
