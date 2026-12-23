---
title: Property testing
subtitle: State the rule once and let the machine hunt for the case that breaks it.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:one rule
gear:many inputs
bug:smallest failure
:::

An ordinary test says "splitting 90 cents between 3 people gives 30 each". It passes. You picked a number that divides nicely, without noticing.

A **property test** states the rule instead, *the shares add up to the total*, and lets the tool pick the numbers.

## Use case: the bill splitter

This is the function an assistant might hand you.

```js
import fc from 'fast-check';

const split = (cents, people) => Array(people).fill(Math.round(cents / people));

fc.assert(fc.property(
  fc.integer({ min: 0, max: 1_000_000 }), fc.integer({ min: 1, max: 50 }),
  (cents, people) => split(cents, people).reduce((a, b) => a + b, 0) === cents,
));
```

```bash
npm install fast-check
node split.test.mjs
```

[fast-check](https://fast-check.dev) tries many pairs. When one fails, it **shrinks** it: it keeps making the numbers smaller while the test still fails, so you get a tiny case you can reason about.

## The fix

Give everyone the whole cents, then hand out the leftovers one at a time.

```js
const split = (cents, people) =>
  Array.from({ length: people }, (_, i) =>
    Math.floor(cents / people) + (i < cents % people ? 1 : 0));
```

## The flow

```mermaid
flowchart LR
  A[Write the rule] --> B[Tool makes inputs]
  B --> C{Rule holds?}
  C -->|Yes| B
  C -->|No| D[Shrink the input]
  D --> E[Fix the code]
  E --> B
```

## Rules worth trying

- Saving then loading gives back the same thing.
- Sorting keeps every item and puts them in order.
- Doing it twice is the same as doing it once.
- A fast version agrees with a slow, obvious one.

Ask your assistant for the properties as well as the code, then **read the properties**. They are much shorter than the code, and a weak one passes anything.
