---
title: Compromise Accounts
subtitle: They take over existing accounts to borrow their trust.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:breaks in
people:a real account
chat:speaks as them
:::

## How it works

Attackers may compromise accounts with services that can be used during targeting. For operations incorporating social engineering, the utilization of an online persona may be important. Rather than creating and cultivating accounts (i.e. [Establish Accounts](/docs/security/t1585-establish-accounts)), attackers may compromise existing accounts. Utilizing an existing persona may engender a level of trust in a potential victim if they have a relationship, or knowledge of, the compromised persona.

A variety of methods exist for compromising accounts, such as gathering credentials via [Phishing for Information](/docs/security/t1598-phishing-for-information), purchasing credentials from third-party sites, brute forcing credentials (ex: password reuse from breach credential dumps), or paying employees, suppliers or business partners for access to credentials. Prior to compromising accounts, attackers may conduct Reconnaissance to inform decisions about which accounts to compromise to further their operation.

::: details The longer story
Personas may exist on a single site or across multiple sites (ex: Facebook, LinkedIn, Twitter, Google, etc.). Compromised accounts may require additional development, this could include filling out or modifying profile information, further developing social networks, or incorporating photos.

Attackers may directly use compromised email accounts for [Phishing for Information](/docs/security/t1598-phishing-for-information) or [Phishing](/docs/security/t1566-phishing).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: breaks in"]) --> B["a real account"]
    B --> C["speaks as them"]
    B -. "you can notice it in" .-> D[/"Social Media"/]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Social Media
- Network Traffic Content

## The different ways

- **Social Media Accounts** (T1586.001): Attackers may compromise social media accounts that can be used during targeting.
- **Email Accounts** (T1586.002): Attackers may compromise email accounts that can be used during targeting.
- **Cloud Accounts** (T1586.003): Attackers may compromise cloud accounts that can be used during targeting.

## How you would notice

- **PRE:** Consider monitoring social media activity related to your organization. Suspicious activity may include personas claiming to work for your organization or recently modified accounts making numerous connection requests to accounts affiliated with your organization. Much of this activity will take place outside the visibility of the target organization, making detection of this behavior difficult. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access (ex: [Phishing](/docs/security/t1566-phishing)). Monitor and analyze traffic patterns and packet inspection associated to protocol(s) that do not follow the expected protocol standards and traffic flows (e.g extraneous packets that do not belong to established flows, gratuitous or anomalous traffic patterns, anomalous syntax, or structure). Consider correlation with process monitoring and command line to detect anomalous processes execution and command line arguments associated to traffic patterns (e.g. monitor anomalies in use of files that do not normally initiate connections for respective protocol(s)).

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1586](https://attack.mitre.org/techniques/T1586) |
| **Tactic** | [Resource Development](/docs/security/tactic-resource-development) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Compromise Accounts](https://atlas.mitre.org/techniques/AML.T0139) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
