---
title: Direct Volume Access
subtitle: They read the disk directly, going around the usual file protections.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:raw access
chip:the disk
file:locked files
:::

## How it works

Attackers may directly access a volume to bypass file access controls and file system monitoring. Windows allows programs to have direct access to logical volumes. Programs with direct access may read and write files directly from the drive by analyzing file system data structures. This technique may bypass Windows file access controls as well as file system monitoring tools.

Utilities, such as `NinjaCopy`, exist to perform these actions in PowerShell. Attackers may also use built-in or third-party utilities (such as `vssadmin`, `wbadmin`, and [esentutl](https://attack.mitre.org/software/S0404)) to create shadow copies or backups of data from system volumes.

## The flow

```mermaid
flowchart TD
    A(["Attacker: raw access"]) --> B["the disk"]
    B --> C["locked files"]
    B -. "you can notice it in" .-> D[/"Process Access"/]
    A -. "you can limit it with" .-> E{{"Behavior Prevention on Endpoint"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [esentutl](https://attack.mitre.org/software/S0404) | Tool | [esentutl](https://attack.mitre.org/software/S0404) can use the Volume Shadow Copy service to copy locked files such as `ntds.dit`. |

## What to collect so you can see it

- Process Access
- Process Creation
- Command Execution

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers copied volume shadow copies through executing `vssadmin` to dump the `NTDS.dit` file.
- During [APT28 Nearest Neighbor Campaign](https://attack.mitre.org/campaigns/C0051), [APT28](https://attack.mitre.org/groups/G0007) accessed volume shadow copies through executing `vssadmin` to dump the NTDS.dit file.
- [Scattered Spider](https://attack.mitre.org/groups/G1015) has created volume shadow copies of virtual domain controller disks to extract the `NTDS.dit` file.

## How you would notice

- **Windows:** Processes accessing raw logical drives (e.g., \.\C:) to bypass file system protections or directly manipulate data structures.
- **Network Devices:** CLI or automated utilities accessing raw device volumes or flash storage directly (e.g., via `copy flash:`, `format`, or `partition` commands).

## What helps

- **Behavior Prevention on Endpoint:** Some endpoint security solutions can be configured to block some types of behaviors related to efforts by an attacker to create backups, such as command execution or preventing API calls to backup related services.
- **User Account Management:** Ensure only accounts required to configure and manage backups have the privileges to do so. Monitor these accounts for unauthorized backup activity.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1006](https://attack.mitre.org/techniques/T1006) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AA Identity and access control |
| **D3FEND** | Process Analysis, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
