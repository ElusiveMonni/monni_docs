---
description: "Use variables like {{member.name}} in Monni messages and actions, and add logic with Liquid templates."
---
# Variables & templates
Monni's messages and actions use a template language called [Liquid](https://shopify.github.io/liquid/). Templates let you fill in details like the member's name, and add logic like "only say this if they have no warns". Here are the terms used on this page.

| **Term**                        | **Definition**                                                                                                  | **Example**                                             |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| **Variable / Context**          | A value stored behind a specific identifier or key.                                                             | A variable named `name` storing the value `"monni"`.    |
| **Object / Variable / Context** | Placeholder which will be replaced with a provided variable.                                                    | `{{name}}` or `{{member.name}}`                         |
| **Tag**                         | Markup that controls the logic of the template (loops, conditionals, etc.). They do not output text themselves. | `{% if user.is_admin %}` or `{% for item in items %}`   |
| **Filter**                      | A method used to modify the output of a variable or text.                                                       | `{{ "monni" \| capitalize }}` would capitalize Monni    |
| **Template**                    | Text with objects, tags and filters                                                                             | `Hello {{name}}!`                                       |
| **Rendered template**           | Templates which have been rendered.                                                                             | Before `Hello {{name}}!` after rendering `Hello monni!` |

## Variable substitution
Variable substitution/replacing objects is the simplest operation there is.

**Context**
>name -> Monni\
>guild -> Fish heaven

**Template**
>```liquid
>Hello {{name}}, welcome to {{guild}}.
>```

**Rendered template**
>Hello Monni, welcome to Fish heaven. 

In most cases variables are what we would usually refer to as objects. Objects are variables which have multiple values. An example of this could be a member who has a name and join date.

**Context**
>member -> `{name: "Monni", mention: "<@911945727402471455>"}`\
>guild -> `{name: "Fish club", member_count: 252}`

**Template**
>```liquid
>Hello {{ member.mention }}, welcome to {{ guild.name }}. You are member number {{ guild.member_count | plus: 1 }}.
>```

**Rendered template**
>Hello @Monni, welcome to Fish club. You are member number 253.

## Variables you can use
Which variables are available depends on what started the action. For example, a schedule trigger has no member. The variable picker under each text box shows what you can use there.

| Variable | What it is | Fields |
| --- | --- | --- |
| `{{member}}` | The member the action is about. Shows as a mention. | `name`, `display_name`, `id`, `mention`, `avatar`, `bot`, `created_at`, `joined_at` |
| `{{channel}}` | The channel. Shows as a mention. | `name`, `id`, `mention`, `created_at` |
| `{{message}}` | The message that started it. Shows its text. | `content`, `id`, `jump_url`, `created_at` |
| `{{guild}}` | Your server. Shows its name. | `name`, `id`, `icon`, `member_count`, `boost_count`, `boost_level`, `owner`, `created_at` |
| `{{time}}` | The current time in UTC. | `unix`, `date`, `time` |
| `{{vars.name}}` | A value saved earlier with the **Set variable** action. | |
| `{{automation.name}}` | The name of the automation that is running. | |

:::info
`{{time.unix}}` works well with Discord timestamps: `<t:{{time.unix}}:R>` shows the time in each reader's own time zone.
:::

## Using variables in later actions
Actions run one at a time, from top to bottom. If the second action saves a number as `reward`, every action after it can use `{{vars.reward}}`. Actions above it can't, because it hasn't been saved yet when they run.

The variable picker only lists the variables you can use in that spot. A `?` next to a variable means it can be empty, because the action that saves it doesn't always run.

Buttons work a little differently. Their actions run later, when someone presses the button, and they get the variables that were saved before the message was sent.

## Variables from actions
| Variable | Action | Fields |
| --- | --- | --- |
| `vars.points` | Give, take, set and send points | `amount` (the change), `balance`, `before` |
| `vars.transfer` | Send member's points | `amount`, `receiver_balance` |
| `vars.item` | Give and remove item | `name`, `amount` (the change), `balance` |
| `vars.stock` | Set product stock | The new stock, empty if unlimited |
| `vars.case` | Warn, timeout, kick, ban, unban | `id` |
| `vars.thread` | Create thread | `name`, `id`, `mention` |
| `vars.poll` | Create poll | `id`, `jump_url` |
| `vars.reply` | Reply to message | `id`, `jump_url` |
| `vars.role_toggled` | Toggle role | `given` or `removed` |
| `vars.selected_member` | Select random member | `name`, `display_name`, `id`, `mention`, `avatar` |
| `vars.outcome` | Random outcome | `name`, `chance`. Also `vars.outcomes` (every outcome picked) and `vars.odds` |
| `vars.rate_limit` | Rate limit | `count`, `limit`, `remaining`, `resets_in` (seconds) |
| `vars.foreach` | For each member | `ran`, `failed` |

These names are taken. **Set variable** can't use them.
## Common Tags
### If condition
If conditions allow you to add paths to your template depending on if something is true or false. 

**Context**
>name -> Monni\
>bans -> 20

**Template**
>```liquid
>{% if bans == 0 %}
>	{{name}} has no bans.
>{% elsif bans == 1 %}
>	{{name}} has 1 ban.
>{% else %}
>	{{name}} has {{bans}} bans.
>{% endif %}
>```

**Rendered template**
>Monni has 20 bans.

:::info
If your message has odd spacing, try adding dashes like in the provided example `{%- -%}`
:::
### For loop
Sometimes variables or objects can contain a list. In these cases being able to go over each element one at a time is useful.

**Context**
>members -> `[{name: "monni", cash: 2000}, {name: "dogfish", cash: -20}, {name: "trout", cash: 212}]`

**Template**
```liquid
Money Leaderboard
{% for member in members %}
	{{ forloop.index }}. {{ member.name }}: {{ member.cash }}
{% endfor %}
```
**Rendered template**
> Money Leaderboard
> 1. monni: 2000
> 2. dogfish: -20
> 3. trout: 212


### Variable tag
Sometimes you may need to make your own variables. In the below example variables are used for sorting a list.

**Context**
>members -> `[{name: "monni", cash: 2000}, {name: "dogfish", cash: -20}, {name: "trout", cash: 212}]`

**Template**
```liquid
{% assign sorted_members = members | sort: "cash" | reverse %}
Money Leaderboard
{% for member in sorted_members %}
	{{ forloop.index }}. {{ member.name }}: {{ member.cash }}
{% endfor %}
```

**Rendered template**
> Money Leaderboard
> 1. monni: 2000
> 2. trout: 212
> 3. dogfish: -20

:::info
You can find every supported tag in the [Liquid docs](https://shopify.github.io/liquid/tags/control-flow/).
:::

## Common filters
Filters change a value before it's shown. You can use them to add text, do math or change letters to upper case.
**Context**
>number_1 -> 20\
>number_2 -> 20

**Template**
>```liquid
>numbers: {{number_1}}, {{number_2}}
>Plus: {{number_1 | plus: number_2 }}
>Minus: {{number_1 | minus: number_2 }}
>times: {{number_1 | times: number_2 }}
>```
**Rendered template**
>numbers: 20, 20\
>Plus: 40\
>Minus: 0\
>times: 400

:::info
You can find every supported filter in the [Liquid docs](https://shopify.github.io/liquid/filters/abs/), and Monni's own filters on the [Custom tags & filters](custom-tags-and-filters) page.
:::

:::warning
The dashboard preview can show filters that Monni doesn't support. If a filter isn't in the Liquid docs or on our Custom tags & filters page, it won't work when Monni sends the message.
:::

## Where you can use templates
Most text boxes in Monni support templates. If a variable picker opens below a text box, you can use templates in it.

![Variable picker listing the action author, channel, message and server variables you can use](assets/variable-picker.png)



:::info
To keep Monni fast for everyone, templates have limits:
- A loop can repeat at most **100** times.
- A filled in template can be at most **15,000** characters long.

If a template breaks a limit, uses a filter that doesn't exist or has a mistake in a tag, Monni doesn't send the message. In automations, the error shows in your **Automation failed** log. A variable that doesn't exist just shows as nothing.

If the limits are too low for what you're building, please [contact us](https://monni.fyi/support).
:::