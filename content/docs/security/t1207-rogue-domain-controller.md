---
title: Rogue Domain Controller
subtitle: They register a fake domain controller to push changes.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
server:fake controller
people:the directory
gear:changes accepted
:::

## How it works

Attackers may register a rogue Domain Controller to enable manipulation of Active Directory data. DCShadow may be used to create a rogue Domain Controller (DC). DCShadow is a method of manipulating Active Directory (AD) data, including objects and schemas, by registering (or reusing an inactive registration) and simulating the behavior of a DC. Once registered, a rogue DC may be able to inject and replicate changes into AD infrastructure for any domain object, including credentials and keys.

Registering a rogue DC involves creating a new server and nTDSDSA objects in the Configuration partition of the AD schema, which requires Administrator privileges (either Domain or local to the DC) or the KRBTGT hash.

::: details The longer story
This technique may bypass system logging and security monitors such as security information and event management (SIEM) products (since actions taken on a rogue DC may not be reported to these sensors). The technique may also be used to alter and delete replication and other associated metadata to obstruct forensic analysis. Attackers may also use this technique to perform [SID-History Injection](/docs/security/t1134-access-token-manipulation) and/or manipulate AD objects (such as accounts, access control lists, schemas) to establish backdoors for Persistence.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: fake controller"]) --> B["the directory"]
    B --> C["changes accepted"]
    B -. "you can notice it in" .-> D[/"Active Directory Object Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Mimikatz](https://attack.mitre.org/software/S0002) | Tool | [Mimikatz](https://attack.mitre.org/software/S0002)’s `LSADUMP::DCShadow` module can be used to make AD updates by temporarily setting a computer to be a DC. |

## What to collect so you can see it

- Active Directory Object Creation
- Active Directory Credential Request
- Active Directory Object Access
- Active Directory Object Modification

## Where it has shown up

- [Mimikatz](https://attack.mitre.org/software/S0002)’s `LSADUMP::DCShadow` module can be used to make AD updates by temporarily setting a computer to be a DC.

## How you would notice

- **Windows:** Detection of rogue Domain Controller registration and Active Directory replication abuse by correlating: (1) creation/modification of nTDSDSA and server objects in the Configuration partition, (2) unexpected usage of Directory Replication Service SPNs (GC/ or E3514235-4B06-11D1-AB04-00C04FC2DCD2), (3) replication RPC calls (DrsAddEntry, DrsReplicaAdd, GetNCChanges) originating from non-DC hosts, and (4) Kerberos authentication by non-DC machines using DRS-related SPNs. These events in combination, especially from hosts outside the Domain Controllers OU, may indicate DCShadow or rogue DC activity.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1207](https://attack.mitre.org/techniques/T1207) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
