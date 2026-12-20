---
title: Points send command
sidebar_label: Send
description: "Let members send points to each other, like paying a friend or trading."
---
# Send

The send command takes points from one member and adds them to another member of a guild. Guild owners can hide this command either by changing the permissions through the **Integrations Menu** in Discord settings or by changing the default permission within the Monni Dashboard.

:::slash
**Send** is a [slash command](/commands/info/slash/)!
:::

:::warning
This command is a dynamic command. The existence and name of this command will change depending on the guild’s settings. In this case the [**Points module**](modules/points.md) settings.
:::

## Arguments

- 1 **system:**  
	Only appears when multiple systems are selected. Decides which system to send points from.

- 2 **receiver:**  
    The member to send points to. You can use a name or a user ID.

- 3 **amount:**  
    The amount of points you would like to send.

## Customization

- **Systems**:  
	Which systems the points can be sent from/to. Only one system can be selected at a time.