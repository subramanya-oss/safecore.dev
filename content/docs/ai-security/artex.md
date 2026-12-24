---
title: ARTEX: when the agent is the attacker
subtitle: A testing framework that was turned on real targets, and what that changes for you.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
robot:runs the attack
clock:very fast
shield:you hold
:::

You block the attacker's way in at 2:10. At 2:11 they are trying another. No person types that fast.

**ARTEX** is an AI-driven penetration testing framework that uses a language model to plan, run tools and decide what to do next. It was published on GitHub in July 2026. Its developer said it was for authorised testing, and took the repository offline in early October after reports of abuse.

## What happened

The FBI issued a warning about it in November 2026. Microsoft [reported](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse) six threat groups using it, including state-backed ones. Microsoft did not describe new attack techniques. The worry is **speed**: agents retry variations and move to the next step at machine pace.

## How you might notice

- Several different attack attempts running at once against the same target.
- Fresh attempts by new routes straight after you contain one.

## What helps

These are ordinary defences, and speed makes them matter more.

- Patch what faces the internet first.
- Require a second sign-in factor, and limit how fast anyone can retry.
- Keep cloud storage private and give machine identities only the access they need.
- Decide in advance what you will switch off automatically. A meeting is too slow.

The [attacks on AI](/docs/security/attacks-on-ai) lesson covers the other direction.
