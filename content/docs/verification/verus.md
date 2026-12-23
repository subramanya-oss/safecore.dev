---
title: Verus
subtitle: Proofs for Rust, written in Rust.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:Rust code
lock:add promises
shield:verified
:::

Rust's compiler already stops whole families of memory bugs. It does not know whether your answer is **right**. [Verus](https://github.com/verus-lang/verus) adds that: you state what a function promises, and it checks every possible input before the program runs.

## Example: the middle of a range

```rust
use vstd::prelude::*;

verus! {

fn mid(lo: u32, hi: u32) -> (m: u32)
    requires lo <= hi,
    ensures lo <= m <= hi,
{
    lo + (hi - lo) / 2
}

fn main() {}

}
```

```bash
verus mid.rs
```

Write `(lo + hi) / 2` instead and Verus should reject it, because `lo + hi` might not fit in a `u32`. It checks real machine numbers, not ideal ones.

## Who uses it, how and where

It is mostly used for **systems code**, where a bug is expensive: storage, memory allocators, kernels and security components. It began as a research effort involving Carnegie Mellon University, Microsoft Research, VMware Research and others, and Microsoft and Amazon researchers work with it.

The usual approach is to verify the small part that everything depends on, and test the rest.

## One for, one against

| For | Against |
|---|---|
| You stay in Rust: code, promises and proofs in one file | Young, and supports only part of Rust, so some code has to be rewritten |

## Did you know?

- The promises disappear when the program is compiled. They cost nothing while it runs.
- Verus uses a solver, Z3, underneath. A hard proof often means helping it with a few extra lines.
