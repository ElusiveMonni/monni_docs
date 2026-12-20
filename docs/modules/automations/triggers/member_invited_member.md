---
title: Member invites someone trigger
description: "Run an automation when someone joins on a member's invite, for example to thank or reward the member who invited them."
---
# Member invites someone trigger

The member invites someone trigger runs when someone joins your server using a member's invite.

## Options
This trigger has no options.

## Variables
- `{{member}}` | The member who made the invite.
- `{{invited}}` | The person who joined, like `{{invited.mention}}` or `{{invited.name}}`.

Actions that need a member, like giving a role or points, apply to the member who made the invite.

:::info
Monni needs the **Manage Server** permission to see which invite was used. It doesn't run when:
- Monni can't tell which invite was used, for example when several people join at the same moment.
- A bot joins, or the invite was made by a bot.
- Someone joins on their own invite.
:::
