---
title: Incident response
subtitle: What to do when something has gone wrong, and how to be ready before it does.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bell:an alert
shield:contain it
list:learn from it
:::

It is two in the morning. Your phone buzzes: someone is signing in to an admin account from a country where you have no staff. What do you do first? Who do you wake? Are you allowed to switch the server off?

Incident response is deciding those things **before** that night, so you are not inventing them while half asleep.

## The four stages

This is the classic cycle from NIST's incident handling guide (SP 800-61, revision 2). Revision 3, from 2025, arranges the same work around the Cybersecurity Framework, but this version is still the easiest way to learn it.

### 1. Get ready

Do the boring work while nothing is on fire.

- Write down who decides, who investigates and who talks to customers.
- Keep a contact list somewhere that still works if email is down.
- Turn on logging, and check that the logs are really being kept.
- Restore a backup. A backup you have never restored is only a hope.

### 2. Notice and understand

Something looks odd. Before you act, find out what you can: which account, which machine, since when, and what it touched. Start a timeline right away and write down what you see and what you do, with the time. Your memory will not be as good as you think.

### 3. Contain, clean up, recover

First stop it spreading: disable the account, cut the machine off the network. Then remove the cause, such as the malware, the stolen key or the unpatched hole. Only then bring things back, and watch them closely.

> [!TIP]
> Disconnecting a machine is often better than powering it off. Turning it off throws away what was in memory, which may be your best evidence.

### 4. Learn

A week later, sit down and ask what happened, what helped and what got in the way. Blame nobody. If people fear blame, they stop telling you the truth, and then you learn nothing.

## Try it: a 30-minute rehearsal

Get your team in a room and read this out: "A laptop with access to production was left on a train this morning."

- Who hears about it first?
- What can you revoke, and how quickly?
- How would you know whether anyone used it?

The awkward silences show you what to fix.

## The flow

```mermaid
flowchart TD
    S0["Get ready"] --> S1["Notice"] --> S2["Contain"] --> S3["Clean up"] --> S4["Recover"] --> S5["Learn"]
    S5 -. "and again" .-> S0
```

## Tools and how they are used

| Tool | Use it for |
| --- | --- |
| A SIEM, such as Splunk or Elastic | Searching logs from many systems in one place |
| An EDR agent | Seeing and isolating a suspicious machine |
| Velociraptor | Collecting evidence from machines |
| A shared timeline document | Recording what you saw and did |

## Check yourself

::: details Why contain before you clean up?
If the attacker can still move, they can undo your cleaning or reach more systems while you work.
:::

::: details Why write a timeline during the incident and not after?
People forget the order of events fast, especially under stress.
:::

## Where it fits

In NIST CSF 2.0 this is mainly **RS Respond and RC Recover, with DE Detect before them**.
