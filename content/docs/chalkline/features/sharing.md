---
title: Share marks
description: Send a trap to someone else, with or without the coordinates.
icon: file
order: 9
---

A `.chalkline` file holds marks, routes, sequences, waypoints, styles and palettes.

## Export

![The Share page](menu-share.webp)

1. Open **Share** and choose what to include.
2. Leave *Hide real coordinates* on, unless the place itself is what you want to share.
3. Press **Export**. **Open folder** shows the file.

With hidden coordinates, positions are counted from the lowest corner of what you selected. A file never contains a server address, your name or dates.

> [!WARNING]
> A file with real coordinates shows anyone who has it exactly where the place is. Chalkline asks before it writes one.

## Import

1. Put the file in the `config/chalkline/exports` folder.
2. Open **Share**, **Import** and choose it. You see what is inside before anything changes.
3. Choose where it goes. **Move to me** starts it at your position, and you can rotate and mirror it.
4. Choose what happens to blocks you have already marked: keep yours, replace them or keep both.
5. Press **Import**. Undo removes it again.

Files up to 16 MB are read. Entries that make no sense are left out and counted.
