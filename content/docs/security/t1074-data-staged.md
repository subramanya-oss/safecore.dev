---
title: Data Staged
subtitle: They pile the data up in one place before taking it.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:many files
folder:one pile
box:ready to go
:::

## How it works

Attackers may stage collected data in a central location or directory prior to Exfiltration. Data may be kept in separate files or combined into one file through techniques such as [Archive Collected Data](/docs/security/t1560-archive-collected-data). Interactive command shells may be used, and common functionality within [cmd](https://attack.mitre.org/software/S0106) and bash may be used to copy data into a staging location.

In cloud environments, attackers may stage data within a particular instance or virtual machine before exfiltration. An attacker may [Create Cloud Instance](/docs/security/t1578-modify-cloud-compute-infrastructure) and stage data in that instance.

::: details The longer story
Attackers may choose to stage data from a victim network in a centralized location prior to Exfiltration to minimize the number of connections made to their C2 server and better evade detection.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: many files"]) --> B["one pile"]
    B --> C["ready to go"]
    B -. "you can notice it in" .-> D[/"File Access"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) determines a working directory where it stores all the gathered data about the compromised machine. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) has stored stolen emails and other data into new folders prior to exfiltration. |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | [Vidar](https://attack.mitre.org/software/S9050) has compiled collected data into a randomly generated directory in the ProgramData folder. |
| [PlugX](https://attack.mitre.org/software/S0013) | Malware | [PlugX](https://attack.mitre.org/software/S0013) has collected and staged the victim’s computer files for exfiltration. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) has created a staging file in `/tmp` for collected data. |

## What to collect so you can see it

- File Access
- Process Creation
- File Creation
- Cloud Storage Access

## The different ways

- **Local Data Staging** (T1074.001): Attackers may stage collected data in a central location or directory on the local system prior to Exfiltration.
- **Remote Data Staging** (T1074.002): Attackers may stage data collected from multiple systems in a central location or directory on one system prior to Exfiltration.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker had Claude Code document select findings in the skills Markdown (MD) file for future recollection.
- [INC Ransom](https://attack.mitre.org/groups/G1032) has staged data on compromised hosts prior to exfiltration.
- [Scattered Spider](https://attack.mitre.org/groups/G1015) stages data in a centralized database prior to exfiltration.

## How you would notice

- **Windows:** Detects staging of sensitive files into temporary or public directories, compression with 7zip/WinRAR, or batch copy prior to exfiltration.
- **Linux:** Detects script or user activity copying files to a central temp or /mnt directory followed by archive/compression utilities.
- **macOS:** Detects files collected into user temp or shared directories followed by compression with ditto, zip, or custom scripts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1074](https://attack.mitre.org/techniques/T1074) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Data Staged](https://atlas.mitre.org/techniques/AML.T0127) |
| **Platforms** | ESXi, IaaS, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
