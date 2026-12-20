---
sidebar_position: 4
title: Automations
description: "Build your own commands and automatic actions in Monni. Pick a trigger, add conditions and choose what happens."
---
###### Module for creating custom automations and commands
***

Automations let you build your own commands and actions without writing code. Each automation has a **trigger** that decides when it runs, and **actions** that decide what happens. You can add **conditions** to only run actions for some members, like members with a certain role.

![The Automations page in the Monni dashboard listing automations with their trigger and a short summary](assets/automations-list.webp)

### How an automation works
***
Here is a complete example. When someone sends a message starting with `!daily` in #general, Monni checks whether they have the **Server Booster** role. Boosters get 50 coins and a thank you message. Everyone else is told what daily coins are for.

<img src={require('./assets/automation-full.webp').default} alt="An automation with a message sent trigger, a conditional action that checks for the Server Booster role, and actions that give points and send messages" width="600" />

- **Trigger** | When the automation runs. See the [triggers](#triggers) below.
- **Conditions** | Checks like "member has role" or "member has points". Add them with the **Conditional action**, which runs one list of actions when the conditions pass and another when they don't.
- **Actions** | What Monni does, like sending a message, giving a role or changing points. Read more on the [Actions and conditions](actions-and-conditions) page.

### Triggers
***
**Messages**
- [**Message sent**](triggers/message_sent) | Someone sends a message, optionally only in some channels or starting with a command.
- [**Message edited**](triggers/message_edited) | Someone changes the text of a message.
- [**Message deleted**](triggers/message_deleted) | A message is deleted.

**Reactions**
- [**Reaction added**](triggers/reaction_added) | Someone reacts to a message.
- [**Reaction removed**](triggers/reaction_removed) | Someone removes a reaction.

**Members**
- [**Member joined**](triggers/member_joined) | Someone joins your server.
- [**Member left**](triggers/member_left) | Someone leaves your server.
- [**Member invites someone**](triggers/member_invited_member) | Someone joins on a member's invite.
- [**Member verified**](triggers/member_verified) | Someone finishes verification.
- [**Member loses verification**](triggers/verification_removed) | A member stops being verified.

**Roles and boosts**
- [**Member gets a role**](triggers/role_added) | A member gets a role.
- [**Member loses a role**](triggers/role_removed) | A member loses a role.
- [**Member boosts the server**](triggers/member_boosted) | A member starts boosting.
- [**Member stops boosting**](triggers/boost_ended) | A member stops boosting.

**Voice**
- [**Member joins voice**](triggers/voice_joined) | A member joins a voice channel.
- [**Member leaves voice**](triggers/voice_left) | A member leaves voice.
- [**Member moves voice channel**](triggers/voice_moved) | A member moves to another voice channel.

**Points and items**
- [**Points changed**](triggers/points_changed) | A member's points go up or down.
- [**Member sends points**](triggers/points_transferred) | A member sends points to someone.
- [**Member reaches a milestone**](triggers/points_milestone_reached) | A member reaches a points milestone.
- [**Member gets an item**](triggers/item_received) | A member gets an item.
- [**Member loses an item**](triggers/item_removed) | A member loses an item.
- [**Member buys from a shop**](triggers/shop_purchase) | A member buys a product.
- [**Product sells out**](triggers/item_out_of_stock) | A product has no stock left.

**Time**
- [**Timer**](triggers/timer) | Runs again and again at a fixed interval.
- [**Schedule**](triggers/cron) | Runs at set times, like every Monday at noon.

**Other**
- [**Manual**](triggers/manual) | Only runs when you start it from the dashboard or the API.
- [**Another automation fails**](triggers/automation_failed) | One of your other automations fails.

### Trigger limits
***
- An automation can't set off another automation with the same trigger. For example, giving points in a **Points changed** automation doesn't run your **Points changed** automations again.
- One member can set off the same automation at most 5 times in 10 seconds. Extra runs are skipped. This doesn't apply to **Message sent**, **Member joined**, **Member left**, **Member verified** and **Points changed**.

### Running actions on many members
***
To run actions on many members at once, like giving everyone with one role another role, use the **For each member** action. Read more in [Mass actions](mass-actions).

## Related Topics
```mdx-code-block
import DocCardList from '@theme/DocCardList';

<DocCardList />
```