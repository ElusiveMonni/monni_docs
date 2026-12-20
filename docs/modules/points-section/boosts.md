---
sidebar_position: 7
title: Boosts
description: "Give members more points from every source while they meet a condition, like boosting your server or having a role."
slug: /modules/points/boosts
---

### What are they?
---
Boosts are ways to give members bonus points based on whether they fulfill certain criteria. Boosts activate when a point [source](/modules/points/sources) is triggered. More criteria, like items, will be added in the future.

### Creating and customizing a boost
---
A boost can be created by going to the dashboard, going to the `Boosts` section of the `Points` Module, and then pressing "Add boosts".

<img src={require('../assets/points-boosts.webp').default} alt="A boost that doubles the coins members earn while they have the Server Booster role" width="400" />

Each boost has a multiplier or flat increase, systems, and a criterion associated with it:

1. Multipliers can range from .01 to 10, and are incremented by .01
2. Flat boosts can be any whole number from -100000 to 100000
3. Systems are the point systems which are boosted for a member. Only systems that are selected will have a given boost applied to them
4. A criterion is the requirement for a boost to activate for a member
	- Currently limited to having a role or boosting your server
		- The server booster criterion needs premium

### Behind the scenes
---
Here is how a boost changes the points a member earns:
```python
def handle_boost(amount, value_type, value):
  if value_type == "flat":
    amount += value
  elif value_type == "multiplier":
    amount *= value
  return amount
```
- Flat boosts are applied before multipliers
- Multipliers are compounding rather than additive
- Boosts only apply when a member earns points. They never change points being taken away.

Points are whole numbers, so the result is rounded to the nearest whole number at the end. A result of exactly `.5` rounds to the nearest even number, so 2.5 becomes 2 and 3.5 becomes 4.

### Limits
---
To prevent Discord servers from overusing Monni's resources, there are restrictions to the number of boosts which can exist in a single server.

A server can have **5** boosts, or **15** with premium. Premium servers can buy more boosts from the dashboard, in packs of 5.