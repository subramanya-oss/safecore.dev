---
title: "Decepticon: an AI red team"
subtitle: Agents that act out a whole attack, from first look to moving inside.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:agree the rules
robot:agents attack
shield:you learn
:::

> [!IMPORTANT]
> This page is for educational purposes only, not for any other activity.

Your team says the office network is fine. What would someone do with a whole weekend inside it? A **red team** is people who answer that by playing the attacker, with permission.

[Decepticon](https://github.com/BitterSecurity/Decepticon) is an open-source attempt to have AI agents do that job. Separate agents handle looking around, getting in, gaining more rights and moving between machines.

> [!WARNING]
> Never use it on a system or network without explicit written authorisation from its owner. Its own documentation says the same, and in most places unauthorised use is a crime.

## How it is put together

```mermaid
flowchart LR
  A[Owner approves target and rules] --> B[Planner]
  B --> C[Specialist agents]
  C --> D[Commands run in a Kali Linux sandbox]
  D --> E[Findings saved]
  E --> B
```

It runs with Docker and a language model of your choice. The **sandbox** is a walled-off machine where the commands run, on its own network, away from the part that manages the agents.

## Before you try it

Write down what is in scope, what is off limits, when it may run and who to call. Those are the **rules of engagement**, and every engagement in Decepticon starts with them.

Practise on a lab you built for the purpose. An agent can do damage by accident: it may crash a fragile service or lock out accounts. Watch it, and keep a way to stop it.

Its authors publish benchmark scores. Those are their own measurements, so judge it on your own lab.

## If you are the defender

The signs are the same as with any fast automated attack: many paths tried at once, and a new one soon after you close the last. The [ARTEX lesson](/docs/ai-security/artex) covers what helps. [Strix](/docs/ai-security/strix) is the nearer choice if you only want to test one application.
