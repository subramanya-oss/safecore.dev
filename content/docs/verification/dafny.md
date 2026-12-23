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

[Dafny](https://dafny.org) looks like an everyday language with two extra words: `requires` (what must be true going in) and `ensures` (what will be true coming out). Rustan Leino started it at Microsoft Research, and it is now developed with support from Amazon.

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

## Who uses it, how and where

- **Amazon Web Services** has used Dafny for security-related libraries, including its Encryption SDK.
- **IronFleet**, a Microsoft Research project, used it to verify a working distributed key-value store.
- Verified Dafny can be **turned into** C#, Java, Go, Python or JavaScript, so the checked code drops into an ordinary project.

```mermaid
flowchart LR
  A[Write code and promises] --> B[Dafny verifies]
  B -->|Fails| A
  B -->|Passes| C[Compile to your language]
  C --> D[Use it in your service]
```

## One for, one against

| For | Against |
|---|---|
| Reads like normal code, so a team can start quickly | When the solver gets stuck, the reason can be hard to work out |

## Did you know?

- AWS's Cedar policy language was first modelled in Dafny, then moved to [Lean](/docs/verification/lean).
- Dafny is a popular target for testing whether AI can write code **with** its proof, because a wrong proof is rejected automatically.
