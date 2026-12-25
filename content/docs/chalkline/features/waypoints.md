---
title: Waypoints
description: Named places with an icon and the distance.
icon: pin
order: 6
---

A waypoint is a place you save by hand. It uses the same colours, icons and profiles as marks.

![Waypoint labels over a forest](waypoints.webp)

## Make one

| How | Result |
| --- | --- |
| *Quick waypoint here* | Saves the block you stand on as "Waypoint 1", "Waypoint 2" and so on. |
| *New waypoint...* | Opens a form with the block you look at, or your own position. |
| Menu, **Waypoints**, **New** | The same form. Type any coordinates and pick a dimension. |

The waypoint keys are not bound at first. Set them under Options, Controls.

## What a label shows

| Choice | On screen |
| --- | --- |
| Icon, distance | The icon and `128m` |
| With name | The icon, name and distance |
| With coordinates | The same, with coordinates on a second line |
| My choice | A switch for each part |

One waypoint can have its own choice and its own range. The usual range is 512 blocks.

Labels are the same size at any distance, and the nearest are placed first. When two would overlap, the one further away shrinks to its icon, or leaves if that does not fit either.

## Walls hide labels

A wall, a hill or a closed door hides a label, and there is no setting that draws it through them. To find a place you cannot see, open the list. It shows coordinates and distance.

![The Waypoints page](menu-waypoints.webp)

## Nether positions

**Add Nether twin** makes a second waypoint at the matching place in the other dimension. **Copy Nether position** only copies it. X and Z are divided by 8 on the way in and multiplied by 8 on the way out. Y stays the same. The game may build the portal a little to the side.

## Keep them in order

Give a waypoint a kind (place, base, trap, farm, portal, resources, danger or other), a folder with any name, or a profile. One in a profile is hidden, locked, exported and deleted with it. It can also have a lifetime, like a mark.

> [!WARNING]
> Some servers do not allow waypoint mods. Turn off *Waypoints* in the settings there. Nothing is drawn, the keys do nothing, and what you saved is kept.
