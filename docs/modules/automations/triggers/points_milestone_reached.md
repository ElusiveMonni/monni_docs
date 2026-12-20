---
title: Member reaches a milestone trigger
description: "Run an automation when a member reaches a points milestone, for example to announce it in a channel."
---
# Member reaches a milestone trigger

The member reaches a milestone trigger runs when a member reaches one of your [milestones](/modules/points/milestones). It runs after the milestone's own rewards.

## Options
### Milestones
Only run for these milestones. Leave it empty to run for any milestone.

## Variables
- `{{member}}` | The member who reached the milestone.
- `{{milestone.name}}` | The name of the milestone.
- `{{milestone.requirement}}` | The points needed to reach it.
- `{{milestone.id}}` | The ID of the milestone.

Actions that need a member, like giving a role or points, apply to the member who reached the milestone.
