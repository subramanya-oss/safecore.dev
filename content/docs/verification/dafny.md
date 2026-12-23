---
title: Dafny
subtitle: Write the promise beside the code, and the tool checks it as you type.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:code and promise
gear:verifier
shield:ready to ship
:::

You write a function, and before you have finished typing, your editor underlines a line: *this might not be true*. No test has run. [Dafny](https://dafny.org) has read your promise and found it cannot yet keep it.

It looks like an everyday language with two extra words, `requires` (what must be true going in) and `ensures` (what will be true coming out). Rustan Leino started it at Microsoft Research, and Amazon now supports its development.

## Example: the middle of a range

```dafny
method Mid(lo: int, hi: int) returns (m: int)
  requires lo <= hi
  ensures lo <= m <= hi
{
  m := lo + (hi - lo) / 2;
}
```

```bash
dafny verify mid.dfy
```

Change the body to `m := hi + 1;` and Dafny should refuse, pointing at the promise you broke. You write no proof here: a solver (Z3) does the work behind the screen.

## In real projects

AWS publishes a version of its Encryption SDK written in Dafny. A Microsoft Research project called **IronFleet** used it to verify a working key-value store spread across several machines. Cedar, AWS's policy language, was first modelled in Dafny and later moved to [Lean](/docs/verification/lean).

Verified Dafny can be **turned into** C#, Java, Go, Python or JavaScript, so the checked code drops into an ordinary project.

```mermaid
flowchart LR
  A[Write code and promises] --> B[Dafny verifies]
  B -->|Fails| A
  B -->|Passes| C[Compile to your language]
  C --> D[Use it in your service]
```

## Before you choose it

A team can read it on the first day. The hard day comes later, when the solver gets stuck and cannot say clearly why.
