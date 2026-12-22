---
title: Anti-Automation Evasion
subtitle: They get around checks meant to keep bots out.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
robot:their bot
shield:bot check
door:passes
:::

## How it works

Attackers may employ various means to evade or complete automation checks. Automation checks distinguish human users from bot traffic and prevent bots from reaching the web pages protected by automation checks. For example, a user may be required to solve a CAPTCHA challenge before accessing a form or login page. Traditional CAPTCHAs ask the user to decipher a string of characters, type the characters into a box, and submit the form. reCAPTCHA asks the user to identify images, click a checkbox, or evaluate the user’s behavior from mouse movement and device cookies.

Attackers may pay for a service that forwards the CAPTCHA challenge to a remote human worker. The human service then solves the CAPTCHA on behalf of the bot. AI tools, such as CapSolver, can also be used to automatically solve CAPTCHA challenges.

## The flow

```mermaid
flowchart TD
    A(["Attacker: their bot"]) --> B["bot check"]
    B --> C["passes"]
    A -. "you can limit it with" .-> E{{"Filter Network Traffic"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## The different ways

- **Automate CAPTCHA Completion** (T1696.001): Attackers may attempt to use bots to successfully solve CAPTCHA challenges.
- **Avoid CAPTCHA** (T1696.002): Attackers may avoid CAPTCHA challenges by mimicking human behavior.

## How you would notice

- **SaaS:** No target-side behavioral Detection Strategy exists for CAPTCHA based solely on CAPTCHA telemetry.

## What helps

- **Filter Network Traffic:** Use web application firewalls, bot-management controls, and application-layer traffic filtering to restrict automated access to protected resources. Apply filtering using request characteristics, client/session reputation, behavioral signals, rate limits, and validated client or bot identity. Block, rate-limit, or challenge traffic that violates established access policies.
- **Network Intrusion Prevention:** Deploy inline application-layer protections capable of identifying and preventing automated activity before requests reach protected application functionality. Use multiple automation signals rather than relying exclusively on successful CAPTCHA completion.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1696](https://attack.mitre.org/techniques/T1696) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Filtering, Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
