---
title: Strata
subtitle: One checking engine that many languages can plug into.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:many languages
pipe:one middle form
eye:solvers check
:::

Say your team has a small language of its own, for access rules or workflows, and now you want to check programs written in it. Writing a verifier from scratch would take longer than the project.

[Strata](https://github.com/strata-org/Strata) offers the other half ready-made. It is a shared foundation, written in Lean: you describe your language as a **dialect**, and it gets turned into questions a solver can answer.

## How it works

```mermaid
flowchart LR
  A[Python, Java or JavaScript] --> B[Laurel]
  B --> C[Strata Core]
  C --> D[Conditions to prove]
  D --> E[cvc5 or Z3]
  E -->|Fails| F[Values that break it]
```

The front ends for each language are at different stages, so check what yours supports.

## Example: verifying a program

You need Lean, plus [Z3](/docs/verification/z3) and [cvc5](/docs/verification/cvc5) on your path. The command lives in a companion repository, Strata-CLI.

```bash
lake exe strata verify /path/to/Strata/Examples/SimpleProc.core.st
```

The file name says which dialect it is written in: `.core.st` means Strata Core. When a condition cannot be met, you get the values that break it.

## Who is behind it

It is being built at Amazon Web Services. Byron Cook of AWS [describes](https://www.computerweekly.com/blog/CW-Developer-Network/AWS-bets-big-on-Lean-programming-language-to-bring-mathematical-guarantees-to-agentic-AI) it as a way to verify properties of code that AI agents generate and run. The idea of dialects is loosely borrowed from MLIR, a compiler framework.

Treat it as early work. Its authors warn that things may break between changes, so it suits an experiment better than a release gate. It is open source under Apache 2.0 or MIT, as you prefer.
