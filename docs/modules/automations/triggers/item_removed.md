---
title: Member loses an item trigger
description: "Run an automation when a member loses an item, for example when they use it up or staff take it away."
---
# Member loses an item trigger

The member loses an item trigger runs when an [item](/modules/points/items) is taken from a member, for example when they use it or staff remove it. Nothing runs if they have already left the server.

## Options
### Items
Only run for these items. Leave it empty to run for any item.

## Variables
- `{{member}}` | The member who lost the item.
- `{{item.name}}` | The name of the item.
- `{{item.id}}` | The ID of the item.
- `{{item.amount}}` | How many they lost.
- `{{item.balance}}` | How many they own now.

Actions that need a member, like giving a role or points, apply to the member who lost the item.
