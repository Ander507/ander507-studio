---
title: Installation
description: Pick the right download and start SnipClip.
icon: download
order: 2
---

## Requirements

- Windows 10 or 11, 64-bit
- WebView2, which most Windows 10 and 11 PCs already have. If yours doesn't, get it from [Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/).

There is no version for macOS. On Linux you can [build it yourself](../help/linux-and-building.md).

## Pick a download

All files are under **Assets** on the [latest release](https://github.com/Ander507/SnipClip/releases/latest).

| File | Use it when |
| --- | --- |
| `portable.zip` | You are new to SnipClip. Nothing is installed. |
| `.msi` | You want a normal installed app |
| `setup.exe` | Skip this one for now, see below |

## Portable

1. Download the file that ends in `portable.zip` and unzip it.
2. Start `SnipClip.exe`.
3. Look for the SnipClip icon in the system tray, next to the clock.

Now copy something and press [[Alt]] + [[C]]. The popup opens with what you copied.

> [!NOTE]
> The portable version saves your clips in the same Windows folder as an installed one, not next to `SnipClip.exe`.

## Warnings from Windows or your antivirus

The files are not signed with a paid certificate, so Windows may show a warning the first time.

Some antivirus programs, Microsoft's included, currently flag `setup.exe`. It is a false positive and has been reported to Microsoft. The `.msi` and `.zip` contain the same app and were not flagged when 2.0.0 came out.

> [!IMPORTANT]
> Leave your antivirus on. If it blocks a file, use the portable `.zip` instead.

Each release lists a checksum and a VirusTotal scan for every file, so you can check that yours is the real one.
