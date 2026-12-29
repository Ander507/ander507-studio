---
title: Troubleshooting
description: The page does not load, no packets appear, or the game does not start.
icon: bug
order: 2
---

## The page says it can't reach Minecraft

Start the game with PacketSpy installed. The page reconnects by itself.

If the game is running, check `logs/latest.log` for a line saying the web server or WebSocket server failed. A port is probably in use, often by a second Minecraft. Change `httpServerPort` or `webSocketPort` in [the config](../using/settings.md#config-file) and restart.

## No packets appear

- Join a world or a server. The title screen has no traffic.
- Check that **Pause** is off.
- Check the In and Out buttons, the category, the **Player** menu and the search box.
- If a bar says **Viewing a saved capture**, click **Back to live**.
- Check the muted packets list in Settings.

## Something happened before I opened the page

It was not captured. PacketSpy captures only while a page is open or the MCP server is on. Open the page first and do it again.

## My movement packets are missing

Switch on **Player movement** in Settings.

## The list says packets were dropped

The game produced packets faster than they could be processed. Turn off **Deep inspection**, or mute noisy packets.

## A value is cut short

Open the packet and click **Show full text**. Very long values are only kept for recent packets.

## An item is called a possible duplicate, but it is not

Some plugins put the same ID on many items. Click **Ignore this kind of ID** in the warning. See [Items](../using/items.md#when-a-warning-is-wrong).

## The Items tab is empty

It only lists items with a hidden ID, and only what the server has sent since you opened the page. Items from the normal game have no such ID. A [test recording](../using/items.md#test-recording) works for every item.

## I see little about another player

What other players send goes to the server, never to your game. You only see what the server tells you about them, and that is very little when they are far away.

## F12 does nothing

Check the key binding in Minecraft's controls settings. On some keyboards you need [[Fn]] + [[F12]]. You can always open `http://127.0.0.1:8888` yourself.

## The game refuses to load the mod

Your jar does not match your Minecraft version, is for the other mod loader (NeoForge jars have `neoforge` in the name), or Fabric API is missing. See [Supported versions](supported-versions.md).

## Names look like class_2828

Packets should have readable names on every supported version. If they do not, [open an issue](https://github.com/Ander507/PacketSpy/issues) with your Minecraft version and the jar name.

## The MCP server does not start

The settings panel shows the error. Port `8889` is usually taken by another Minecraft. Change `mcpPort` in the config.
