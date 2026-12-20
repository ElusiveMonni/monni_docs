---
title: Member moves voice channel trigger
description: "Run an automation when someone moves from one voice channel to another, for example to log where they went."
---
# Member moves voice channel trigger

The member moves voice channel trigger runs when a member goes straight from one voice channel to another. Bots don't trigger it.

## Options
### Voice channels
Only run for these voice channels. A move counts when either the old or the new channel is picked. Leave it empty to run for any voice channel.

## Variables
- `{{member}}` | The member who moved.
- `{{voice.channel}}` | The channel they moved to, like `{{voice.channel.name}}`.
- `{{voice.from}}` | The channel they came from, like `{{voice.from.name}}`.

Actions that need a member, like giving a role or points, apply to the member who moved. Muting, deafening and streaming don't trigger it. **Create thread** can't be used with this trigger.

:::warning
An automation that moves the member with **Move to voice channel** can set itself off again, up to 5 times in 10 seconds. Add a condition so it only moves them when you mean it to.
:::
