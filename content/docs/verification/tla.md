---
title: TLA+ and model checking
subtitle: Find the unlucky ordering before your users do.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
people:two at once
clock:every order
alert:the bad one
:::

The account holds 100. Two requests arrive together, each wanting to take 100. Both check the balance, both see enough, both pay. The balance is now minus 100.

Tests rarely catch this, because it needs the steps to land in one particular order. A **model checker** tries every order.

## Use case: the double payment

You do not check your real code. You write a small **model** of the idea.

```tla
---- MODULE Lock ----
EXTENDS Integers
VARIABLES balance, pc

Init == balance = 100 /\ pc = [w \in {1, 2} |-> "check"]

Check(w) == /\ pc[w] = "check"
            /\ balance >= 100
            /\ pc' = [pc EXCEPT ![w] = "pay"]
            /\ UNCHANGED balance

Pay(w) == /\ pc[w] = "pay"
          /\ balance' = balance - 100
          /\ pc' = [pc EXCEPT ![w] = "done"]

Next == \E w \in {1, 2} : Check(w) \/ Pay(w)
NeverOverdrawn == balance >= 0
====
```

The settings file, `Lock.cfg`, says where to start and what must stay true.

```text
INIT Init
NEXT Next
INVARIANT NeverOverdrawn
CHECK_DEADLOCK FALSE
```

The checker, TLC, comes with the [TLA+ tools](https://github.com/tlaplus/tlaplus). When `NeverOverdrawn` can be broken, it prints the steps that get there, one by one.

## The fix

Make checking and paying **one step**, so nobody can slip between them. In real code that is a transaction or a lock.

## The flow

```mermaid
flowchart LR
  A[Write the steps] --> B[Say what must stay true]
  B --> C[Checker tries every order]
  C -->|Broken| D[Read the trace]
  D --> E[Change the design]
  E --> C
  C -->|Holds| F[Now write the code]
```

Amazon engineers have described using TLA+ on services such as S3 and DynamoDB, where it found design bugs that review and testing had missed.

A model that passes says your **design** is sound at the size you checked. Your code still has to follow it.
