---
title: MCP server
description: Let an AI tool on your PC read the captured packets. Off by default.
icon: bot
order: 1
since: "2.5"
---

PacketSpy can run an MCP server, so Claude Code, Cursor or another MCP app on your PC can read captured packets. It is read-only. It cannot send packets or do anything in game.

> [!WARNING]
> The packet data the AI reads is sent to that AI's provider. Packets can contain chat messages and other things from the server. Turn this on only when you want that.

## Turn it on

1. Open the web page on the PC running Minecraft.
2. Open **Settings** and switch on **Let AI tools read packets**.
3. Copy the setup command the panel shows.

For Claude Code it looks like this, with your own token:

```bash
claude mcp add --transport http --scope user packetspy http://127.0.0.1:8889/mcp --header "Authorization: Bearer <token>"
```

For Cursor, the panel gives you a JSON block for its MCP config.

## Tools

| Tool | What it returns |
| --- | --- |
| `packet_overview` | A summary of what has been captured |
| `search_packets` | Packets matching text or a regular expression, a name or a direction |
| `get_packet` | One packet in full. Byte arrays as hex on request. |
| `find_problems` | Disconnect and kick reasons, values PacketSpy could not read, skipped packets |
| `item_uuids` | UUIDs in item custom data. A UUID in two inventory slots at once is flagged as a possible duplicate. It uses the same tracking as the [Items tab](../using/items.md). |

## What it keeps

While the MCP server is on, PacketSpy captures packets even with no web page open and keeps the last 5,000. Muted packets are not captured.

## Security

- The server listens on `127.0.0.1` only, even when LAN access is on.
- Every request needs the token.
- Requests from web pages are refused.
- Only a page opened on this PC can see the token or change the setting.

A new token stops tools set up with the old one at once. Run the setup again with the new token.
