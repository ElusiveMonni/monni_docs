---
description: "Extra template tags and filters Monni adds to Liquid, like picking a random item from a list."
---
# Custom tags & filters
Monni adds its own filters to Liquid, like picking a random number.

:::info
To learn how templates work, visit our [Variables & templates](variables-and-templates) page.
:::

## Tags
We currently provide no custom tags.

## Filters

### Random
Our random filter generates a number between the min and max, or selects a random element from a list.

#### Syntax
```liquidjs
{{min | random: max}} # The number between min and max
{{list | random}} # A random element from list
```

#### Usage
```liquidjs
{{1 | random: 100}} # A number between one and 100
```

:::warning
Please note that the max number on the negative and positive side are 10 million. On failure it returns nothing.
:::

### No mentions
Shows text without pinging anyone. Useful when you repeat what a member wrote, so they can't use Monni to ping `@everyone`.

#### Syntax
```liquid
{{ message.content | no_mentions }}
```
Mentions still show as typed, like `@everyone`, but nobody gets a notification.

