---
title: Instant replay
description: Save the last moments of your screen after they happen.
icon: timer
order: 5
---

Instant replay records your screen in the background and keeps only the last part. When something happens that you want to keep, press [[Ctrl]] + [[Shift]] + [[F10]].

It is off by default and works on Windows only.

## Turn it on

1. Open **Settings**, then **Instant replay**.
2. Switch it on and press **Save**.

It needs [FFmpeg](recording.md), like normal recording. Saved clips go to `Videos\SnipClip` and into the library.

## Settings

| Setting | Choices | Default |
| --- | --- | --- |
| Clip length | 15 seconds to 10 minutes | 30 seconds |
| Frame rate | 30 or 60 fps | 60 fps |
| Quality | Low, medium, high | Medium |
| Resolution | Native, 1080p, 720p | Native |
| Desktop audio | On, off | On |
| Notice and sound when a clip is saved | On, off | On |

You can also choose which display it records.

The Timeline view has a strip where you drag to save a shorter part.

## Good to know

- While it is on, everything on that display is recorded to a temporary folder. Older parts are deleted as it goes. Turn it off when you don't need it.
- HDR screens and AMD and Intel video encoders are not tested.
- The NVIDIA app uses [[Alt]] + [[F10]] and [[Alt]] + [[Z]], so avoid those as your shortcut.
