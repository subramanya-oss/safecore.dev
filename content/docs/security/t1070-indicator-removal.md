---
title: Indicator Removal
subtitle: They delete the traces that would give them away.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
trash:wipes
list:logs
eye:nothing to see
:::

## How it works

Attackers may selectively delete or modify artifacts generated to reduce indications of their presence and blend in with legitimate activity. Rather than broadly removing evidence, attackers may target specific artifacts that appear anomalous or are likely to draw scrutiny, while leaving sufficient data intact to maintain the appearance of normal system behavior.

Artifacts such as command histories, log entries, or file metadata may be altered in ways that align with expected user or system activity. Location, format, and type of artifact (such as command or login history) are often platform-specific, allowing attackers to tailor modifications that minimize suspicion.

::: details The longer story
These actions may not prevent detection entirely but can delay recognition of malicious activity or reduce the fidelity of alerts by making events appear benign or consistent with routine operations. Additionally, selectively removed or modified artifacts may still be recoverable through deeper forensic analysis, though their absence or alteration can complicate timeline reconstruction and attribution.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: wipes"]) --> B["logs"]
    B --> C["nothing to see"]
    B -. "you can notice it in" .-> D[/"File Deletion"/]
    A -. "you can limit it with" .-> E{{"Encrypt Sensitive Information"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can timestomp any files or payloads placed on a target machine to help them blend in. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can remove artifacts from the compromised host, including created Registry keys. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can clean saved cookies and logins from the web browser. |
| [PcShare](https://attack.mitre.org/software/S1050) | Tool | [PcShare](https://attack.mitre.org/software/S1050) has deleted its files and components from a compromised host. |
| [Donut](https://attack.mitre.org/software/S0695) | Tool | [Donut](https://attack.mitre.org/software/S0695) can erase file references to payloads in-memory after being reflectively loaded and executed. |

## What to collect so you can see it

- File Deletion
- Application Log Content
- Windows Registry Key Modification
- File Modification

## The different ways

- **Clear Command History** (T1070.003): In addition to clearing system logs, an attacker may clear the command history of a compromised account to conceal the actions undertaken during an intrusion.
- **File Deletion** (T1070.004): Attackers may delete files left behind by the actions of their intrusion activity.
- **Network Share Connection Removal** (T1070.005): Attackers may remove share connections that are no longer useful to clean up traces of their operation.
- **Timestomp** (T1070.006): Attackers may modify file time attributes to hide new files or changes to existing files.
- **Clear Network Connection History and Configurations** (T1070.007): Attackers may clear or remove evidence of malicious network connections to clean up traces of their operations.
- **Clear Mailbox Data** (T1070.008): Attackers may modify mail and mail application data to remove evidence of their activity.
- **Clear Persistence** (T1070.009): Attackers may clear artifacts associated with previously established persistence on a host system to remove evidence of their activity.
- **Relocate Malware** (T1070.010): Once a payload is delivered, attackers may reproduce copies of the same malware on the victim system to remove evidence of their presence and/or avoid defenses.

## Where it has shown up

- During [Cutting Edge](https://attack.mitre.org/campaigns/C0029), threat actors cleared logs to remove traces of their activity and restored compromised systems to a clean state to bypass manufacturer mitigations for CVE-2023-46805 and CVE-2024-21887.
- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) temporarily replaced legitimate utilities with their own, executed their payload, and then restored the original file.
- [APT42](https://attack.mitre.org/groups/G1044) has cleared Chrome browser history.

## How you would notice

- **Windows:** Monitors sequences involving deletion/modification of logs, registry keys, scheduled tasks, or prefetch files following suspicious process activity or elevated access escalation.
- **Linux:** Detects deletion or overwriting of bash history, syslog, audit logs, and .ssh metadata following privilege elevation or suspicious process spawning.
- **macOS:** Detects clearing of unified logs, deletion of plist files tied to persistence, and manipulation of Terminal history after initial execution.

## What helps

- **Encrypt Sensitive Information:** Obfuscate/encrypt event files locally and in transit to avoid giving feedback to an attacker.
- **Remote Data Storage:** Automatically forward events to a log server or data repository to prevent conditions in which the attacker can locate and manipulate data on the local system. When possible, minimize time delay on event reporting to avoid prolonged storage on the local system.
- **Restrict File and Directory Permissions:** Protect generated event files that are stored locally with proper permissions and authentication and limit opportunities for attackers to increase privileges by preventing Privilege Escalation opportunities.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1070](https://attack.mitre.org/techniques/T1070) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.DS Data security, PR.AA Identity and access control |
| **D3FEND** | File Encryption, Disk Encryption, Message Encryption, Local File Permissions |
| **ATLAS** | [Indicator Removal](https://atlas.mitre.org/techniques/AML.T0138) |
| **Platforms** | Containers, ESXi, Linux, macOS, Network Devices, Office Suite, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
