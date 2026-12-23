---
title: Getting AI code to production
subtitle: Put the checks in the path, so nobody has to remember them.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
robot:a change
gear:gates
server:production
:::

Friday, five o'clock. The fix is small, the assistant says it is fine, and someone wants to go home. Will anyone run the property tests by hand?

Probably not. So do not ask them to: put the checks in the build, where they run whether or not anyone remembers.

## The flow

```mermaid
flowchart LR
  A[Person writes the rules] --> B[Assistant writes code]
  B --> C[Types and lint]
  C --> D[Tests and properties]
  D --> E[Fuzz the edges]
  E --> F[Person reviews the rules and the change]
  F --> G[Release a little, watch, then more]
  C -->|fails| B
  D -->|fails| B
  E -->|fails| B
```

## Who owns what

| You | The assistant | The machine |
|---|---|---|
| Decide what must never happen | Writes code, tests and proofs | Runs every check, every time |
| Review any change to a rule | Fixes what fails | Blocks what does not pass |

The important line is the second one in your column. An assistant trying to make a check pass may change the check. Treat an edited test, a removed rule or a skipped case as a bigger event than the code change itself.

## Start small

1. Pick the one thing that would hurt most if it broke.
2. Write it as a sentence, then as a property test.
3. Make the build fail when it fails.
4. Add fuzzing where input comes from outside.
5. Reach for a model or a proof only where the cost of being wrong pays for it.
