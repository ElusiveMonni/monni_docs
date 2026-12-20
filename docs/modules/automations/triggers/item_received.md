---
title: Member gets an item trigger
description: "Run an automation when a member gets an item, for example to give a role that comes with it."
---
# Member gets an item trigger

The member gets an item trigger runs when a member gets an [item](/modules/points/items), however they got it.

## Options
### Items
Only run for these items. Leave it empty to run for any item.

## Variables
- `{{member}}` | The member who got the item.
- `{{item.name}}` | The name of the item.
- `{{item.id}}` | The ID of the item.
- `{{item.amount}}` | How many they got.
- `{{item.balance}}` | How many they own now.

Actions that need a member, like giving a role or points, apply to the member who got the item.
