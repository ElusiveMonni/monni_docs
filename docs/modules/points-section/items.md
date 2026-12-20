---
sidebar_position: 3
title: Items
description: "Create items members can buy, receive and use. Items can give roles, points or run any action when used."
slug: /modules/points/items
---

### What are they?
---
Items exist in a member's [inventory](/commands/slash/points/inventory) and can be used to apply certain actions. Each item has a name, description, type, and related actions.

### Creating items
---
Items can be created by going to the `Points` module on the dashboard and selecting the `items` section on the top bar. Next, press "Add items" and add a name, an optional image or description, a type, and actions (multiple can be selected).

<img src={require('../assets/points-items.webp').default} alt="A consumable item called Double Coins Potion that gives 200 coins when it is used" width="550" />

Items can display an image when selected in an inventory by pasting a URL into the box below "Item image".

Currently there is only one type, `consumable`, which means it can be used by selecting it within an inventory command in the server.

### Actions
---
When a member uses the item, one is taken from their inventory and its actions run. Items can use [any automation action](/modules/automations/actions-and-conditions#all-actions) except **Navigate to message slot**. If none of the actions could be done, the item isn't used up.

**Item detail message** | The message shown when a member views the item. If you don't set one, the default message is used.

### Limits
---
To prevent Discord servers from overusing Monni's resources, there are restrictions to the number of items which can exist in a single server.

A server can have **20** items, or **40** with premium. Premium servers can buy more items from the dashboard, in packs of 10.