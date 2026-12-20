---
title: API keys
description: "Create an API key for the Monni API, choose what it can do, and send it with your requests."
---
# API keys

An API key lets your own app or website use the [Monni API](/developer/api/monni-public-api) for one server. A key only works for the server it was made in.

## Creating a key
1. Open the dashboard for your server and go to **Home**, then **API**.
2. Press **New API key**, give it a name and pick its permissions.
3. Copy the key. It's only shown once, so keep it somewhere safe. If you lose it, delete the key and make a new one.

Only server administrators can create, edit and delete keys. A server can have up to 20 keys.

## Using a key
Send the key in the `X-API-Key` header with every request:

```bash
curl https://api.monni.fyi/v1/limits/ -H "X-API-Key: YOUR_KEY"
```

A missing or wrong key gets a `401` response. A key without the permission an endpoint needs gets a `403`.

## Permissions
Give each key only what it needs. You can change a key's permissions later without changing the key itself.

| Group | Permission | What it allows |
| :--- | :--- | :--- |
| Points | **View points** | Read balances and the leaderboard. |
| Points | **Edit points** | Add, remove or set points. |
| Items | **View items** | List the server's items and see what a member holds. |
| Items | **Give and take items** | Add items to a member's inventory or remove them. |
| Items | **Use items** | Use a member's item for them, which runs the item's actions. |
| Shops | **View shops** | List shops and products with prices and stock, and see how often members bought them. |
| Shops | **Buy for members** | Buy a product for a member, paid from their balance, which runs the product's actions. |
| Verification | **Read verification status** | Whether a member is verified and on which platforms. No account names or IDs. |
| Verification | **Read linked accounts** | The linked accounts themselves, like a Roblox ID or Minecraft UUID. It also allows reading verification status. |
| Automations | **Run manual triggers** | Run [manual automations](/modules/automations/triggers/manual), which can give roles or points, ban, kick and more. |
| Discord | **View member roles** | See which roles a member has, and check whether they have a specific role. |

:::warning
Anyone with the key can do everything its permissions allow. Don't put a key in code that runs in a browser or in a public repository. If a key leaks, delete it in the dashboard straight away. It stops working as soon as you save.
:::

## Rate limits
Limits are counted per server, so more keys don't raise them. See [Rate limits](/developer/api/monni-public-api#rate-limits) for the numbers.
