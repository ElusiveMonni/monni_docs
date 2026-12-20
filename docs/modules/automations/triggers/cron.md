---
sidebar_position: 4
title: Schedule trigger
description: "Run an automation at set times, like every Monday at noon, using a schedule written in cron format."
---
# Schedule trigger
Schedule triggers let you use [cron language](https://crontab.guru/) to specify when a trigger should run. It's a versatile way to define when to run things like, "run this every monday at 12pm (`0 12 * * 1`)" or "run this every hour from 2pm to 5pm on monday to friday (`0 14-17 * * 1-5`)".

![Schedule trigger set to run at 12:00 every Monday, shown as the cron expression 0 12 * * 1](assets/trigger-cron.webp)


:::info
Schedules use UTC time. Please keep this in mind when creating triggers.
:::

## Syntax
Monni supports the most common parts of cron syntax:
| Character | Meaning | Description | Example | What the Example Does |
| :---: | :--- | :--- | :--- | :--- |
| `*` | Any value | Acts as a wildcard to match every possible value in that field. | `0 * * * *` | Runs at the start of every hour, every day. |
| `,` | Value list separator | Lets you specify a comma-separated list of discrete values. | `0 9,15 * * *` | Runs exactly at 9:00 AM and 3:00 PM (15:00) every day. |
| `-` | Range of values | Defines an inclusive range between two numbers. | `0 9-11 * * *` | Runs at 9:00 AM, 10:00 AM, and 11:00 AM every day. |
| `/` | Step values | Specifies increments or skipping intervals within a range. | `*/30 * * * *` | Runs every 30 minutes (`:00`, `:30`). |

You can mix these to create the exact schedule you need. A few things to know:
- Only numbers work. Names like `MON` or `JAN` aren't supported.
- Steps only work as `*/N`, like `*/15`. Ranges with a step, like `0-30/10`, aren't accepted.
- In the day of the week field, both `0` and `7` mean Sunday.

## How often a schedule can run
Runs must be at least **30 minutes** apart, or **5 minutes** apart with premium. Monni looks at the two closest run times, so `0,15 12 * * *` counts as 15 minutes apart even though it only runs twice a day.

:::warning
A schedule with runs closer than 30 minutes doesn't run on a server without premium. Monni posts a notice about it once a day in your **Automation failed** log, if that log is turned on.
:::

:::warning
We don't guarantee triggers happen precisely on the specified time. If there is large load on our server they may happen with a few minute delay.
:::
