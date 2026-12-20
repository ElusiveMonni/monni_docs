---
title: Member buys from a shop trigger
description: "Run an automation when a member buys something from a shop, for example to deliver a reward or log the purchase."
---
# Member buys from a shop trigger

The member buys from a shop trigger runs when a member buys a product from one of your [shops](/modules/points/shops). Refunded purchases don't trigger it.

## Options
### Products
Only run for these products. Leave it empty to run for any product.

## Variables
- `{{member}}` | The member who bought it.
- `{{product.name}}` | The name of the product.
- `{{product.id}}` | The ID of the product.

Actions that need a member, like giving a role or points, apply to the member who bought it.
