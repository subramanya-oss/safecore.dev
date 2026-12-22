---
title: Unused/Unsupported Cloud Regions
subtitle: They run things in cloud regions nobody is watching.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
gear:sets up
cloud:unused region
eye:nobody looks
:::

## How it works

Attackers may create cloud instances in unused geographic service regions to evade detection. Access is usually obtained through compromising accounts used to manage cloud infrastructure.

Cloud service providers often provide infrastructure throughout the world to improve performance, provide redundancy, and allow customers to meet compliance requirements. Oftentimes, a customer will only use a subset of the available regions and may not actively monitor other regions. If an attacker creates resources in an unused region, they may be able to operate undetected.

::: details The longer story
A variation on this behavior takes advantage of differences in functionality across cloud regions. An attacker could use regions which do not support advanced detection services to avoid detection of their activity.

An example of attacker use of unused AWS regions is to mine cryptocurrency through [Resource Hijacking](/docs/security/t1496-resource-hijacking), which can cost organizations substantial amounts of money over time depending on the processing power used.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: sets up"]) --> B["unused region"]
    B --> C["nobody looks"]
    B -. "you can notice it in" .-> D[/"Instance Start"/]
    A -. "you can limit it with" .-> E{{"Software Configuration"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Instance Start
- Cloud Storage Creation
- User Account Metadata
- Network Connection Creation

## How you would notice

- **IaaS:** Detects creation of cloud instances, services, or resources in normally unused or unsupported regions, especially following initial account access or credential use from known regions. Correlates resource provisioning across regions with absence of historical usage and alerting from standard logging services (e.g., GuardDuty not enabled in that region).

## What helps

- **Software Configuration:** Cloud service providers may allow customers to deactivate unused regions.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1535](https://attack.mitre.org/techniques/T1535) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
