---
title: KeYmaera X
subtitle: Prove things about software that moves physical objects.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:motion and control
gear:differential logic
shield:cannot collide
:::

A car's software decides to brake. Whether that was soon enough depends on speed, distance and physics, not only on code.

[KeYmaera X](https://keymaerax.org), from André Platzer's group, proves claims about such **hybrid systems**: decisions made in steps, acting on a world that changes continuously.

## Example: stop before the wall

```text
v >= 0 & B > 0 & v^2 <= 2*B*(m - x)
  -> [ {x' = v, v' = -B & v >= 0} ] x <= m
```

Read it like this. Suppose the speed `v` is small enough for the distance left, with braking force `B`. Then however long you brake, your position `x` never passes the wall at `m`. The `x' = v` part is a differential equation: position changes at the rate of speed.

## In the air

Researchers used it on **ACAS X**, a system that advises pilots how to avoid a mid-air collision. They [proved a model of its advice safe](https://logic.kastel.kit.edu/pub/acasx-industrial.pdf) for certain aircraft configurations, and showed where it was not.

That careful wording matters. The proof is about a model, under stated conditions. A later paper puts the human effort of the KeYmaera X proof at hundreds of hours.
