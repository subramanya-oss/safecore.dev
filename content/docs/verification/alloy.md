---
title: Alloy
subtitle: Sketch your data and rules, and get shown the case you forgot.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:your rules
search:small worlds
alert:a counterexample
:::

You design file sharing on a whiteboard. Every file has an owner and a list of readers. Someone asks, "can the owner always read it?" Everyone says yes. Nothing on the board says so.

[Alloy](https://alloytools.org), from Daniel Jackson's group at MIT, lets you write the design down and asks it that question.

## Example

```text
sig User {}
sig File { owner: one User, readers: set User }

assert OwnerCanRead { all f: File | f.owner in f.readers }
check OwnerCanRead for 3
```

`sig` describes a kind of thing. `check` asks Alloy to build every small world with up to three of each and look for one where the claim is false. Here it should find one: a file whose owner is not among its readers.

Fix the design by stating the rule, and run it again.

```text
fact { all f: File | f.owner in f.readers }
```

## When to reach for it

Use it early, for permissions, data models and anything where "who is linked to what" matters. It shows you pictures of the failing world, which is easy to discuss with people who do not read logic.

It only searches up to the size you give. No counterexample among three users is good news, not a proof.
