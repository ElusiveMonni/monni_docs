---
title: "/mod unban command"
sidebar_label: Unban
description: "Unban someone with /mod unban so they can rejoin your server. Any timed unban that was scheduled is cancelled."
---
# Mod | Unban Command

The Unban command allows you to unban a member, letting them rejoin your server. This also cancels any timed unban that was scheduled.

---
## Arguments

- **1 Member**
    The user you want to unban. You can use their ID.

- **2 Reason**
    The reason for the unban. If left empty, the default reason from the dashboard is used. You can also type a **[reason alias](/modules/moderation#reason-aliases)**.


Default reasons, durations and other settings for this command can be changed in the **[Moderation Module](/modules/moderation#command-settings)**.

---
## REQUIRE 2FA

If turned on, moderators need to confirm with [Monni 2FA](/modules/moderation#setting-up-2fa) every 2 hours to use the command.

Not recommended for smaller servers. But very helpful for large servers that are vulnerable to Moderator accounts being hacked.
