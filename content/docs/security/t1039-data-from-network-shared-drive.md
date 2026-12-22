---
title: Data from Network Shared Drive
subtitle: They collect files from shared network drives.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:browses
folder:shared drive
file:copied
:::

## How it works

Attackers may search network shares on computers they have compromised to find files of interest. Sensitive data can be collected from remote systems via shared network drives (host shared directory, network file server, etc.) that are accessible from the current system prior to Exfiltration. Interactive command shells may be in use, and common functionality within [cmd](https://attack.mitre.org/software/S0106) may be used to gather information.

## The flow

```mermaid
flowchart TD
    A(["Attacker: browses"]) --> B["shared drive"]
    B --> C["copied"]
    B -. "you can notice it in" .-> D[/"File Access"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Ramsay](https://attack.mitre.org/software/S0458) | Malware | [Ramsay](https://attack.mitre.org/software/S0458) can collect data from network drives and stage it for exfiltration. |
| [Egregor](https://attack.mitre.org/software/S0554) | Malware | [Egregor](https://attack.mitre.org/software/S0554) can collect any files found in the enumerated drivers before sending it to its C2 channel. |
| [BADNEWS](https://attack.mitre.org/software/S0128) | Malware | When it first starts, [BADNEWS](https://attack.mitre.org/software/S0128) crawls the victim's mapped drives and collects documents with the following extensions: .doc, .docx, .pdf, .ppt, .pptx, and .txt. |
| [CosmicDuke](https://attack.mitre.org/software/S0050) | Malware | [CosmicDuke](https://attack.mitre.org/software/S0050) steals user files from network shared drives with file extensions and keywords that match a predefined list. |

## What to collect so you can see it

- File Access
- Drive Access
- Network Share Access
- File Creation

## Where it has shown up

- During [C0015](https://attack.mitre.org/campaigns/C0015), the threat actors collected files from network shared drives prior to network encryption.
- [APT28](https://attack.mitre.org/groups/G0007) has collected files from network shared drives.
- [BRONZE BUTLER](https://attack.mitre.org/groups/G0060) has exfiltrated files stolen from file shares.

## How you would notice

- **Windows:** Monitoring of file access to network shares (e.g., C$, Admin$) followed by unusual read or copy operations by processes not typically associated with such activity (e.g., PowerShell, certutil).
- **Linux:** Unusual access or copying of files from mounted network drives (e.g., NFS, CIFS/SMB) by user shells or scripts followed by large data transfer.
- **macOS:** Detection of file access from mounted SMB shares followed by copy or exfil commands from Terminal or script interpreter processes.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1039](https://attack.mitre.org/techniques/T1039) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
