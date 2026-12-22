---
title: Data from Local System
subtitle: They search the computer itself for files worth stealing.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:searches
laptop:local disk
file:useful files
:::

## How it works

Attackers may search local system sources, such as file systems, configuration files, local databases, virtual machine files, or process memory, to find files of interest and sensitive data prior to Exfiltration.

Attackers may do this using a [Command and Scripting Interpreter](/docs/security/t1059-command-and-scripting-interpreter), such as [cmd](https://attack.mitre.org/software/S0106) as well as a [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter), which have functionality to interact with the file system to gather information. Attackers may also use [Automated Collection](/docs/security/t1119-automated-collection) on the local system.

## The flow

```mermaid
flowchart TD
    A(["Attacker: searches"]) --> B["local disk"]
    B --> C["useful files"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Data Loss Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has the ability to upload files from a compromised system. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194) contains a collection of Exfiltration modules that can access data from local files, volumes, and processes. |
| [Koadic](https://attack.mitre.org/software/S0250) | Tool | [Koadic](https://attack.mitre.org/software/S0250) can download files off the target system to send back to the server. |
| [QuasarRAT](https://attack.mitre.org/software/S0262) | Tool | [QuasarRAT](https://attack.mitre.org/software/S0262) can retrieve files from compromised client machines. |
| [PcShare](https://attack.mitre.org/software/S1050) | Tool | [PcShare](https://attack.mitre.org/software/S1050) can collect files and information from a compromised host. |

## What to collect so you can see it

- Process Creation
- File Access
- Command Execution
- File Creation

## Where it has shown up

- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker tasked Claude Code to automatically gather sensitive data stored within the local system to include credentials, system configurations and sensitive operational data.
- During [C0015](https://attack.mitre.org/campaigns/C0015), the threat actors obtained files and data from the compromised network.
- During [C0017](https://attack.mitre.org/campaigns/C0017), [APT41](https://attack.mitre.org/groups/G0096) collected information related to compromised machines as well as Personal Identifiable Information (PII) from victim networks.

## How you would notice

- **Windows:** Attackers collecting local files via PowerShell, WMI, or direct file API calls often include recursive file listings, targeted file reads, and temporary file staging.
- **Linux:** Attackers using bash scripts or tools to recursively enumerate user home directories, config files, or SSH keys.
- **macOS:** Attacker use of bash/zsh or AppleScript to locate files and exfil targets like user keychains or documents.

## What helps

- **Data Loss Prevention:** Data loss prevention can restrict access to sensitive data and detect sensitive data that is unencrypted.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1005](https://attack.mitre.org/techniques/T1005) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | PR.DS Data security |
| **D3FEND** | Network Traffic Analysis |
| **ATLAS** | [Data from Local System](https://atlas.mitre.org/techniques/AML.T0037) |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
