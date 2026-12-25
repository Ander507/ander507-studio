---
title: Using the web page
description: The packet list, search, filters, sorting, details and export.
icon: monitor
order: 1
---

The page has a top bar, a traffic graph, category filters, the packet list and a footer with the packet count. It works on phones too.

## Top bar

| Control | What it does |
| --- | --- |
| Status | Shows Live, Paused or Reconnecting. The page reconnects by itself. |
| Search | Matches the packet name or class. The `.*` button turns on regular expressions. |
| In / Out | Show or hide packets from the server (In) and packets you send (Out). |
| Pause | Stops adding packets. Packets that arrive while paused are not added later. |
| Clear | Empties the list. |
| Export | Saves the packets to a text file. |
| Settings | Opens the [settings](settings.md). |

## Traffic graph

The graph covers the last minute, with incoming packets drawn up and outgoing packets drawn down. It keeps moving while the list is paused.

## Categories and sorting

The categories are All, Player, Entities, World, Inventory, Chat, Connection and Other. A packet's category comes from its name.

| Sort | What you see |
| --- | --- |
| Newest at bottom | A live log. |
| Newest at top | A live log, reversed. |
| Type, A–Z | One row per packet type with totals. |
| Type, most common | The same, biggest totals first. |

In the two type views, click a type to list its packets.

When you scroll away from the newest packets, a **Jump to latest** button appears.

## Packet details

Click a packet to see all its fields as JSON.

- **Copy JSON** copies it.
- **Mute this packet** hides that packet type and stops sending it to the page.
- **Show full text** appears for long values such as books and dialogs. Up to 100,000 characters load by themselves.
- **Show bytes** and **Hex view** appear for byte data such as map pixels and chunk data.

The page keeps up to 5,000 packets. Older ones are removed.

## Export

Export writes the packets that match your filters, in the order shown, with their full JSON. In the type views it includes every packet of every type. The file is named `packetspy-<number>.txt`.

## Keyboard

| Key | Action |
| --- | --- |
| [[/]] | Jump to search |
| [[↑]] [[↓]] | Move through packets when the list has focus |
| [[Esc]] | Close settings or details |
