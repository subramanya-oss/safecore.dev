---
title: System Services
subtitle: They run code through the system's service manager.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
gear:service manager
bug:runs
:::

## How it works

Attackers may abuse system services or daemons to execute commands or programs. Attackers can execute malicious content by interacting with or creating services either locally or remotely. Many services are set to run at boot, which can aid in achieving persistence ([Create or Modify System Process](/docs/security/t1543-create-or-modify-system-process)), but attackers can also abuse services for one-time or temporary execution.

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["service manager"]
    B --> C["runs"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Behavior Prevention on Endpoint"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use [PsExec](https://attack.mitre.org/software/S0029) to execute a payload on a remote host. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) uses [PsExec](https://attack.mitre.org/software/S0029) to execute a payload or commands on a remote host. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can create Windows system services for execution. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains an implementation of [PsExec](https://attack.mitre.org/software/S0029) for remote execution. |
| [Koadic](https://attack.mitre.org/software/S0250) | Tool | [Koadic](https://attack.mitre.org/software/S0250) can run a command on another machine using [PsExec](https://attack.mitre.org/software/S0029). |

## What to collect so you can see it

- Process Creation
- Service Creation
- File Modification
- Windows Registry Key Modification

## The different ways

- **Launchctl** (T1569.001): Attackers may abuse launchctl to execute commands or programs.
- **Service Execution** (T1569.002): Attackers may abuse the Windows service control manager to execute malicious commands or payloads.
- **Systemctl** (T1569.003): Attackers may abuse systemctl to execute commands or programs.

## Where it has shown up

- [Salt Typhoon](https://attack.mitre.org/groups/G1045) has used SNMP daemon to execute commands to include SNMPwalk.

## How you would notice

- **Windows:** Monitor for abnormal creation or modification of Windows services (e.g., via sc.exe, PowerShell, or API calls) that load non-standard executables. Correlate registry changes in service keys with service creation events and process execution to detect service abuse for persistence or execution.
- **Linux:** Detect unusual invocations of systemctl, service, or init scripts creating or modifying daemons. Monitor audit logs for execution of binaries from unexpected paths linked to service start/stop activity.
- **macOS:** Monitor launchd service definitions and property list (.plist) modifications for non-standard executables. Detect unauthorized processes registered as launch daemons or agents.

## What helps

- **Behavior Prevention on Endpoint:** On Windows 10, enable Attack Surface Reduction (ASR) rules to block processes created by [PsExec](https://attack.mitre.org/software/S0029) from running.
- **Privileged Account Management:** Ensure that permissions disallow services that run at a higher permissions level from being created or interacted with by a user with a lower permission level.
- **Restrict File and Directory Permissions:** Ensure that high permission level service binaries cannot be replaced or modified by users with a lower permission level.
- **User Account Management:** Prevent users from installing their own launch agents or launch daemons.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1569](https://attack.mitre.org/techniques/T1569) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AA Identity and access control |
| **D3FEND** | Process Analysis, User Account Permissions, Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, macOS, Linux |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
