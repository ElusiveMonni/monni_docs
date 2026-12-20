---
title: Reaction added trigger
description: "Run an automation when someone reacts to a message, for example to give points for one emoji on a rules message."
---
# Reaction added trigger

The reaction added trigger runs when someone adds a reaction to a message. It works on any message, old ones included. Reactions from bots don't trigger it.

## Options
### Emojis
Only run for these emojis. Leave it empty to run for any emoji.
### Channels
Only run for reactions in these channels. Leave it empty to run in any channel.
### Message ID
Only run for reactions on one message, like a rules message. To copy a message ID, turn on Developer Mode in Discord, right click the message and pick **Copy Message ID**. Leave it empty to run for any message.

## Variables
- `{{member}}` | The member who reacted.
- `{{channel}}` | The channel the message is in.
- `{{reaction.emoji}}` | The emoji they reacted with.
- `{{reaction.message_id}}` | The ID of the message.
- `{{reaction.jump_url}}` | A link to the message.

Actions that need a member, like giving a role or points, apply to the member who reacted.

:::tip
If you only want to give a role for a reaction, [Roles](/modules/roles) is simpler. Use this trigger when you want more, like points or a message.
:::
