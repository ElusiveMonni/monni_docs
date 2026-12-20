---
title: Timer trigger
description: "Run an automation over and over at a fixed interval, like posting a reminder every few hours."
---
# Timer trigger
The Timer trigger lets you setup an automatic timer which runs the actions every set amount of configured minutes.

![Timer trigger set to run every 60 minutes with no random delay](assets/trigger-timer.webp)

## Options
### Interval (Required)
How many minutes to wait between runs. The shortest interval is **30** minutes, or **5** minutes with premium. The longest is 40320 minutes (4 weeks).

:::warning
A timer under 30 minutes doesn't run on a server without premium. Monni posts a notice about it once a day in your **Automation failed** log, if that log is turned on. Set the interval to 30 minutes or more, or get premium, to start it again.
:::

### Random extra delay
Adds a random wait of 0 up to this many minutes on top of the interval, so runs don't land at the same time every day. The most you can add is 1440 minutes (24 hours).


:::warning
We don't guarantee that the timer is completely accurate. Depending on the load of the bot, it may be delayed by multiple minutes. In the long term this will cause timers to shift. If you need to run a trigger with more precision, please use the [schedule trigger](cron).
:::
