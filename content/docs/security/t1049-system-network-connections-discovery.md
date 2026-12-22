---
title: System Network Connections Discovery
subtitle: They list current network connections to see who talks to whom.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
link:connections
list:a map
:::

## How it works

Attackers may attempt to get a listing of network connections to or from the compromised system they are currently accessing or from remote systems by querying for information over the network.

An attacker who gains access to a system that is part of a cloud-based environment may map out Virtual Private Clouds or Virtual Networks to determine what systems and services are connected. The actions performed are likely the same types of discovery techniques depending on the operating system, but the resulting information may include details about the networked cloud environment relevant to the attacker's goals. Cloud providers may have different ways in which their virtual networks operate. Similarly, attackers who gain access to network devices may also perform similar discovery activities to gather information about connected systems and services.

::: details The longer story
Utilities and commands that acquire this information include [netstat](https://attack.mitre.org/software/S0104), "net use," and "net session" with [Net](https://attack.mitre.org/software/S0039). In Mac and Linux, [netstat](https://attack.mitre.org/software/S0104) and `lsof` can be used to list current connections. `who -a` and `w` can be used to show which users are currently logged in, similar to "net session". Additionally, built-in features native to network devices and [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) may be used (e.g. `show ip sockets`, `show tcp brief`). On ESXi servers, the command `esxi network ip connection list` can be used to list active network connections.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["connections"]
    B --> C["a map"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can enumerate the current network connections of a host. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) has a built-in utility command for `netstat`, can do net session through PowerView, and has an interactive shell which can be used to discover additional information. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains an implementation of [netstat](https://attack.mitre.org/software/S0104) to enumerate TCP and UDP connections. |
| [Sliver](https://attack.mitre.org/software/S0633) | Tool | [Sliver](https://attack.mitre.org/software/S0633) can collect network connection information. |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | Once inside a Virtual Private Cloud, [Pacu](https://attack.mitre.org/software/S1091) can attempt to identify DirectConnect, VPN, or VPC Peering. |

## What to collect so you can see it

- Command Execution
- Process Creation
- OS API Execution
- Network Traffic Content

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers identified network connections utilizing `netstat -nao` and `netstat -r`.
- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker used Claude Code to map internal network architecture and access relationships.
- During [FunnyDream](https://attack.mitre.org/campaigns/C0007), the threat actors used [netstat](https://attack.mitre.org/software/S0104) to discover network connections on remote systems.

## How you would notice

- **Windows:** Detects usage of commands or binaries (e.g., netstat, PowerShell Get-NetTCPConnection) and WMI or API calls to enumerate local or remote network connections.
- **Linux:** Detects use of netstat, ss, lsof, or custom shell scripts to list current network connections. Often paired with privilege escalation or staging.
- **macOS:** Detects shell-based enumeration of active connections using `netstat`, `lsof -i`, or AppleScript-based system discovery.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1049](https://attack.mitre.org/techniques/T1049) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, IaaS, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
