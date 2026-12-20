---
title: DevTools
description: "DevTools are advanced Monni commands for settings that don't fit in the dashboard, like importing and exporting points."
sidebar_position: 4
---
##### Advanced configuration tools useful for getting more out of Monni. Also includes useful tools for developers.
---

DevTools provides more advanced settings for Monni that are nearly impossible to implement UIs for. Sometimes they can be bot-breaking or not major enough to warrant implementing a UI for.

Some miscellaneous tools included under this expose internal information that may be necessary for API interactions.

:::info
Tools are split into different sections based primarily on use and are only accessible through text-based commands.
:::

:::warning
DevTools are only recommended for **advanced users**, and we take no responsibility for data loss or malfunctions caused by using these tools improperly.
:::

### Usage
---
DevTools work through a text-based command interface. There is no support for slash commands, so you need to ping Monni to use them.

The proper order in the message is as follows: `<@911945727402471455> <devtools> <group> <subcommand/subgroup> (arguments)`
- Angle Brackets `<>` are not part of the message itself and anything included in them is **required** to run the command.
- Parentheses `()` are not part of the message itself and anything included in them is **optional**.