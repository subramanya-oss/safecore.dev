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

[cvc5](https://cvc5.github.io) is an open-source solver built mainly by teams at Stanford University and the University of Iowa. It follows CVC4, part of a family of solvers that goes back decades.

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

## Who uses it, and how

Amazon Web Services built a tool called **Zelkova** that turns access policies into logic and asks solvers questions such as "can anyone on the internet read this bucket?". It runs several solvers on the same question, including Z3 and cvc5's predecessor CVC4. You rarely see the solver: it sits underneath another tool.

## One for, one against

| For | Against |
|---|---|
| Can produce a proof with its answer, which another program can check | Smaller community than Z3, so fewer examples to copy |

## Did you know?

- Solvers have their own yearly competition, **SMT-COMP**.
- In 2022 AWS described going from about a thousand solver calls a day to a billion.
- "SMT" stands for *satisfiability modulo theories*: can these statements all be true, knowing how numbers, arrays or bits behave?
