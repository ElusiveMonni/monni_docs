---
title: Member sends points trigger
description: "Run an automation when a member sends points to someone else, for example to log large transfers."
---
# Member sends points trigger

The member sends points trigger runs when a member sends points to someone, with `/points send` or the **Send member's points** action.

## Options
### Point systems
Only run for transfers in these systems. Leave it empty to run for any system.
### Minimum amount
Only run when at least this many points are sent.

## Variables
- `{{member}}` | The member who sent the points.
- `{{receiver}}` | The member who got them, like `{{receiver.mention}}` or `{{receiver.name}}`.
- `{{transfer.amount}}` | How many points were sent.
- `{{transfer.system}}` | The name of the points system.
- `{{transfer.sender_balance}}` | The sender's balance after the transfer.
- `{{transfer.receiver_balance}}` | The receiver's balance after the transfer.

Actions that need a member, like giving a role or points, apply to the member who sent the points, not the one who got them.
