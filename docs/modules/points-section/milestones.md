---
sidebar_position: 3
title: Milestones
description: "Reward members automatically when they reach a number of points, for example by giving a role at 1000 points."
slug: /modules/points/milestones
---

### What are they?
---
Milestones are ways to reward members for reaching a certain amount of points in a [system](/modules/points/systems). Each milestone is related to a single system and can perform an action when the milestone is passed. You can also do this when the member loses points and goes below the milestone.

### Creating milestones
---
Milestones can be created in the `Milestones` section of the `Points` module by pressing "Add milestones". Each milestone has a name to differentiate milestones in the dashboard, a system, a requirement, and both forward and reverse actions.

<img src={require('../assets/points-milestones.webp').default} alt="A milestone called Regular that gives the Helper role at 1000 coins, with optional reverse actions" width="550" />

- **System** - Each milestone has one system. When a member's balance in it changes, Monni checks whether they reached the milestone.
- **Requirement** - The value of the balance required to trigger the milestone, from -1000000 to 1000000. If a balance jumps past several milestones at once, each of them runs.
- **Reward each member only once** - The actions only run the first time a member reaches the milestone, and the reverse actions never run. Without it, the actions run every time they climb back above it, so points or items could be farmed by sending points away and back.
- **Actions and Reverse Actions** - What occurs when the milestone is triggered. When the balance goes below the required value for the milestone, the reverse actions specified will occur.

### Actions
---
Milestones can use [any automation action](/modules/automations/actions-and-conditions#all-actions) except **Navigate to message slot**, **Paginate**, **Select item from list** and **Use selected item**. Members who have left the server are skipped. To react to milestones elsewhere, use the [Member reaches a milestone](/modules/automations/triggers/points_milestone_reached) trigger.

### Limits
---
To prevent Discord servers from overusing Monni's resources, there are restrictions to the number of milestones which can exist in a single server.

A server can have **20** milestones, or **40** with premium. Premium servers can buy more milestones from the dashboard, in packs of 10.