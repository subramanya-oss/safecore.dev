---
title: Trusting code you didn't write
subtitle: Writing code got cheap. Knowing it is right did not.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
robot:writes code
search:check it
shield:ship it
:::

You ask an assistant for a function that splits a bill. It arrives in four seconds, reads well and passes the one example you tried. Then three people split 100 cents and each is charged 33. Where did the last cent go?

Nobody was careless in an unusual way. The code simply arrived faster than anyone could think about it. When writing is cheap, **checking** is the part worth getting good at.

## Ways to check, from light to heavy

| Way | The question it answers | What it costs | Lesson |
|---|---|---|---|
| Example tests | Does it work for the cases I thought of? | Little | |
| Property tests | Does this rule hold for many inputs I did not think of? | Little | [Property testing](/docs/verification/property-testing) |
| Fuzzing | What input breaks it? | Machine time | [Fuzzing](/docs/verification/fuzzing) |
| Simulation testing | What happens when the network, clock or disk misbehaves? | A design that allows it | [DST](/docs/verification/simulation-testing) |
| Solvers | Is there *any* value that breaks this calculation? | Some thought | [Z3](/docs/verification/z3), [cvc5](/docs/verification/cvc5) |
| Model checking | Can these steps happen in an order that goes wrong? | A small model | [TLA+](/docs/verification/tla), [Quint](/docs/verification/quint), [Alloy](/docs/verification/alloy), [P](/docs/verification/p-language), [PRISM](/docs/verification/prism), [NuSMV](/docs/verification/nusmv), [mCRL2](/docs/verification/mcrl2) |
| Proof | Does the rule hold in every case, checked by a machine? | A lot | [Lean](/docs/verification/lean), [Dafny](/docs/verification/dafny), [Verus](/docs/verification/verus), [Aeneas](/docs/verification/aeneas), [Strata](/docs/verification/strata), [Bend](/docs/verification/bend), [Rocq](/docs/verification/rocq), [Isabelle](/docs/verification/isabelle), [SPARK](/docs/verification/spark), [JML](/docs/verification/jml), [Frama-C](/docs/verification/frama-c), [Event-B](/docs/verification/event-b), [KeYmaera X](/docs/verification/keymaera-x) |

Lower rows ask more of you and can rule out more. None of them can tell you that you asked for the right thing.

## Where to start

```mermaid
flowchart LR
  A[What must never happen?] --> B[Write it as a rule]
  B --> C{What would failure cost?}
  C -->|An annoyed user| D[Property tests]
  C -->|Money or data| E[Add fuzzing and a model]
  C -->|Someone's life| F[Proof and a safety standard]
```

Start with the sentence "this must never happen". For the bill: *the shares must add up to the total*. Every tool in this section is a different way of holding code to a sentence like that, and writing it before the code is [spec-first work](/docs/verification/specs-kiro).

People who build aircraft have done this for decades, so it is worth [seeing how they work](/docs/verification/safety-critical) first.
