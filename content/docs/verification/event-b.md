---
title: Event-B
subtitle: Start with a simple model, and add detail without breaking what you proved.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:simple model
gear:refine
shield:still true
:::

You cannot hold a whole railway in your head. You can hold one sentence: two trains are never in the same section of track.

**Event-B** starts from that sentence. You write a tiny model that keeps it true, then **refine** it, adding signals, sensors and delays, and prove at each step that the sentence still holds. The tool for it is called Rodin.

## Example: one section of track

Rodin uses its own editor, so this is an outline rather than a file.

```text
INVARIANT   trains_in_section ≤ 1

EVENT enter
  WHEN  trains_in_section = 0
  THEN  trains_in_section := 1

EVENT leave
  WHEN  trains_in_section = 1
  THEN  trains_in_section := 0
```

The invariant is what must always hold. Delete the `WHEN` line of `enter` and the proof can no longer be completed.

## A relative on the rails

Event-B grew out of the **B method**. B itself was used for the automatic train operation software of Paris Metro line 14, which [opened in 1998](https://arxiv.org/pdf/2005.07190): models in B, translated into Ada.

## What it asks of you

Refinement suits systems designed from the top down. If your code already exists, you would be working backwards, and another tool will serve you better.
