---
title: Deterministic simulation testing
subtitle: Put the whole system in a pretend world where every bad day can be replayed.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
globe:a pretend world
wifi:break things
clock:replay it exactly
:::

A customer was charged twice. It happened once, on a Tuesday, when the network hiccuped at just the wrong moment. You run it again and it works. How do you fix a bug you cannot make happen?

**Deterministic simulation testing** (DST) takes away the luck. The network, the clock, the disk and the order of events are all played by your test, and every random choice comes from one number, the **seed**. Same seed, same run, same bug, every time.

## Example: the double charge

A client pays 100. If it hears nothing back, it tries again. Here the network is a few dice rolls.

```js
function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function run(seed) {
  const chance = random(seed);
  let charged = 0;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (chance() < 0.3) continue;   // the request is lost
    charged += 100;                 // the server charges
    if (chance() < 0.3) continue;   // the reply is lost
    break;
  }
  return charged;
}

for (let seed = 1; seed <= 1000; seed++) {
  if (run(seed) > 100) { console.log('seed', seed, 'charged twice'); break; }
}
```

```bash
node sim.mjs
```

A thousand bad days run in a blink. When one seed charges twice, `run(thatSeed)` does it again as often as you like.

The fix is to send an ID with the payment, and have the server ignore an ID it has already charged.

## The flow

```mermaid
flowchart LR
  A[Pick a seed] --> B[Run the system in the simulator]
  B --> C[Inject faults]
  C --> D{Rules still true?}
  D -->|Yes| A
  D -->|No| E[Replay the same seed and fix]
```

## Who does this

- **FoundationDB** made the idea famous: its team built the simulator before building the database.
- **TigerBeetle**, a database for financial transactions, calls its simulator [VOPR](https://docs.tigerbeetle.com/about/vopr). It shakes the clock, disk and network, and a failure can be reproduced from its seed and commit.
- **[Antithesis](https://antithesis.com/resources/deterministic_simulation_testing/)**, founded by people from FoundationDB, runs ordinary software inside a deterministic virtual machine.
- In Rust, [turmoil](https://docs.rs/turmoil) and [madsim](https://github.com/madsim-rs/madsim) give you the simulated world as a library.

## The price

It works best when designed in from the start: code that reads the real clock or opens real sockets cannot be replayed. A quiet run also proves nothing about the days you did not simulate, or about faults your pretend network does not know how to cause. Teams still test on real machines.

## Next to the others

[Fuzzing](/docs/verification/fuzzing) varies the input. DST varies what happens **around** the code. A [TLA+](/docs/verification/tla) model checks your design, while DST runs the real thing.

It suits AI-written code well: the assistant gets a seed that fails, and there is no arguing about whether the bug is real.
