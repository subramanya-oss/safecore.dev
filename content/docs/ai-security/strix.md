---
title: Strix: AI agents that test your app
subtitle: Point it at your own application and see what it can break.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
robot:agents probe
bug:find a hole
wrench:you fix it
:::

Your release is on Friday and the last security test was a year ago. [Strix](https://github.com/usestrix/strix) is an open-source tool in which AI agents behave like a small testing team: they explore your app, try attacks and share what they find.

> [!WARNING]
> Only test systems you own or have written permission to test. Running it against anything else can be a crime.

## How a run goes

```mermaid
flowchart LR
  A[You name the target] --> B[Agents explore]
  B --> C[Try an attack]
  C --> D{Does it work?}
  D -->|Yes| E[Report with proof]
  D -->|No| B
  E --> F[You fix and run again]
```

It runs on your machine with Docker and your own language model key, and installs with `pip install strix-agent`. Its [documentation](https://github.com/usestrix/strix) has the current commands.

## Using it well

Start against a copy of your app with made-up data, never production. Read each finding and reproduce it yourself before you act. Watch the model bill.

A clean report means these agents found nothing this time. It is one more check beside [fuzzing](/docs/verification/fuzzing) and review, not a certificate.

This is a different project from the Strix at TU Munich, which builds controllers from logical specifications.
