---
title: Quint
subtitle: The ideas of TLA+, written in a way that reads like code.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:write the model
gear:run many orders
alert:see it break
:::

Many programmers open a TLA+ file, see `/\` and `'`, and close it again. [Quint](https://github.com/informalsystems/quint), from Informal Systems, keeps the same way of thinking and gives it a syntax you can mostly read on first sight, with types and editor support.

## Use case: the double payment again

This is the model from the [TLA+ lesson](/docs/verification/tla), written in Quint.

```quint
module lock {
  var balance: int
  var pc: int -> str

  action init = all {
    balance' = 100,
    pc' = Map(1 -> "check", 2 -> "check"),
  }

  action check(w) = all {
    pc.get(w) == "check",
    balance >= 100,
    pc' = pc.set(w, "pay"),
    balance' = balance,
  }

  action pay(w) = all {
    pc.get(w) == "pay",
    balance' = balance - 100,
    pc' = pc.set(w, "done"),
  }

  action step = {
    nondet w = Set(1, 2).oneOf()
    any { check(w), pay(w) }
  }

  val neverOverdrawn = balance >= 0
}
```

`init` is the starting point, `step` is anything that can happen next, and `neverOverdrawn` is the sentence that must stay true.

```bash
npm install -g @informalsystems/quint
quint run lock.qnt --invariant=neverOverdrawn
```

## Run or verify

```mermaid
flowchart LR
  A[Model] --> B[quint run: tries random orders]
  B -->|Breaks it| C[Read the trace and fix]
  C --> A
  B -->|Nothing found| D[quint verify: checks them all, up to a limit]
```

`quint run` is quick and picks orders at random, so finding nothing is not a promise. `quint verify` hands the model to a checker that examines every order up to a number of steps. It needs Java.

Quint is a good first step for a team. A model this small is also a clear thing to give an assistant: "write the code, and keep it to these steps."
