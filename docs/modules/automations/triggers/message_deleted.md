---
title: Message deleted trigger
description: "Run an automation when someone's message is deleted, for example to post what it said in a log channel."
---
# Message deleted trigger

The message deleted trigger runs when a message is deleted. Messages from bots and Discord's own messages don't trigger it, and nothing runs if the author has left the server.

## Options
### Channels
Only run for deleted messages in these channels. Leave it empty to run in any channel.

## Variables
- `{{member}}` | The member who sent the message.
- `{{channel}}` | The channel the message was in.
- `{{message.content}}` | The text of the message.
- `{{message.id}}` | The ID of the message.

Actions that need a member, like giving a role or points, apply to the member who sent the message.

:::warning
It only runs for messages Monni still remembers: ones sent since it last restarted, and not too long ago. Discord doesn't say anything else about deleted messages.
:::

:::info
The message is already gone, so **Reply to message**, **Add reaction**, **Pin message**, **Delete message** and **Delete rule-breaking messages** can't be used with this trigger.
:::
