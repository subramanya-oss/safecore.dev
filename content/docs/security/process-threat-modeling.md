---
title: Threat modeling
subtitle: Thinking like an attacker while the thing is still easy to change.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:draw the system
search:what can go wrong?
wrench:fix it
:::

You already do this. Before a holiday you wonder whether you locked the back window. Threat modeling is the same habit, applied to software, with the answers written down.

## Four questions

1. **What are we building?** Draw it: the users, the services, the data and the arrows between them. A whiteboard is fine.
2. **What can go wrong?** Look at each arrow, especially where data crosses from something you do not trust into something you do.
3. **What will we do about it?** Fix it, reduce it, hand it to someone else, or accept it on purpose.
4. **Did we do a good job?** Check later that the fixes exist and that the drawing still matches reality.

## STRIDE: a prompt for question two

Staring at a diagram and asking "what can go wrong?" is hard. STRIDE, which came out of Microsoft, gives you six things to ask about.

| Letter | Threat | Ask yourself |
| --- | --- | --- |
| S | Spoofing | Can someone pretend to be another person or service? |
| T | Tampering | Can someone change data they should not? |
| R | Repudiation | Can someone deny doing it, with no record to show otherwise? |
| I | Information disclosure | Can someone see what they should not? |
| D | Denial of service | Can someone stop it working for others? |
| E | Elevation of privilege | Can someone gain rights they were never given? |

## An example: password reset

A user types their email, gets a link and picks a new password. A few minutes of STRIDE turns up:

- **Information disclosure:** the page says "no such account", so anyone can test which emails are registered. Show the same message either way.
- **Spoofing:** the link never expires, so an old email opens the account. Make it short-lived and usable once.
- **Denial of service:** someone requests thousands of resets to flood a person's inbox. Limit how often it can be asked.
- **Repudiation:** nothing records who reset what. Log it.

None of this needs a security expert. It needs someone to ask.

## The flow

```mermaid
flowchart TD
    S0["Draw the system"] --> S1["Ask what can go wrong"] --> S2["Decide what to do"] --> S3["Check it was done"]
    S3 -. "and again" .-> S0
```

## Tools and how they are used

| Tool | Use it for |
| --- | --- |
| A whiteboard | The first drawing |
| OWASP Threat Dragon | Drawing the system and recording threats |
| Microsoft Threat Modeling Tool | STRIDE prompts on a diagram |
| Your issue tracker | Making sure fixes happen |

## Check yourself

::: details When is the best time to threat model?
While designing, before the code exists. Changing a drawing is much cheaper than changing a running system.
:::

::: details Is it fine to accept a risk?
Yes, if someone with the authority to do so decides it knowingly and writes down why.
:::

## Where it fits

In NIST CSF 2.0 this is mainly **ID.RA Risk assessment**.
