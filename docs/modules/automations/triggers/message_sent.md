---
title: Message sent trigger
description: "Run an automation whenever someone sends a message, or only for messages in one channel or starting with a command."
---
# Message sent trigger
The message sent trigger runs any time a person sends a message. Messages from bots and Discord's own messages, like join and boost notices, don't trigger it.

![Message sent trigger limited to the general channel and to messages starting with !daily](assets/trigger-message_sent.webp)

## Options
### Channel
Limit the message trigger to one or more channels. Leave it empty to run on messages in any channel.
### Message starts with
Limit the message trigger to run only when a message starts with specified text. Useful for creating basic commands. The check is case-sensitive, so `!daily` doesn't match `!Daily`.

## Variables
- `{{member}}` | The member who sent the message.
- `{{channel}}` | The channel the message was sent in.
- `{{message.content}}` | The text of the message.
- `{{message.jump_url}}` | A link to the message.
