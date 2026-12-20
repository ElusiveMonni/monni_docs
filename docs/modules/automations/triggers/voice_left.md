---
title: Member leaves voice trigger
description: "Run an automation when someone leaves a voice channel, for example to remove a role they got for joining."
---
# Member leaves voice trigger

The member leaves voice trigger runs when a member leaves voice. Moving to another channel doesn't count: that is [Member moves voice channel](voice_moved). Bots don't trigger it.

## Options
### Voice channels
Only run for these voice channels. Leave it empty to run for any voice channel.

## Variables
- `{{member}}` | The member who left.
- `{{voice.channel}}` | The voice channel they left, like `{{voice.channel.name}}`.

Actions that need a member, like giving a role or points, apply to the member who left. Muting, deafening and streaming don't trigger it. **Create thread** can't be used with this trigger.
