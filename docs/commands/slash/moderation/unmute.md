---
title: "/mod unmute command"
sidebar_label: Unmute
description: "Lift a mute early with /mod unmute. Members who were hard muted get their roles back."
---
# Mod | Unmute Command

The Unmute command allows you to remove a mute from a member before it ends. If the member was hard muted, their roles are given back.

---
## Arguments

- **1 Member**
    The member you want to unmute.

- **2 Reason**
    The reason for the unmute. If left empty, the default reason from the dashboard is used. You can also type a **[reason alias](/modules/moderation#reason-aliases)**.


Default reasons, durations and other settings for this command can be changed in the **[Moderation Module](/modules/moderation#command-settings)**.

---
## REQUIRE 2FA

If turned on, moderators need to confirm with [Monni 2FA](/modules/moderation#setting-up-2fa) every 2 hours to use the command.

Not recommended for smaller servers. But very helpful for large servers that are vulnerable to Moderator accounts being hacked.
