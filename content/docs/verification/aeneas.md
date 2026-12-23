---
title: Aeneas
subtitle: Turn Rust into Lean, then prove things about it there.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:Rust code
pipe:translate to Lean
shield:prove it
:::

You have Rust that already works and you want to prove something about it, without rewriting it. [Aeneas](https://github.com/AeneasVerif/aeneas) translates it into plain functions that a proof assistant can reason about. Rust's ownership rules are what make this possible: much of the tangle of "who can change this memory?" is already settled by the compiler.

## Example: from Rust to a proof

Start with ordinary Rust.

```rust
pub fn mid(lo: u32, hi: u32) -> u32 {
    lo + (hi - lo) / 2
}
```

A companion tool, **Charon**, reads the crate. Aeneas then writes the Lean files.

```bash
charon cargo --preset=aeneas
./bin/aeneas -backend lean your_crate.llbc
```

In Lean you then state the theorem, `mid` lands between `lo` and `hi`, about the translated function and prove it.

```mermaid
flowchart LR
  A[Your Rust] --> B[Charon]
  B --> C[Aeneas]
  C --> D[Lean functions]
  D --> E[Your theorems]
```

## Who uses it, how and where

Microsoft is writing new cryptography for its **SymCrypt** library in safe Rust and [verifying it with Aeneas and Lean](https://www.microsoft.com/en-us/research/blog/verifying-rust-cryptography-in-symcrypt-from-standards-to-code/), including algorithms meant to resist quantum computers.

## One for, one against

| For | Against |
|---|---|
| Your Rust stays as it is, and the proofs live in Lean | Safe Rust only: no `unsafe`, no concurrency, and some kinds of loop are not supported yet |

## Aeneas or Verus?

With [Verus](/docs/verification/verus) you write promises inside the Rust and a solver does much of the work. With Aeneas the code is left alone and you prove things afterwards, with more effort and more control.

## Did you know?

- Besides Lean, it can produce F*, Coq and HOL4. Lean and HOL4 are the most mature.
- The SymCrypt team reports using AI agents to write proofs, which Lean then checks independently. That is the safe way round: trust the checker, not the writer.
