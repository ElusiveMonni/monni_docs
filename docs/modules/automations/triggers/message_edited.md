---
title: Message edited trigger
description: "Run an automation when someone edits a message, for example to log the text before and after the edit."
---
# Message edited trigger

The message edited trigger runs when someone changes the text of a message. Bots don't trigger it, and nothing runs when only a link preview loads or a message is pinned.

## Options
### Channels
Only run for edits in these channels. Leave it empty to run in any channel.

## Variables
- `{{member}}` | The member who edited the message.
- `{{channel}}` | The channel the message is in.
- `{{message.content}}` | The text after the edit.
- `{{before.content}}` | The text before the edit.
- `{{message.jump_url}}` | A link to the message.

Actions that need a member, like giving a role or points, apply to the member who edited the message.
