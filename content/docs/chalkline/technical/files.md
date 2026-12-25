---
title: Files and backups
description: Where marks are saved and how to get them back.
icon: database
order: 1
---

Everything is in `config/chalkline` inside your Minecraft folder. **Share**, **This world**, **Open data folder** takes you there.

| Path | Contents |
| --- | --- |
| `settings.json` | Settings, favourite and recent colours |
| `presets.json` | Your styles and the wheel |
| `palettes.json` | Your palettes |
| `worlds/index.json` | Which set belongs to which world or server |
| `worlds/<id>/workspace.json` | Marks, routes, waypoints and the rest for one set |
| `backups/<id>/` | Backups of that set |
| `exports/` | Files you export, and files to import |

## Saving

Changes are written three seconds after the last one, and when you leave the world. A new file is written completely before it replaces the old one, so a crash does not leave half a file.

## Backups

Chalkline makes a backup at most every ten minutes while you change things, and keeps the last ten.

If a file cannot be read, the menu says so and lists the backups. Choose one, or start fresh. The damaged file is kept in the backup folder either way. Single damaged entries are skipped and the rest is loaded.
