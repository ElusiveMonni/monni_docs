---
title: Another automation fails trigger
description: "Run an automation when another automation fails, for example to post the error in a staff channel."
---
# Another automation fails trigger

The another automation fails trigger runs when one of your other automations fails. It runs at most once every 10 minutes for each failing automation, so a timer that fails every few minutes doesn't flood your channel.

## Options
### Automations
Only run when these automations fail. Leave it empty to run for any automation.

## Variables
- `{{failure.automation}}` | The name of the automation that failed.
- `{{failure.id}}` | Its ID.
- `{{failure.action}}` | The action that failed.
- `{{failure.error}}` | The error.

:::info
There is no member or channel, so use actions that pick their own channel, like **Send text message to channel**. Actions that need a member can't be used.
:::

If an automation with this trigger fails, it doesn't set itself off again.
