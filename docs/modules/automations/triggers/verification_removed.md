---
title: Member loses verification trigger
description: "Run an automation when a member stops being verified, for example to post it in a log channel or take away roles."
---
# Member loses verification trigger

The member loses verification trigger runs when a member stops being verified with the [Verification module](/modules/verification). Nothing runs if they have already left the server.

## Options
### Platform
Only run when they lose verification on one platform. Pick **Any platform** to run for all of them.

## Variables
- `{{member}}` | The member who lost verification.
- `{{verification.provider}}` | The platform, like `roblox`.
- `{{verification.reason}}` | Why they lost it: `manual` when the account was unlinked, `ban` when the linked account is banned, or `passport` when they stopped being verified in the server their [passport](/modules/verification#passporting) came from.

Actions that need a member, like giving a role or points, apply to the member who lost verification.
