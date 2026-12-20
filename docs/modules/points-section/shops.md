---
sidebar_position: 3
title: Shops
description: "Create shops where members spend points on items, roles and other rewards, with prices and requirements you set."
slug: /modules/points/shops
---

### What are they?
---
Shops are the way members use points to purchase certain actions or [items](/modules/points/items) within a Discord server.

### Making a shop
---
Shops can be created by pressing "Add shops" in the `Shops` section of the `Points` module. Then you choose a name, which will be displayed in the message when accessed through the shop [command](/modules/points/commands), and then choose products for the shop to display.

<img src={require('../assets/points-shops.webp').default} alt="Editing a shop called Main Shop that sells a VIP Role and a Double Coins Potion" width="600" />

### Customization
---
Customization of a shop is mainly done by adding products. Each product has a name, and description, which appear in the message sent by Monni when using the shop command. Each product also has a price, can have requirements, and performs actions.

- **Price** - What the member pays. A price is points from a system or items from their inventory, from 1 to 100000. A product can have several prices, and the member pays all of them, so they need enough of each.
- **Requirements** - Add conditions in the **If** section of the product's actions, like having a role or enough points. Members who don't meet them can't buy the product. Requirements aren't taken away when they buy.
- **Actions** - What happens when a member buys the product. If none of the rewards could be given, the member gets their payment back.
- **Product detail message** - The message shown when a member views the product. If you don't set one, the shop command's design is used.

### Actions
---
Products can use [any automation action](/modules/automations/actions-and-conditions#all-actions), like giving roles, points or items, sending messages or checking conditions. To react to purchases elsewhere, use the [Member buys from a shop](/modules/automations/triggers/shop_purchase) trigger.

### Limited products
---
- **Limited stock** | Sell a set number. Each purchase takes one, and the product shows as sold out when none are left. Every server can use this.

These need premium:
- **On sale from** and **On sale until** | The product can only be bought between these times. Before the sale starts, the shop shows when it begins. After it ends, the product is hidden from the shop.
- **Restock** | Every day, week or month, the stock is set back to the amount you pick. The first restock happens one period after you turn it on. It needs **Limited stock**.
- **Most each member can buy** | How many times each member can buy the product. Refunded purchases don't count.

If premium ends, these limits keep working, and you can still remove them.

### Posting a shop in a channel
---
Press **Post** next to **Shop message** to post the shop in a channel. Members pick a product from the message to buy it. The message stays up to date as stock and prices change, and posting the same shop in the same channel again updates the message that's already there. Save your changes before posting, so the message shows them.

Press **Edit** to change how the message looks in the [message builder](/misc/tools/message-builder).

### Limits
---
To prevent Discord servers from overusing Monni's resources, there are restrictions to the number of shops which can exist in a single server.

A server can have **3** shops, or **10** with premium. Premium servers can buy more shops from the dashboard, in packs of 5.