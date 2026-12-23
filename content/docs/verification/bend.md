---
title: Proofs and Bend
subtitle: Make the assistant show its work, and let the compiler mark it.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:you write a law
robot:AI writes proof
shield:compiler checks
:::

You ask an assistant to add one feature to a game, and it quietly lets the player walk through walls. No test covered walls. What if the rule "you cannot pass through a wall" were part of the program, and the build refused to finish until the assistant showed it still held?

That is the promise of a **proof**: not "it worked when we tried", but "it holds in every case", with a machine checking each step. Proofs used to be slow, specialist work. An assistant that can write them changes who can afford them.

## Bend

[Bend](https://github.com/bendlang/bend) is a young language built around this idea. You write **laws**, the rules your program must keep. Proofs are written as ordinary functions, often by an assistant.

Here is the example from its documentation: adding zero to any number gives that number back.

```python
import Base

# CLAIM: for every nat x, x + 0 equals x.
law add_zero:
  for x: Nat
  {Nat.add(x, 0n) == x : Nat}

# PROOF: induction on `x`, one rewrite (`%`) per step.
def add_zero(x):
  match x:
    case 0n:
      {==}
    case 1n+xp:
      %add_zero(xp) : {1n+Nat.add(xp, 0n) == 1n+_ : Nat}
      {==}
```

Checking it prints:

```text
ALL PROOFS CHECK
Use --verdict for mathematical validity.
```

That second line matters. The everyday check is fast; `--verdict` runs the stricter one.

## Before you rely on it

Its own documentation lists real limits:

- There is no proof search, so proofs take effort.
- Nothing can be proven about floating point numbers.
- The compiler is mostly AI-written and not yet fully audited.

## Older and steadier

Lean, Rocq and Isabelle are proof assistants with long track records. Dafny and Verus put proofs next to ordinary-looking code. The seL4 operating system kernel and the CompCert C compiler are well-known verified programs.

## The catch with every proof

A proof shows the code matches the law. It cannot show the law is what you meant. "The result is sorted" is satisfied by returning an empty list. **Read the laws**, even when you never read the proof.
