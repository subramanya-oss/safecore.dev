---
title: Frama-C for C
subtitle: Analyse the C you already have, and prove the parts that matter.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:C code
eye:analyse
shield:no surprises
:::

You inherit forty thousand lines of C. It drives a pump, the author has left, and nobody is going to rewrite it this year. Where do you start?

[Frama-C](https://www.frama-c.com) works on the code where it is. It is open source, developed at CEA List in France.

## Two ways in

- **Eva** reads your code with no annotations and looks for run-time errors, or shows that they cannot happen.
- **WP** takes promises you write and tries to prove them.

The promises use a language called **ACSL**, inside special comments.

```c
/*@ requires 0 <= lo <= hi;
    assigns \nothing;
    ensures lo <= \result <= hi;
*/
int mid(int lo, int hi) {
    return lo + (hi - lo) / 2;
}
```

```bash
frama-c -wp -wp-rte mid.c
```

`-wp-rte` adds checks for run-time errors such as overflow. `assigns \nothing` promises the function changes no memory, which is the sort of thing a code review rarely confirms.

## In industry

Airbus has used Frama-C for years in verifying its software, and has written its own plug-ins for it, including one that checks code against company coding rules.

The friction is pointers. Once code shares and modifies memory, you must spell out which pieces overlap, and that is often more work than the code itself.
