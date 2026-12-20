---
sidebar_position: 3
title: Sources
description: "Choose how members earn or lose points: sending messages, time in voice channels, inviting people or being warned, each with its own amount."
slug: /modules/points/sources
---

### What are they?
---
Sources are a way to automatically award members with points in a [system](/modules/points/systems) for performing an action. Each source can be customized to fit the server's needs.

### Adding and customizing
---
To add a source, go the dashboard, and open the `Sources` section of the `Points` module, then press "Add sources".

<img src={require('../assets/points-sources.webp').default} alt="A source called Chatting that gives 10 coins for every 5 messages, with a 60 second cooldown" width="400" />

Each source has a name, attached system, and type, with further customization based on the type of source chosen.

- **Source name** - The name of the source in the dashboard to differentiate between sources more easily.

- **Point systems** - Which systems' balances change when the source pays out. One source can pay several systems.

- **Source type** - The way a member gains points through the source. The current types are:
  `Messages sent`, `Voice channel time`, `People invited` and `Member warned`.

	- `Messages sent` pays out after a member sends the number of `Messages required`. After a payout, their messages don't count for the number of seconds set in `Cooldown`. Bots and Discord's own messages, like join and boost notices, don't count.
	
	- `Voice channel time` pays out after a member spends the set number of minutes in voice channels. Monni counts voice time once a minute.
	
	- `People invited` pays the member who made the invite when someone joins with it. Each person only counts once per server, so leaving and joining again earns nothing. Bots, invites made by bots and people using their own invite don't count. If the inviter has left the server, they are still paid.
	
	- `Member warned` will trigger when a member is warned. Use a negative number to take points away from members who get warned. If the warn is removed or expires, the change is undone.
	
- Each source will `give` a specified number of points to the member for the attached system. Sources can also remove points by making the number negative with a `-`.

### Channels and roles
---
**Messages sent** and **Voice channel time** sources can count **Everywhere**, **Only in these** channels, or **Everywhere except these**. Picking a category covers every channel in it, and picking a channel covers its threads.

Every source except **Member warned** can also be limited by role: **Everyone**, **Only members with these roles**, or **Everyone except members with these roles**. For **People invited**, the roles are checked on the member who made the invite.

### Anti-farming
---
**Messages sent** and **Voice channel time** sources have presets that stop people from earning points by spamming or idling. New sources start on **Normal**.

| Preset | Messages sent | Voice channel time |
| :--- | :--- | :--- |
| **Off** | Every message counts. | Every minute counts. |
| **Normal** | Ignores messages under 3 characters and repeated messages, and counts one message every 5 seconds. | Needs at least one other person in the call, and not deafened. |
| **Strict** | Ignores messages under 10 characters and repeated messages, counts one message every 15 seconds, and the member must have been in the server for a day. | Needs at least one other person in the call, not muted or deafened, not in the AFK channel, and in the server for a day. |

Pick **Custom** to set each option yourself:
- **Minimum message length** | Characters left after removing emoji, mentions and links.
- **Ignore repeated messages** | Skips a message that matches one of the member's last 5 messages.
- **Count one message every (seconds)** | Messages sent faster than this don't count.
- **Other people needed in the call** | People in the call who aren't bots or deafened. 0 lets people earn alone.
- **Not while muted**, **Not while deafened** and **Not in the AFK channel**
- **Most payouts per day** | Per member. The day resets at midnight UTC. 0 means no limit.
- **Days in the server before earning** | Stops new and alt accounts from farming.

### People invited options
---
- **Invited member's account age (days)** | Invites of Discord accounts newer than this earn nothing, so fresh alt accounts can't be farmed.
- **Pay once they've stayed (hours)** | The inviter is paid only after the invited member has been in the server this long, up to 720 hours. If they leave first, nothing is paid.
- **Pay once they've verified** | The inviter is paid only after the invited member verifies with Monni. This needs [verification](/modules/verification) set up, or nobody is ever paid.
- **Most payouts per day** | Per inviter. 0 means no limit.
- **Inviter's days in the server before earning** | 0 lets everyone earn straight away.

### Limits
---
To prevent Discord servers from overusing Monni's resources, there are restrictions to the number of sources which can exist in a single server.

A server can have **5** sources, or **10** with premium. Premium servers can buy more sources from the dashboard, in packs of 5.