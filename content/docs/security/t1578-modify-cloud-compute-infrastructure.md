---
title: Modify Cloud Compute Infrastructure
subtitle: They create, change or delete cloud machines to suit themselves.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:changes
cloud:your compute
server:their machine
:::

## How it works

An attacker may attempt to modify a cloud account's compute service infrastructure to evade defenses. A modification to the compute service infrastructure can include the creation, deletion, or modification of one or more components such as compute instances, virtual machines, and snapshots.

Permissions gained from the modification of infrastructure components may bypass restrictions that prevent access to existing infrastructure. Modifying infrastructure components may also allow an attacker to evade detection and remove evidence of their presence.

## The flow

```mermaid
flowchart TD
    A(["Attacker: changes"]) --> B["your compute"]
    B --> C["their machine"]
    B -. "you can notice it in" .-> D[/"Instance Start"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can create snapshots of EBS volumes and RDS instances. |

## What to collect so you can see it

- Instance Start
- Instance Stop
- Volume Modification
- Volume Deletion

## The different ways

- **Create Snapshot** (T1578.001): An attacker may create a snapshot or data backup within a cloud account to evade defenses.
- **Create Cloud Instance** (T1578.002): An attacker may create a new instance or virtual machine (VM) within the compute service of a cloud account to evade defenses.
- **Delete Cloud Instance** (T1578.003): An attacker may delete a cloud instance after they have performed malicious activities in an attempt to evade detection and remove evidence of their presence.
- **Revert Cloud Instance** (T1578.004): An attacker may revert changes made to a cloud instance after they have performed malicious activities in attempt to evade detection and remove evidence of their presence.
- **Modify Cloud Compute Configurations** (T1578.005): Attackers may modify settings that directly affect the size, locations, and resources available to cloud compute infrastructure to evade defenses.

## How you would notice

- **IaaS:** Detection focuses on identifying unauthorized or anomalous changes to compute infrastructure components. Defender perspective: monitor for creation, deletion, or modification of instances, volumes, and snapshots outside of approved change management windows; correlate abnormal activity such as rapid snapshot creation followed by new instance mounts, or repeated infrastructure changes by rarely used accounts. Flagging activity linked to unusual geolocation, API client, or automation script is suspicious.

## What helps

- **Audit:** Routinely monitor user permissions to ensure only the expected users have the capability to modify cloud compute infrastructure components.
- **User Account Management:** Limit permissions for creating, deleting, and otherwise altering compute components in accordance with least privilege. Organizations should limit the number of users within the organization with an IAM role that has administrative privileges, strive to reduce all permanent privileged role assignments, and conduct periodic entitlement reviews on IAM users, roles and policies.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1578](https://attack.mitre.org/techniques/T1578) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
