---
title: Syncing Names with Verification
description: "Set members' nicknames to their Roblox or Minecraft name automatically when they verify with Monni."
sidebar_position: 7
---

##### Our guide for more in depth use of verification!
---

You may have noticed the need to set the **nickname** of your members to their username used in a *third party service*. Well, you're in luck! Our **Verification Module** can easily do this for supported services.

### Setting up nicknames
---

First, you need to understand the basics:
- Words separated by dots (`.`) inside double curly brackets (`{{}}`) are considered variables.
- Variables consist of a **root** and **value** structured `root.value`.

These variables are replaced by information stored for each unique user. For example, replacing the variable with a person's Roblox username will be written `{{roblox.name}}`, and anything left outside the curly brackets would be the same for everyone.

Some examples of correct and incorrect variables are:
1. `roblox.name` - This is incorrect, and will nickname everyone "roblox.name" when they verify.


![Monni's nickname set to the literal text roblox.name because the template had no curly brackets](images/sync-names-verification/nick-example1.png)

1. `{{roblox.name}}` - This is correct, and will nickname everyone their unique username when they verify.


![Monni's nickname set to its username after using roblox.name inside double curly brackets as the template](images/sync-names-verification/nick-example2.png)

1. `{{member.display_name}} [{{roblox.name}}]` - This is correct, and will nickname everyone first with their username, then their Roblox name afterwards within brackets.

![Nickname showing the display name followed by the Roblox name in square brackets](images/sync-names-verification/nick-example3.png)


### Common variables
---
- `member.name` - Unique name of the Discord member
- `member.display_name` - Non-unique username of the Discord member
- `account.name` - The account name on whichever platform names the member
- `roblox.name` and `minecraft.name` - The account name on that platform, if the member linked one

### Things to know
---
- Nicknames are cut to 32 characters.
- Monni can't change the server owner's nickname, or the nickname of anyone whose highest role is above Monni's.
- Members verified only with a captcha or a [passport](/modules/verification#passporting) have no linked account, so a template that uses account variables isn't applied to them.

### Curly brackets in the nickname
---

This can be done simply by adding `{{ "{" }} other stuff {{ "}" }}`.

