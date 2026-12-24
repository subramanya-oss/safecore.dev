---
title: PRISM
subtitle: When the question is "how likely?" and not only "can it happen?".
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:add chances
gear:compute
eye:how likely
:::

Your service retries a failed call twice. Your manager asks what share of requests still fail. "Very few" is not a number.

[PRISM](https://www.prismmodelchecker.org) is a **probabilistic model checker**: you put chances on the steps of a model, and it calculates the answer. Its development is led from the University of Oxford, and it began at Birmingham.

## Example: three tries

Each call succeeds nine times in ten.

```text
dtmc

module retry
  tries : [0..3] init 0;
  ok : bool init false;

  [] !ok & tries<3 -> 0.9 : (ok'=true) + 0.1 : (tries'=tries+1);
endmodule
```

Ask for the chance of ever succeeding.

```text
P=? [ F ok ]
```

The answer should be 0.999: all three calls have to fail, and 0.1 × 0.1 × 0.1 is 0.001.

## Where it earns its place

Protocols that toss coins, hardware that fails now and then, batteries, queues. Anywhere the design is "good enough, usually" and you need to say how usually.

The result is only as good as your probabilities. That model also assumes failures are independent, and in real outages they often are not.
