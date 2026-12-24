---
title: NuSMV and the SMV language
subtitle: A classic model checker for systems that move between a fixed set of states.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:states and moves
gear:check all
clock:over time
:::

A traffic light controller has a handful of states. You can list them on one hand. And yet "green is always followed by yellow" is the sort of thing you want to be sure of, not fairly sure of.

[NuSMV](https://nusmv.fbk.eu) checks that. You describe the states and how they change in the **SMV** language, then state what must be true over time.

## Example

```text
MODULE main
VAR light : {red, green, yellow};
ASSIGN
  init(light) := red;
  next(light) := case
    light = red    : green;
    light = green  : yellow;
    light = yellow : red;
    TRUE           : light;
  esac;

LTLSPEC G (light = green -> X light = yellow)
```

```bash
NuSMV light.smv
```

`G` means "always" and `X` means "in the next step". Change the green line to jump to `red`, and it should print the sequence of states that breaks the rule.

## Family tree

SMV was written by Ken McMillan at Carnegie Mellon, and was a landmark in checking very large state spaces without listing each state. NuSMV is a rebuild of it. Its successor, [nuXmv](https://nuxmv.fbk.eu), adds real numbers and unbounded integers, and is free for academic and non-commercial use.

It fits hardware and controllers well. For software with queues and growing data, [P](/docs/verification/p-language) or [TLA+](/docs/verification/tla) are easier to write.
