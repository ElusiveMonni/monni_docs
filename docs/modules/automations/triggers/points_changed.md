---
title: Points changed trigger
description: "Run an automation when a member's points go up or down, for example to post a message when someone gains a lot of coins."
---
# Points changed trigger

The points changed trigger runs every time a member's balance changes in a points system, whatever changed it: messages, commands, the shop, the API or another automation. Bots don't trigger it.

## Options
### Point system (Required)
The points system to watch.
### When points are
**Gained**, **Lost**, or **Gained or lost**. The default is **Gained or lost**.
### By at least
Only run when the balance changes by at least this much. The default is 1, so every change counts.

## Variables
- `{{member}}` | The member whose points changed.
- `{{points.amount}}` | How much the balance changed. It's negative when points were lost.
- `{{points.before}}` | The balance before the change.
- `{{points.balance}}` | The balance after the change.
- `{{points.system}}` | The name of the points system.

:::info
Points changed by a points changed automation don't set off points changed automations again, so they can't loop forever.
:::
