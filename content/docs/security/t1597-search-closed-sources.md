---
title: Search Closed Sources
subtitle: They buy or dig up information from paid or closed sources.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
money:pays
db:private source
file:intel
:::

## How it works

Attackers may search and gather information about victims from closed (e.g., paid, private, or otherwise not freely available) sources that can be used during targeting. Information about victims may be available for purchase from reputable private sources and databases, such as paid subscriptions to feeds of technical/threat intelligence data. Attackers may also purchase information from less-reputable sources such as dark web or cybercrime blackmarkets.

Attackers may search in different closed databases depending on what information they seek to gather. Information from these sources may reveal opportunities for other forms of reconnaissance (ex: [Phishing for Information](/docs/security/t1598-phishing-for-information) or [Search Open Websites/Domains](/docs/security/t1593-search-open-websites-domains)), establishing operational resources (ex: [Develop Capabilities](/docs/security/t1587-develop-capabilities) or [Obtain Capabilities](/docs/security/t1588-obtain-capabilities)), and/or initial access (ex: [External Remote Services](/docs/security/t1133-external-remote-services) or [Valid Accounts](/docs/security/t1078-valid-accounts)).

## The flow

```mermaid
flowchart TD
    A(["Attacker: pays"]) --> B["private source"]
    B --> C["intel"]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## The different ways

- **Threat Intel Vendors** (T1597.001): Attackers may search private data from threat intelligence vendors for information that can be used during targeting.
- **Purchase Technical Data** (T1597.002): Attackers may purchase technical information about victims that can be used during targeting.

## Where it has shown up

- [EXOTIC LILY](https://attack.mitre.org/groups/G1011) has searched for information on targeted individuals on business databases including RocketReach and CrunchBase.

## How you would notice

- **PRE:** Much of this activity may have a very high occurrence and associated false positive rate, as well as potentially taking place outside the visibility of the target organization, making detection difficult for defenders. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on minimizing the amount and sensitivity of data available to external parties.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1597](https://attack.mitre.org/techniques/T1597) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
