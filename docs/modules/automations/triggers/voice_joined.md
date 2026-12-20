---
title: Member joins voice trigger
description: "Run an automation when someone joins a voice channel, for example to give a role while they are in it."
---
# Member joins voice trigger

The member joins voice trigger runs when a member joins a voice channel. Bots don't trigger it.

## Options
### Voice channels
Only run for these voice channels. Leave it empty to run for any voice channel.

## Variables
- `{{member}}` | The member who joined.
- `{{voice.channel}}` | The voice channel they joined, like `{{voice.channel.name}}` or `{{voice.channel.mention}}`.

Actions that need a member, like giving a role or points, apply to the member who joined. Muting, deafening and streaming don't trigger it. **Create thread** can't be used with this trigger.
