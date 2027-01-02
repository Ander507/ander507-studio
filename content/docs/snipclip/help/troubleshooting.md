---
title: Troubleshooting
description: Shortcuts, pasting, recording and copies that are missing.
icon: bug
order: 1
---

## Nothing opens when I start it

SnipClip starts in the system tray, next to the clock. Click the arrow there if you don't see the icon, or press [[Ctrl]] + [[Shift]] + [[V]].

## A shortcut does nothing

Another app probably uses it. Pick a new one under **Hotkeys** in [Settings](../settings/shortcuts.md).

## Enter copies but does not paste

That is the default. Turn on [direct paste](../using/popup.md#paste-straight-into-the-app), or press [[Ctrl]] + [[V]] yourself.

## Something I copied is missing

- Check that SnipClip isn't paused in the title bar.
- Copies from password managers and from apps on the ignore list are skipped.
- The oldest clips go when the [limit](../settings/storage.md) is reached. Pin the ones you want to keep.
- If you use a password, nothing is saved until you have entered it.

## It says recording needs ffmpeg

Press **Download** and SnipClip gets it for you. You can also do this under **Screen recording** in Settings.

## It finds no text in an image

Text recognition uses the languages installed in Windows. Add the language under Windows Settings, Time & language.

## My antivirus blocks the download

Use the portable `.zip`. [Installation](../getting-started/installation.md#warnings-from-windows-or-your-antivirus) explains why this happens.

## How do I update?

If you installed SnipClip, open **Settings**, then **Updates**, and press **Check for updates**. For the portable version, download the new `.zip` and replace the old files. Your clips stay.

## Something else

[Open an issue](https://github.com/Ander507/SnipClip/issues) and write which version you have. Don't include private clips in your screenshots.
