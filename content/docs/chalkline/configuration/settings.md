---
title: Settings
description: Every setting, its default and its range.
icon: settings
order: 2
---

Open the menu with [[I]] and choose **Settings**. Changes are saved as you make them. **Reset** sets one tab back to how it came.

## General

| Setting | Default | Range | What it does |
| --- | --- | --- | --- |
| Chalkline on | On | On, off | Turns the whole mod on or off. Nothing you saved is lost. |
| Marking reach | 20 blocks | 5 to 64 blocks | How far away you can mark a block you see, in blocks. |
| Save after | 3 s | 1 to 60 s | Seconds of quiet before changes are written to disk. |
| Undo steps | 100 | 10 to 1000 | How many changes undo remembers. |
| Ask before large deletions | On | On, off | Shows a question before many markers are deleted. |
| A large deletion is | 10 | 2 to 100 | Number of markers from which Chalkline asks first. |
| Snap points to | Free | Free, 1/2 block, 1/4 block, 1/8 block, 1/16 block | Precision points jump to a grid on the block face. |
| Count up numbers | On | On, off | The next number marker gets the next number. |
| Name the profile when marking | On | On, off | Says where the first marker goes after you switch profile. |

## Markers

| Setting | Default | Range | What it does |
| --- | --- | --- | --- |
| Marker distance | 96 blocks | 16 to 256 blocks | How far away markers are drawn, in blocks. |
| Line thickness | 1 | 0.5 to 3 | Scales every line. Lines keep the same width on screen at any distance. |
| Fill strength | 100% | 10% to 200% | How strongly tinted faces cover the block. |
| Dark edge around marks | On | On, off | Keeps marks readable on snow and other bright blocks. |
| Symbol size | 42% | 24% to 70% | Part of the block face a symbol covers. |
| Symbol distance | 1 | 0.25 to 3 | How far away symbols and numbers are drawn. |
| Grid inside joined shapes | Off | On, off | Faint lines between the blocks of a joined shape. |
| Join neighbours | On | On, off | Blocks next to each other with the same mark are drawn as one shape. |
| Markers fade from | 75% | 20% to 100% | Part of the distance where fading begins. |
| Marker labels | On | On, off | Shows the names of markers in the world. |
| Label distance | 32 blocks | 4 to 96 blocks | How far away marker labels are drawn, in blocks. |
| Label size | 1 | 0.5 to 2.5 | Size of marker labels. |
| Only the label you look at | Off | On, off | Hides every other label. |

## Waypoints

| Setting | Default | Range | What it does |
| --- | --- | --- | --- |
| Waypoints | On | On, off | Turn this off where waypoint mods are not allowed. Nothing is drawn and the keys do nothing, but what you saved is kept. |
| Label shows | With name | Icon, distance, With name, With coordinates, My choice | Pick a set, or choose the parts yourself below. |
| Icon | On | On, off | Used when the label is set to your own choice. |
| Name | On | On, off | Used when the label is set to your own choice. |
| Distance | On | On, off | Used when the label is set to your own choice. |
| Coordinates | Off | On, off | Used when the label is set to your own choice. Hiding coordinates under Privacy goes first. |
| Waypoint range | 512 blocks | 64 to 8192 blocks | How far away waypoints are drawn, in blocks. Each waypoint can have its own. |
| Most labels at once | 24 | 1 to 64 | The nearest ones are shown first. |
| Label size | 1 | 0.5 to 2.5 | Size of waypoint labels in the world. |
| Background | 60% | 0% to 100% | How dark the panel behind a label is. |
| Text shadow | Off | On, off | Adds a shadow behind the text. |
| Waypoints fade from | 80% | 20% to 100% | Part of the range where fading begins. |

The four switches *Icon*, *Name*, *Distance* and *Coordinates* only count when *Label shows* is set to *My choice*.

## Interface

| Setting | Default | Range | What it does |
| --- | --- | --- | --- |
| Wheel size | 84 | 60 to 120 | Radius of the style wheel. |
| Styles on the wheel | 10 | 4 to 12 | How many styles the wheel shows. |
| Interface size | Normal | Smaller, Normal, Larger | Size of Chalkline's own screens. |
| Tooltips | On | On, off | Shows help like this one. |
| Sounds | On | On, off | Short sounds when you mark and remove. |
| Current style on screen | When it changes | Never, When it changes, Always | Shows what the mark key places. |
| Sequence panel corner | Top left | Top left, Top right, Bottom left, Bottom right | Where the current step is shown. |
| Stopwatch corner | Top right | Top left, Top right, Bottom left, Bottom right | Where the stopwatch is shown. |
| Distance from the side | 4 | 0 to 200 | Moves the panels away from the edge. |
| Distance from top or bottom | 4 | 0 to 200 | Moves the panels away from the edge. |
| Exact point positions | Off | On, off | Shows decimals for precision points. |

## Accessibility

| Setting | Default | Range | What it does |
| --- | --- | --- | --- |
| Less motion | Off | On, off | Dashes of animated routes stand still. |
| High contrast | Off | On, off | Stronger edges in the interface and around marks. |
| Shapes next to colours | On | On, off | Lists show a shape with every colour, so colour is never the only hint. |

## Privacy

| Setting | Default | Range | What it does |
| --- | --- | --- | --- |
| Warn before sharing coordinates | On | On, off | Asks before a file with real coordinates is written. |
| Hide coordinates in exports | On | On, off | New exports start with real coordinates left out. |
| Hide coordinates everywhere | Off | On, off | For recording and streaming. Lists and labels leave them out. |
