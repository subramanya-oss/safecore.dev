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

Your Rust compiles. No dangling pointers, no data races. Then it charges a customer the wrong amount, because nothing told the compiler what the right amount was.

[Verus](https://github.com/verus-lang/verus) fills that gap. You state what a function promises, and it checks every possible input before the program runs.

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

## Where it fits

It is aimed at **systems code**, where a bug is expensive: storage, memory allocators, kernels and security components. The 2023 paper that describes it was written by people from VMware Research, Carnegie Mellon University, Microsoft Research, ETH Zurich and UNSW Sydney.

The usual approach is to verify the small part that everything depends on, and test the rest. The promises are removed when the program is compiled, so they cost nothing while it runs.

You stay in one language, which is the attraction. But Verus is young and covers only part of Rust, so expect to rewrite some code, and to help the solver (Z3 again) with a few extra lines on hard proofs.
