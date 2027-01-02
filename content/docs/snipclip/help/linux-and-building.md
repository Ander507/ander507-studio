---
title: Linux and building from source
description: What works on Linux, and how to build SnipClip yourself.
icon: hammer
order: 2
---

## Linux

There is no Linux download yet. You can build SnipClip yourself, but it has not been tested on a real Linux desktop.

| Works | Windows only |
| --- | --- |
| Clipboard history | Recording and instant replay |
| Screenshots | Copying text from images |
| | Direct paste |

Some desktops don't let apps set global shortcuts. Bind these commands in your system settings instead:

```bash
snipclip --popup
snipclip --snip
```

macOS is not supported.

## Build it

You need [Node.js 20 or newer](https://nodejs.org/), stable [Rust](https://rustup.rs/) and the [Tauri 2 prerequisites](https://v2.tauri.app/start/prerequisites/) for your system.

```bash
git clone https://github.com/Ander507/SnipClip.git
cd SnipClip
npm install
npm run tauri dev
```

To make the finished app, run:

```bash
npm run tauri build
```

SnipClip is open source under the [MIT licence](https://github.com/Ander507/SnipClip/blob/master/LICENSE).
