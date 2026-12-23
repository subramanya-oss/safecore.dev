---
title: Specs first, with Kiro
subtitle: Agree on what you want before any code is written.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:your idea
list:written spec
gear:code and tests
:::

"Add password reset." Four words, and an assistant will happily fill in the rest: how long the link lasts, what happens if it is used twice, whether an unknown email is told so. You find out what it decided when a user does.

[Kiro](https://kiro.dev/docs/specs/), a coding tool from Amazon Web Services, asks for those decisions first and writes them down as a **spec**.

## Three files

| File | What is in it |
|---|---|
| `requirements.md` (or `bugfix.md`) | What must happen, in testable sentences |
| `design.md` | How it will be built |
| `tasks.md` | The work, step by step |

## Sentences a test can hold you to

Requirements use a pattern called **EARS**, the Easy Approach to Requirements Syntax.

```text
WHEN a user asks to reset a password
THE SYSTEM SHALL email a link that works once

IF the link is older than 30 minutes
THEN THE SYSTEM SHALL refuse it
```

`WHEN` covers normal behaviour, `IF ... THEN` covers things going wrong. You can argue about "30 minutes" now, when changing it costs one line.

## From sentence to test

```mermaid
flowchart LR
  A[Idea] --> B[requirements.md]
  B --> C[Look for gaps and contradictions]
  C --> D[design.md]
  D --> E[tasks.md]
  E --> F[Code]
  B --> G[Properties]
  G -->|many random cases| F
```

Kiro can pick properties out of your requirements, such as "a used link never works again", and run many random cases against the code. That is [property testing](/docs/verification/property-testing), starting from your own words. An optional analysis step looks for requirements that contradict each other or say nothing about a case, and asks you which you meant.

## For a bug

A bugfix spec writes down three things: what happens now, what should happen, and **what must not change**. The last one is what stops a fix from breaking something else.

## One for, one against

| For | Against |
|---|---|
| Decisions are written where a person can review them | More reading and approving before code appears; for a tiny change it can be too much |

## Did you know?

- Kiro's team has written about proving properties of parts of Kiro itself in [Lean](/docs/verification/lean).
- You can borrow the habit without the tool: write the `WHEN` and `IF` sentences, and give them to whatever assistant you use.

A spec is only as good as what you put in it. Passing tests show the code matches the spec, not that the spec is what your users need.
