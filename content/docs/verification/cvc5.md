---
title: cvc5, the second opinion
subtitle: Another solver that speaks the same language as Z3.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:one question
gear:two solvers
eye:compare answers
:::

When one doctor cannot tell you what is wrong, you ask another. Solvers are the same: a question that leaves one stuck may take the other a second.

[cvc5](https://cvc5.github.io) is that second opinion: an open-source solver, led by teams at Stanford University and the University of Iowa, and the successor to CVC4.

## Example: the midpoint, in SMT-LIB

**SMT-LIB** is a shared language for solvers. Write this once as `mid.smt2` and both cvc5 and Z3 can read it.

```text
(set-option :produce-models true)
(set-logic QF_BV)
(declare-const lo (_ BitVec 32))
(declare-const hi (_ BitVec 32))
(define-fun mid () (_ BitVec 32) (bvsdiv (bvadd lo hi) #x00000002))
(assert (bvule lo hi))
(assert (bvult hi #x80000000))
(assert (or (bvslt mid lo) (bvsgt mid hi)))
(check-sat)
(get-model)
```

```bash
cvc5 mid.smt2
```

The answer to expect is `sat`, followed by values of `lo` and `hi` that make `(lo + hi) / 2` wrong.

## Where it works quietly

Amazon Web Services built a tool called **Zelkova** that turns access policies into logic and asks solvers questions such as "can anyone on the internet read this bucket?". It puts the same question to several, including Z3 and cvc5's predecessor CVC4. In 2022 AWS described going from about a thousand solver calls a day to a billion.

What sets cvc5 apart is that it can hand you a **proof** with its answer, for another program to check. What you give up is company: you will find fewer examples to copy than for Z3.

The letters behind all this are **SMT**, *satisfiability modulo theories*: can these statements all be true, knowing how numbers, arrays or bits behave? Solvers compete on that every year, in an event called SMT-COMP.
