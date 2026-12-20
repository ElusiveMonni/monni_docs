---
title: Product sells out trigger
description: "Run an automation when a shop product runs out of stock, for example to tell staff or restock it."
---
# Product sells out trigger

The product sells out trigger runs when a product in one of your [shops](/modules/points/shops) has no stock left.

## Options
### Products
Only run for these products. Leave it empty to run for any product.

## Variables
- `{{product.name}}` | The name of the product.
- `{{product.id}}` | The ID of the product.

:::info
There is no member or channel, so use actions that pick their own channel, like **Send text message to channel**. Actions that need a member can't be used.
:::

:::tip
Use **Set product stock** to restock the product automatically.
:::
