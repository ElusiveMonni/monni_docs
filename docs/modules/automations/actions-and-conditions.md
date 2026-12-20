---
title: Actions and conditions
description: "How actions and conditions work in Monni automations, who actions apply to, and the special actions for logic and buttons."
---
Actions and conditions are the heart of any system which supports them. They provide the bot instructions on what to do and when it should apply. Combined, they can be used to create complex logic flows, perfect for making Monni customized to exactly the degree you need!

## Actions
Actions are usually coloured blue and tell the bot what to do. Actions range from simple actions like banning a member to providing sending messages with buttons which have their own actions.
<img src={require('./assets/actions.png').default} alt="Send text message to channel action posting hello in the general channel" width="500" />

### Target of actions
Actions don't know themselves who to target. The information is provided by the component which runs the action. In case of a button, the actions apply to the person who pressed the button.

:::info
Even when the target isn't documented, we aim to ensure it is immediately clear from the context.
:::

### All actions
Some actions only show up where they make sense. For example, **First to press** only shows up in a button's actions.

#### Messages
| Action | What it does | Variables |
| --- | --- | --- |
| **Send text message** | Sends a message in the channel the automation started in. | |
| **Send text message to channel** | Sends a message to a channel you pick. | |
| **Send rich message** | Sends a message made in the [message builder](/misc/tools/message-builder), with embeds or buttons, in the channel the automation started in. | |
| **Send rich message to channel** | The same, to a channel you pick. | |
| **Reply to message** | Replies to the message that started the automation. | `vars.reply` |
| **Add reaction** | Reacts to the message that started the automation. | |
| **Pin message** | Pins the message that started the automation. | |
| **Delete message** | Deletes the message that started the automation. | |
| **Create thread** | Starts a thread. | `vars.thread` |
| **Create poll** | Posts a poll. | `vars.poll` |

#### Roles and members
| Action | What it does | Variables |
| --- | --- | --- |
| **Give role to member** | Gives the member a role. | |
| **Remove role from member** | Takes a role away from the member. | |
| **Toggle role on member** | Gives the role if they don't have it, and removes it if they do. | `vars.role_toggled` |
| **Set member nickname** | Changes the member's nickname. | |

#### Moderation
| Action | What it does | Variables |
| --- | --- | --- |
| **Warn member** | Warns the member. | `vars.case` |
| **Timeout member** | Times the member out. | `vars.case` |
| **Remove timeout from member** | Ends the member's timeout. | |
| **Kick member** | Kicks the member. | `vars.case` |
| **Ban member** | Bans the member. | `vars.case` |
| **Unban user** | Unbans someone by their user ID. | `vars.case` |
| **Delete rule-breaking messages** | In Auto Mod rules, deletes every message that broke the rule. | |

#### Voice
| Action | What it does | Variables |
| --- | --- | --- |
| **Move to voice channel** | Moves the member to another voice channel. | |
| **Disconnect from voice** | Removes the member from their voice channel. | |
| **Server mute** | Mutes or unmutes the member for everyone. | |
| **Server deafen** | Deafens or undeafens the member. | |

#### Points and items
| Action | What it does | Variables |
| --- | --- | --- |
| **Give points to member** | Adds points in a system. | `vars.points` |
| **Take points from member** | Removes points in a system. | `vars.points` |
| **Set member points** | Sets the member's balance to an exact amount. | `vars.points` |
| **Send member's points** | Moves points from the member to someone else. | `vars.points`, `vars.transfer` |
| **Give item to member** | Gives the member an item. | `vars.item` |
| **Remove item from member** | Takes an item away from the member. | `vars.item` |
| **Set product stock** | Sets how many of a shop product are left. | `vars.stock` |

#### Logic
| Action | What it does | Variables |
| --- | --- | --- |
| **Set variable** | Saves a value to use later as `{{vars.name}}`. It can set, add text to, count up or count down. | `vars.<name>` |
| **Conditional action** | Runs one list of actions when its conditions pass, and another when they don't. | |
| **For each member** | Runs actions for every member that passes its filters. Read more in [mass actions](mass-actions). | `vars.foreach` |
| **Select random member** | Picks one random member, optionally from those that pass its filters, and runs actions for them. | `vars.selected_member` |
| **Random outcome** | Picks actions at random. Each outcome has its own chance. | `vars.outcome`, `vars.outcomes`, `vars.odds` |
| **Rate limit** | Lets something happen only a set number of times in a period, like once every 30 seconds per member. Runs one list of actions while under the limit, and another once it's reached. | `vars.rate_limit` |

#### Buttons and menus
| Action | What it does | Variables |
| --- | --- | --- |
| **First to press** | The first person to press the button runs one list of actions, and everyone after runs another. | |
| **Navigate to message slot** | Shows another page of a points command or shop message. | |
| **Paginate** | Moves to the next or previous page of a list. | |
| **Select item from list** | Lets the member pick an item from a list. | |
| **Use selected item** | Uses the item the member picked. | |
| **Preview shop item** | Shows the details of a product. | |
| **Purchase product** | Buys the product the member picked. | |

You can read what each variable holds on the [Variables & templates](variables-and-templates#variables-from-actions) page.

## Conditions
Conditions are usually coloured orange and work as the IF statements of the system. They are used inside the **Conditional action** to control which actions run. For example you can check if the member has the role **purple**. If they do, give them **20 points**, otherwise do nothing.
<img src={require('./assets/condition.png').default} alt="Member has role condition with a role picker and an option to reverse the condition" width="500" />

Every condition can be reversed, so it passes when the check is **not** met.

### All conditions
#### Member
- **Member has role**
- **Member has permission** | In the whole server, or in this channel with its overrides.
- **Member is verified** | With any platform, or one you pick.
- **Account age** | How old their Discord account is.
- **Time in server** | How long ago they joined.
- **Member is boosting**
- **Member is a bot**
- **Member is timed out**
- **Member warn count** | Active warns only. Expired and revoked warns don't count.
- **Member is in voice**

#### Points
- **Member has points** | Compares their balance in a system.
- **Member leaderboard place** | Like "in the top 10".
- **Member has item** | Compares how many of an item they own.

#### Message
- **Message text matches** | Contains, starts with, ends with, is exactly, or matches a regex. Can ignore upper and lower case.
- **Message has attachment** | Any file, or only images, videos, audio or other files.
- **Message has link** | Any link, or only to domains you pick.
- **Message mentions** | A number of members and roles, a specific member or role, or @everyone and @here.
- **Message length** | Number of characters.
- **In channel** / **In category**

#### Time
- **Time of day** | Between two times, in UTC. A range past midnight, like 22:00 to 06:00, works.
- **Day of the week** | In UTC or a time zone you pick.

#### Variables
- **Variable comparison** | Compares a variable, like `{{vars.reward}}`, with a value.

## Limits
| | Free | Premium |
| --- | --- | --- |
| Automations per server | 10 | 40, and more in packs of 20 |
| Actions in an automation's main list | 100 | 100 |
| Blocks inside blocks (like an if/then inside a for each member) | 5 deep | 20 deep |
| Members a **For each member** runs for | 500 | 10,000 |
| Outcomes in a **Random outcome** | 10 | 25 |

A few more rules keep automations from running over each other:
- If a timer or schedule is still running when it's time to run again, that run is skipped.
- A manual automation can only run once at a time. Starting it again while it runs does nothing.
- Triggers for reactions, voice, roles and other events run an automation at most 5 times for the same member within 10 seconds. Message sent, member joined, member left, member verified and points changed don't have this limit.

We monitor for abuse, and may limit any server found trying to harm our systems.
