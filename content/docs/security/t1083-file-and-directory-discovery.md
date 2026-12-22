---
title: File and Directory Discovery
subtitle: They browse folders to learn where things are kept.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:browses
folder:directories
file:what matters
:::

## How it works

Attackers may enumerate files and directories or may search in specific locations of a host or network share for certain information within a file system. Attackers may use the information from [File and Directory Discovery](/docs/security/t1083-file-and-directory-discovery) during automated discovery to shape follow-on behaviors, including whether or not the attacker fully infects the target and/or attempts specific actions.

Many command shell utilities can be used to obtain this information. Examples include `dir`, `tree`, `ls`, `find`, and `locate`. Custom tools may also be used to gather file and directory information and interact with the [Native API](/docs/security/t1106-native-api). Attackers may also use a [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) on network devices to gather file and directory information (e.g. `dir`, `show flash`, and/or `nvram`).

::: details The longer story
Some files and directories may require elevated or specific user permissions to access.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: browses"]) --> B["directories"]
    B --> C["what matters"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) includes various modules for finding files of interest on hosts and network shares. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) has several modules, such as `ls.py`, `pwd.py`, and `recentFiles.py`, to enumerate directories and files. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can walk through directories and recursively search for strings in files. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can search for files on the infected machine. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can enumerate files on the local file system and includes a module for enumerating recently accessed files. |

## What to collect so you can see it

- Process Creation
- File Access
- Command Execution
- File Creation

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers obtained the contents of users’ directories using `dir /s /b C:\Users` command.
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code to use the `ls -la` command to list files and directories in the current working directory.
- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker leveraged Claude Code to identify sensitive data within the victim environment for extraction.

## How you would notice

- **Windows:** Execution of file enumeration commands (e.g., 'dir', 'tree') from non-standard processes or unusual user contexts, followed by recursive directory traversal or access to sensitive locations.
- **Linux:** Use of file enumeration commands (e.g., 'ls', 'find', 'locate') executed by suspicious users or scripts accessing broad file hierarchies or restricted directories.
- **macOS:** Execution of file or directory discovery commands (e.g., 'ls', 'find') from terminal or script-based tooling, especially outside normal user workflows.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1083](https://attack.mitre.org/techniques/T1083) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
