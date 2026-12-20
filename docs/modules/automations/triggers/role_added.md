---
title: Member gets a role trigger
description: "Run an automation when a member gets a role, for example to welcome new staff or give points to new subscribers."
---
# Member gets a role trigger

The member gets a role trigger runs when a member gets a role, however they got it. If they get several roles at once, it runs once for each role. Bots don't trigger it.

## Options
### Roles
Only run for these roles. Leave it empty to run for any role.

## Variables
- `{{member}}` | The member who got the role.
- `{{role.name}}` | The name of the role.
- `{{role.mention}}` | The role as a mention.
- `{{role.id}}` | The ID of the role.

Actions that need a member, like giving a role or points, apply to the member who got the role.

:::warning
An automation that gives or removes roles can set itself off again, up to 5 times in 10 seconds. Use the **Roles** option so it only runs for the roles you mean.
:::
