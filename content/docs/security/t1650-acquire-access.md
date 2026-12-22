---
title: Acquire Access
subtitle: They buy access that someone else already broke open.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
money:pays
key:ready-made access
server:your network
:::

## How it works

Attackers may purchase or otherwise acquire an existing access to a target system or network. A variety of online services and initial access broker networks are available to sell access to previously compromised systems. In some cases, attacker groups may form partnerships to share compromised systems with each other.

Footholds to compromised systems may take a variety of forms, such as access to planted backdoors (e.g., [Web Shell](/docs/security/t1505-server-software-component)) or established access via [External Remote Services](/docs/security/t1133-external-remote-services). In some cases, access brokers will implant compromised systems with a “load” that can be used to install additional malware for paying customers.

::: details The longer story
By leveraging existing access broker networks rather than developing or obtaining their own initial access capabilities, an attacker can potentially reduce the resources required to gain a foothold on a target network and focus their efforts on later stages of compromise. Attackers may prioritize acquiring access to systems that have been determined to lack security monitoring or that have high privileges, or systems that belong to organizations in a particular sector.

In some cases, purchasing access to an organization in sectors such as IT contracting, software development, or telecommunications may allow an attacker to compromise additional victims via a [Trusted Relationship](/docs/security/t1199-trusted-relationship), [Multi-Factor Authentication Interception](/docs/security/t1111-multi-factor-authentication-interception), or even [Supply Chain Compromise](/docs/security/t1195-supply-chain-compromise).

**Note:** while this technique is distinct from other behaviors such as [Purchase Technical Data](/docs/security/t1597-search-closed-sources) and [Credentials](/docs/security/t1589-gather-victim-identity-information), they may often be used in conjunction (especially where the acquired foothold requires [Valid Accounts](/docs/security/t1078-valid-accounts)).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: pays"]) --> B["ready-made access"]
    B --> C["your network"]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## Where it has shown up

- [Medusa Group](https://attack.mitre.org/groups/G1051) has purchased user credentials and other sensitive data from Initial Access Brokers (IABs).

## How you would notice

- **PRE:** Much of this takes place outside the visibility of the target organization, making detection difficult for defenders. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1650](https://attack.mitre.org/techniques/T1650) |
| **Tactic** | [Resource Development](/docs/security/tactic-resource-development) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
