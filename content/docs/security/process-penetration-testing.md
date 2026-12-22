---
title: Penetration testing
subtitle: Breaking in with permission, so the weak spots get found by someone on your side.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:written permission
door:try the locks
list:report
:::

A penetration test is hiring someone to try your doors and windows, then tell you honestly which ones gave way.

> [!WARNING]
> The difference between a test and a crime is permission. Get it in writing, from someone who has the right to give it, before touching anything.

## The seven stages

These follow the Penetration Testing Execution Standard (PTES).

| Stage | In plain words |
| --- | --- |
| Pre-engagement | Agree what may be tested, when, and who to call if something breaks |
| Intelligence gathering | Learn about the target |
| Threat modeling | Work out what an attacker would want, and how they might get it |
| Vulnerability analysis | Look for weaknesses |
| Exploitation | Show that a weakness can really be used |
| Post-exploitation | Work out how far it could go, and what it would cost |
| Reporting | Explain what you found and how to fix it |

## The part people skip

The report is the product. "We got admin" impresses for a minute. "Here is how, here is why it matters to you, and here is what to change first" is what makes anyone safer.

## The flow

```mermaid
flowchart TD
    S0["Agree scope"] --> S1["Gather information"] --> S2["Model threats"] --> S3["Find weaknesses"] --> S4["Exploit"] --> S5["See how far it goes"] --> S6["Report"]
```

## Tools and how they are used

| Tool | Use it for |
| --- | --- |
| Nmap | Finding hosts and services |
| Burp Suite or OWASP ZAP | Testing web applications |
| Metasploit | Showing that a flaw can be used |
| Wireshark | Reading network traffic |

## Check yourself

::: details A tester finds a server that is not on the agreed list. What should they do?
Stop and ask. Being able to reach it does not mean being allowed to test it.
:::

## Where it fits

In NIST CSF 2.0 this is mainly **ID.RA Risk assessment and ID.IM Improvement**.
