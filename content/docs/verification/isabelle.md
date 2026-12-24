---
title: Isabelle
subtitle: A proof assistant with strong automation and readable proofs.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:state it
gear:automation helps
shield:proved
:::

In 1998 a proof that oranges are best stacked the way greengrocers stack them, the **Kepler conjecture**, was so large that referees could not fully check it. The answer was to check it by machine. The project, Flyspeck, finished in 2014 using [Isabelle](https://isabelle.in.tum.de) together with another assistant, HOL Light.

## Example

```text
theory Mid
  imports Main
begin

definition mid :: "nat ⇒ nat ⇒ nat" where
  "mid lo hi = lo + (hi - lo) div 2"

lemma mid_in_range:
  assumes "lo ≤ hi"
  shows "lo ≤ mid lo hi ∧ mid lo hi ≤ hi"
  using assms unfolding mid_def by presburger

end
```

Open `Mid.thy` in the Isabelle editor and it checks as you type. `presburger` is a built-in method for this kind of arithmetic.

## Its best-known customer

The [seL4 microkernel](/docs/verification/sel4) is proved in Isabelle/HOL.

Proofs can be written in a structured style that reads close to a written argument, and a tool called Sledgehammer searches for steps using outside solvers. You still have to know what to ask it, and the logic takes a while to feel natural.
