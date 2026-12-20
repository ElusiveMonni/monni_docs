---
title: Building your Logging System
description: "Set up Monni logging so deleted messages, role changes, joins and moderation actions are posted in the channels you choose."
sidebar_position: 3
---

##### Guide to building your own event logging system!
***
### Logging
***
With Logging, you can post things like **Deleted Messages** and **Role Changes** in channels you choose. There are over 70 log events you can turn on, so nothing gets past you.

### Setting up logging
***
1. Open the [dashboard](https://monni.fyi/dashboard), pick your server and open **Logging**.
2. Under **Defaults**, pick the **Default channel**. Logs go there unless you choose another channel for a category or log type.
3. Pick the **Default logging policy**: **Always**, **Attributed only** (only when Monni knows who did it), or **Off**.
4. Under **Log types**, turn on the events you want. They're grouped in categories like Messages, Members, Moderation and Roles.
5. To send a category or a single log type to a different channel, set its own channel.
6. Save your changes.

Monni needs the **View Audit Log** permission to show who did something. Read more on the [Logging](/modules/logging) page.
