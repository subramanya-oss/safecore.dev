---
title: Process Discovery
subtitle: They list running programs, including your security tools.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
gear:processes
list:what runs
:::

## How it works

Attackers may attempt to get information about running processes on a system. Information obtained could be used to gain an understanding of common software/applications running on systems within the network. Administrator or otherwise elevated access may provide better process details. Attackers may use the information from [Process Discovery](/docs/security/t1057-process-discovery) during automated discovery to shape follow-on behaviors, including whether or not the attacker fully infects the target and/or attempts specific actions.

In Windows environments, attackers could obtain details on running processes using the [Tasklist](https://attack.mitre.org/software/S0057) utility via [cmd](https://attack.mitre.org/software/S0106) or `Get-Process` via [PowerShell](/docs/security/t1059-command-and-scripting-interpreter). Information about processes can also be extracted from the output of [Native API](/docs/security/t1106-native-api) calls such as `CreateToolhelp32Snapshot`. In Mac and Linux, this is accomplished with the `ps` command. Attackers may also opt to enumerate processes via `/proc`. ESXi also supports use of the `ps` command, as well as `esxcli system process list`.

::: details The longer story
On network devices, [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) commands such as `show processes` can be used to display current running processes.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["processes"]
    B --> C["what runs"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can find information about processes running on local and remote systems. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can enumerate processes, including properties to determine if they have the Common Language Runtime (CLR) loaded. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can list the running processes and get the process ID and parent process’s ID. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can discover running processes on compromised machines. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can enumerate all processes and locate specific process IDs (PIDs). |

## What to collect so you can see it

- Process Creation
- Process Metadata
- Process Access
- Command Execution

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers enumerated current running processes using `tasklist`.
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code to use [BACKUPOSINT v9.0 APEX PREDATOR](https://attack.mitre.org/software/S9045) to enumerate the processes running on victim systems and fed it into OpenAI’s GPT-4.1 API for analysis along with other system information.
- During [C0015](https://attack.mitre.org/campaigns/C0015), the threat actors used the `tasklist /s` command as well as `taskmanager` to obtain a list of running processes.

## How you would notice

- **Windows:** Identifies attacker behavior that launches commands or invokes APIs to enumerate active processes (e.g., tasklist.exe, Get-Process, or CreateToolhelp32Snapshot). Detects execution combined with parent process lineage, network session context, or remote origin.
- **Linux:** Detects execution of common process enumeration utilities (e.g., ps, top, htop) or access to /proc with suspicious ancestry. Correlates command usage with interactive shell context and user role.
- **macOS:** Monitors execution of ps, top, or launchctl with unusual parent processes or from terminal scripts. Also detects AppleScript-based process listing or `system_profiler SPApplicationsDataType` misuse.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1057](https://attack.mitre.org/techniques/T1057) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
