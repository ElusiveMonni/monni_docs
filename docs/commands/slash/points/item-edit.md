---
title: Points item edit command
sidebar_label: Item Edit
description: "Give items to a member, or take them away, without them having to buy the items in a shop."
---
# Item Edit

The item edit command adds items to a member's inventory without them needing to be purchased through a shop. Guild owners can hide this command either by changing the permissions through the **Integrations Menu** in Discord settings or by changing the default permission within the Monni Dashboard.

:::slash
**Item Edit** is a [slash command](/commands/info/slash/)!
:::

:::warning
This command is a dynamic command. The existence and name of this command will change depending on the guild’s settings. In this case the [**Points module**](modules/points.md) settings.
:::

## Arguments

- 1 **member:**  
	The member who receives the item.

- 2 **item:**  
	The name of the item being added.

- 3 **amount:**  
	How many items will be added to a member (can be negative to remove items)

- 4 **hidden:**  
	When set to `true`, will send the message as an ephemeral message only the command sender can see, while `false`, which is the default, will send a message anyone can see.

## Customization

This command has no customization beyond changing the embed style.