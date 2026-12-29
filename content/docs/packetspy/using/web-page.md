---
title: Using the web page
description: The packet list, search, filters, marks, sorting and details.
icon: monitor
order: 1
---

The page has a **Packets** tab and an [**Items** tab](items.md). The Packets tab has a top bar, a traffic graph, category filters, the packet list and a footer with the packet count. It works on phones too.

## Top bar

| Control | What it does |
| --- | --- |
| Status | Shows Live, Paused or Reconnecting. The page reconnects by itself. |
| Search | Matches the packet name or class. **Inside packets** also searches the data. The `.*` button turns on regular expressions. |
| In / Out | Show or hide packets from the server (In) and packets you send (Out). |
| Mark | Adds a line to the list, to find this moment again. |
| Pause | Stops adding packets. Packets that arrive while paused are not added later. |
| Clear | Empties the list. |
| Save / Open | Saves the packets to a file, or opens a [capture file](captures.md). |
| Settings | Opens the [settings](settings.md). |

## Search inside packets

Turn on **Inside packets** next to the search box to find any item, player name, chat text or number in the packet data. The packet name and class are still searched too.

![Searching for elytra, with 6 of 1,592 packets found](search.webp)

## Filter by player

Every packet shows who it is about. The **Player** menu shows only packets about you (**Me**) or about one other player.

![The list with only packets about the player TestAlex](player.webp)

> [!NOTE]
> What other players send goes to the server, never to your game. You see what the server tells you about them: moving, gear, effects, chat, joining and leaving. Players far away show very little.

## Marks

Press [[F9]] in game, or **Mark** on the page, to add a line such as "Mark 3" to the list. It also works with a chest or shop open, but not while you type in a text box. Click the line to give it a name.

Marks are saved in [capture files](captures.md). You can change the key in Minecraft's controls settings.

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

## Keyboard

| Key | Action |
| --- | --- |
| [[/]] | Jump to search |
| [[↑]] [[↓]] | Move through packets when the list has focus |
| [[Esc]] | Close settings or details |
