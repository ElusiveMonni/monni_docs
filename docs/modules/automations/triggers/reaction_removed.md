---
title: Reaction removed trigger
description: "Run an automation when someone removes a reaction from a message, for example to take back points or a role."
---
# Reaction removed trigger

The reaction removed trigger runs when someone removes a reaction from a message. It works on any message, old ones included. Reactions from bots don't trigger it.

## Options
### Emojis
Only run for these emojis. Leave it empty to run for any emoji.
### Channels
Only run for reactions in these channels. Leave it empty to run in any channel.
### Message ID
Only run for reactions on one message, like a rules message. To copy a message ID, turn on Developer Mode in Discord, right click the message and pick **Copy Message ID**. Leave it empty to run for any message.

## Variables
- `{{member}}` | The member who removed the reaction.
- `{{channel}}` | The channel the message is in.
- `{{reaction.emoji}}` | The emoji they removed.
- `{{reaction.message_id}}` | The ID of the message.
- `{{reaction.jump_url}}` | A link to the message.

Actions that need a member, like giving a role or points, apply to the member who removed the reaction.
