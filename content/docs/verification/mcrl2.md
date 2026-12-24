---
title: mCRL2
subtitle: Describe processes that talk to each other, then look at every state they can reach.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:processes
wifi:they talk
eye:see the states
:::

Two parts of a machine each wait politely for the other to go first. Nothing crashes. Nothing happens either.

That is a **deadlock**, and [mCRL2](https://www.mcrl2.org) is good at finding it. You describe each part as a process made of actions, and the tools build the map of everything the whole can do. It comes from Eindhoven University of Technology, with the University of Twente.

## Example: a coffee machine

```text
act coin, coffee;
proc Machine = coin . coffee . Machine;
init Machine;
```

The dot means "then". Turn it into a graph you can look at.

```bash
mcrl22lps machine.mcrl2 machine.lps
lps2lts machine.lps machine.lts
ltsgraph machine.lts
```

## At CERN

The control software of the CMS experiment is built from more than 30,000 small state machines. Researchers from CERN and Eindhoven [translated parts of it into mCRL2](https://www.arxiv.org/pdf/1101.5324) and checked small subsystems.

## Honestly

The language is mathematical, and large models can have more states than your computer can hold. Start with two processes, not twenty. It is open source under the Boost licence.
