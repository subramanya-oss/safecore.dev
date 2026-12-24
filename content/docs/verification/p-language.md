---
title: The P language
subtitle: Write a distributed design as machines that send messages, then let a checker shake it.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:state machines
wifi:send messages
alert:find the race
:::

Two servers each believe they hold the latest copy of a file. Both are following their own code correctly. The bug is in the conversation between them.

[P](https://p-org.github.io/P/) is a language for that conversation. You write each part of your system as a **state machine** that sends and receives events, and a checker explores the ways those events can interleave.

## Example: one account

This is one machine from a model. A test machine would send it payments.

```text
event ePay: int;

machine Account {
  var balance: int;

  start state Open {
    entry { balance = 100; }

    on ePay do (amount: int) {
      balance = balance - amount;
      assert balance >= 0, "overdrawn";
    }
  }
}
```

## Where it has been used

Amazon used P when it moved S3 to strong consistency, the change that means a read right after a write returns the new data. The team modelled [the core protocols involved](https://p-org.github.io/P/casestudies) and checked them before launch in December 2020.

## Before you start

It reads like programming, so engineers pick it up faster than mathematical notation. The model is still separate from your real code, and it can drift. Update both together, or the check means less each month.
