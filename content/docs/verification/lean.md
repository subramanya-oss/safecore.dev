---
title: Proving it with Lean
subtitle: Write the claim, give the proof, and let a small trusted checker decide.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:state the claim
robot:find a proof
shield:Lean checks it
:::

[Lean](https://lean-lang.org) is both a programming language and a proof assistant. You write a function and a claim about it in the same file. If the proof does not add up, the file does not compile.

## Use case: the middle of a range

In the [solver lesson](/docs/verification/z3) we asked whether a midpoint can land outside its range. Here we prove that it cannot.

```lean
def mid (lo hi : Nat) : Nat := lo + (hi - lo) / 2

theorem mid_in_range (lo hi : Nat) (h : lo ≤ hi) :
    lo ≤ mid lo hi ∧ mid lo hi ≤ hi := by
  unfold mid
  omega
```

Read the first two lines of the theorem and you know what is promised: if `lo` is not above `hi`, the middle stays between them. `unfold` opens up the definition, and `omega` is a built-in step that settles this kind of whole-number arithmetic.

Notice what it does **not** say. `Nat` in Lean has no upper limit, so this proof says nothing about overflow. For that, state the claim about fixed-size numbers, as the Z3 example does.

## A proof by induction

Some claims need a step at a time: show it for zero, then show that each number passes it to the next.

```lean
def double : Nat → Nat
  | 0 => 0
  | n + 1 => double n + 2

theorem double_eq (n : Nat) : double n = 2 * n := by
  induction n with
  | zero => rfl
  | succ n ih =>
    show double n + 2 = 2 * (n + 1)
    omega
```

## Who uses it, how and where

- **Mathematicians** build a shared library of proofs called *mathlib*.
- **Amazon Web Services** models its Cedar authorization language in Lean, proves safety properties about the model, and tests the real Rust code against it.
- **AI research**: Google DeepMind's AlphaProof wrote its proofs in Lean.

## One for, one against

| For | Against |
|---|---|
| A small kernel checks every proof, so you need not trust whoever wrote it | Steep to learn, especially if proofs are new to you |

## Did you know?

- In 2024 AlphaProof, with AlphaGeometry 2, solved four of six International Mathematical Olympiad problems, a silver-medal score.
- The Fields medallist Peter Scholze asked the community to check one of his hardest theorems in Lean. They did.
- Lean is also a programming language, and much of Lean is written in Lean.

## With an assistant

```mermaid
flowchart LR
  A[You write the theorem] --> B[Assistant writes a proof]
  B --> C{Lean accepts?}
  C -->|No, here is why| B
  C -->|Yes| D[Check nothing was skipped]
```

The last box matters. Lean lets you write `sorry` to leave a gap for later, and only warns about it. An assistant in a hurry may leave one in. Make the build fail on that warning, and use `#print axioms mid_in_range` to see what a proof rests on: `sorryAx` in that list means it is not proven.

And check the theorem did not change. A weaker claim is easier to prove.
