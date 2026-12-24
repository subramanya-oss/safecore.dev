---
title: Rocq (formerly Coq)
subtitle: The proof assistant behind a verified C compiler.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:state it
robot:build a proof
shield:kernel checks
:::

How do you know your **compiler** did not change the meaning of your program? For most compilers, you trust it. For [CompCert](https://compcert.org), a C compiler, the translation was proved correct in Coq.

In 2025 Coq was renamed [**Rocq**](https://rocq-prover.org), so you will see both names.

## Example

```coq
From Stdlib Require Import Arith Lia.

Definition mid (lo hi : nat) := lo + (hi - lo) / 2.

Theorem mid_in_range : forall lo hi, lo <= hi -> lo <= mid lo hi <= hi.
Proof.
  intros lo hi H. unfold mid.
  assert ((hi - lo) / 2 <= hi - lo) by (apply Nat.div_le_upper_bound; lia).
  lia.
Qed.
```

```bash
rocq compile mid.v
```

The lines between `Proof` and `Qed` are **tactics**: instructions that build the proof step by step. `lia` settles simple integer arithmetic.

## What testing found

Researchers threw large numbers of random C programs at several compilers with a tool called Csmith. They did find bugs in CompCert, [in the parts that had not been proved](https://www-old.cs.utah.edu/~regehr/papers/pldi11-preprint.pdf), and could not find wrong code coming from the verified core they tested. It is a neat picture of what a proof covers, and what it does not.

Expect a long apprenticeship. Rocq rewards patience and is a poor fit for a deadline next week.
