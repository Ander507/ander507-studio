---
title: Building from source
description: Build one jar or all of them with Gradle.
icon: hammer
order: 1
---

## Requirements

JDK 25 must be the JDK that runs Gradle. It also builds the Java 21 jars. The Gradle wrapper downloads the rest.

```bash
git clone https://github.com/Ander507/PacketSpy.git
cd PacketSpy
```

## Build

On Windows:

```bat
rem all jars, copied into release\
build_release.bat

rem one jar
gradlew releaseJar -Ptarget=1.21.11

rem build all, then check every supported version
check_versions.bat
```

`versions.json` lists the supported Minecraft versions and which jar, or target, covers each. `-Ptarget` picks one.

## Run in development

```bat
gradlew runClient
```

## Project layout

| Path | Contents |
| --- | --- |
| `src/client/java` | The mod: capture, servers, serializer, MCP |
| `src/client/resources/web/index.html` | The whole web page |
| `src/fabric` | The parts only Fabric uses. `compat` holds the code that differs between Minecraft versions. |
| `neoforge` | The same for NeoForge, with its own Gradle build |
| `versions.json` | Supported versions and targets |

The [README](https://github.com/Ander507/PacketSpy#readme) covers the internals, the WebSocket protocol and how to add a Minecraft version.

The code is MIT licensed. The icon and screenshots are not covered by that license.
