---
title: Password
description: Encrypt your library, and what the password does not cover.
icon: shield
order: 2
---

Without a password, anyone who can open your files can read your clips.

## Set one

Open **Settings**, then **Vault password**. SnipClip asks for it every time it starts, and saves nothing until you enter it.

> [!WARNING]
> If you forget the password, your library can't be recovered. Nobody can reset it for you.

## What it covers

| Encrypted | Not encrypted |
| --- | --- |
| Clips and settings | Recordings and replays in `Videos\SnipClip` |
| Screenshots in the library | Screenshot files in `Pictures\SnipClip\screenshots` |

The library stays encrypted on disk while SnipClip runs. Backups you make later need the same password.

If older copies of your library are not encrypted, the page tells you where they are so you can delete them.

The encryption is ChaCha20-Poly1305, with a key made from your password by Argon2id.
