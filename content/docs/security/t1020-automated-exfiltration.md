---
title: Automated Exfiltration
subtitle: They let a script ship the data out on its own.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
gear:script
file:collected data
cloud:sent out
:::

## How it works

Attackers may exfiltrate data, such as sensitive documents, through the use of automated processing after being gathered during Collection.

When automated exfiltration is used, other exfiltration techniques likely apply as well to transfer the information out of the network, such as [Exfiltration Over C2 Channel](/docs/security/t1041-exfiltration-over-c2-channel) and [Exfiltration Over Alternative Protocol](/docs/security/t1048-exfiltration-over-alternative-protocol).

## The flow

```mermaid
flowchart TD
    A(["Attacker: script"]) --> B["collected data"]
    B --> C["sent out"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) has the ability to automatically send collected data back to the threat actors' C2. |
| [ShimRatReporter](https://attack.mitre.org/software/S0445) | Tool | [ShimRatReporter](https://attack.mitre.org/software/S0445) sent collected system and network information compiled into a report to an attacker-controlled C2. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) can compress and encrypt data and exfiltrate it via POST to scan.aquasecurtiy[.]org. If that method fails it attempts to use a stolen GITHUB_TOKEN to create a repo and exfiltrate the data there. |
| [Machete](https://attack.mitre.org/software/S0409) | Malware | [Machete](https://attack.mitre.org/software/S0409)’s collected files are exfiltrated automatically to remote servers. |
| [Attor](https://attack.mitre.org/software/S0438) | Malware | [Attor](https://attack.mitre.org/software/S0438) has a file uploader plugin that automatically exfiltrates the collected data and log files to the C2 server. |

## What to collect so you can see it

- Process Creation
- Network Connection Creation
- Scheduled Job Creation

## The different ways

- **Traffic Duplication** (T1020.001): Attackers may use traffic mirroring to automate data exfiltration over compromised infrastructure.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code to automatically exfiltrate millions of rows of data, from multiple databases, as comma-separated values (CSV) files to an attacker-controlled virtual private server (VPS).
- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) included scripted exfiltration of collected data.
- During [Frankenstein](https://attack.mitre.org/campaigns/C0001), the threat actors collected information via [Empire](https://attack.mitre.org/software/S0363), which was automatically sent back to the attacker's C2.

## How you would notice

- **Windows:** Detection of automated tools or scripts periodically transmitting data to external destinations using scheduled tasks or background processes.
- **Linux:** Background scripts (e.g., via cron) or daemons transmitting data repeatedly to remote IPs or URLs.
- **macOS:** Observation of LaunchAgents or LaunchDaemons establishing periodic external connections indicative of automated data transfer.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1020](https://attack.mitre.org/techniques/T1020) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
