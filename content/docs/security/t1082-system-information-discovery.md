---
title: System Information Discovery
subtitle: They check the operating system, version and hardware.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
chip:the machine
list:its details
:::

## How it works

An attacker may attempt to get detailed information about the operating system and hardware, including version, patches, hotfixes, service packs, and architecture. Attackers may use this information to shape follow-on behaviors, including whether or not the attacker fully infects the target and/or attempts specific actions. This behavior is distinct from [Local Storage Discovery](/docs/security/t1680-local-storage-discovery) which is an attacker's discovery of local drive, disks and/or volumes.

Tools such as [Systeminfo](https://attack.mitre.org/software/S0096) can be used to gather detailed system information. If running with privileged access, a breakdown of system data can be gathered through the `systemsetup` configuration tool on macOS. Attackers may use a [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) on network devices to gather detailed system information (e.g. `show version`). On ESXi servers, threat actors may gather system information from various esxcli utilities, such as `system hostname get` and `system version get`.

::: details The longer story
Infrastructure as a Service (IaaS) cloud providers such as AWS, GCP, and Azure allow access to instance and virtual machine information via APIs. Successful authenticated API calls can return data such as the operating system platform and status of a particular instance or the model view of a virtual machine.

[System Information Discovery](/docs/security/t1082-system-information-discovery) combined with information gathered from other forms of discovery and reconnaissance can drive payload development and concealment.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["the machine"]
    B --> C["its details"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can enumerate host system information like OS, architecture, domain name, applied patches, and more. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can collect information related to a compromised host, including OS version. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can grab a system’s information including the OS version, architecture, etc. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can collect the OS version and process architecture of compromised hosts. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains modules, such as `Get-ComputerInfo`, for enumerating common system information. |

## What to collect so you can see it

- Command Execution
- Process Creation
- Windows Registry Key Modification
- Instance Enumeration

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code to identify system information using `hostname`. During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code with using [CrackMapExec](https://attack.mitre.org/software/S0488) to discover configuration information about the domain controllers.
- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker tasked Claude Code to query databases and systems to identify proprietary information, including system configurations and database types.
- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) included collection of victim device configuration information.

## How you would notice

- **Windows:** Detection of processes executing system environment inspection operations followed by access to OS configuration APIs or registry locations that expose OS version, architecture, patch level, or hardware characteristics. Defenders observe process execution retrieving system configuration metadata immediately after process startup.
- **Linux:** Execution of system enumeration commands such as `uname`, `df`, `uptime`, `hostname`, `lscpu`, and `cat /etc/os-release` through local terminal or scripts.
- **macOS:** Execution of system info utilities like `systemsetup`, `sw_vers`, `uname`, or `sysctl` by terminal or scripted processes.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1082](https://attack.mitre.org/techniques/T1082) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, IaaS, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
