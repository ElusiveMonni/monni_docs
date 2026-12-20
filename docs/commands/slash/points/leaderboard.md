---
title: Points leaderboard command
sidebar_label: Leaderboard
description: "Show a ranking of the members with the most points in one of your server's point systems."
---
# Leaderboard

The leaderboard command displays a ranking of all guild members based on how many points they have in a system. Guild owners can hide this command either by changing the permissions through the **Integrations Menu** in Discord settings or by changing the default permission within the Monni Dashboard.

:::slash
**Leaderboard** is a [slash command](/commands/info/slash/)!
:::

:::warning
This command is a dynamic command. The existence and name of this command will change depending on the guild’s settings. In this case the [**Points module**](modules/points.md) settings.
:::

## Arguments

- 1 **system:**  
	The system which the leaderboard will appear for.

- 2 **hidden:**  
	When set to `true`, will send the message as an ephemeral message only the command sender can see, while `false`, which is the default, will send a message anyone can see.

## Customization

- **Systems**:  
	Which systems can be selected when using the command.