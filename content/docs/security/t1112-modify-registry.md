---
title: Modify Registry
subtitle: They edit the Windows Registry to hide, persist or change behaviour.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:edits
list:registry
gear:new behaviour
:::

## How it works

Attackers may interact with the Windows Registry as part of a variety of other techniques to aid in defense evasion, persistence, and execution.

Access to specific areas of the Registry depends on account permissions, with some keys requiring administrator-level access. The built-in Windows command-line utility [Reg](https://attack.mitre.org/software/S0075) may be used for local or remote Registry modification. Other tools, such as remote access tools, may also contain functionality to interact with the Registry through the Windows API.

::: details The longer story
The Registry may be modified to hide configuration information or malicious payloads via [Obfuscated Files or Information](/docs/security/t1027-obfuscated-files-or-information). The Registry may also be modified to impair defenses, such as by enabling macros for all Microsoft Office products, allowing privilege escalation without alerting the user, increasing the maximum number of allowed outbound requests, and/or modifying systems to store plaintext credentials in memory.

The Registry of a remote system may be modified to aid in execution of files as part of lateral movement. It requires the remote Registry service to be running on the target system. Often [Valid Accounts](/docs/security/t1078-valid-accounts) are required, along with access to the remote system's [SMB/Windows Admin Shares](/docs/security/t1021-remote-services) for RPC communication.

Finally, Registry modifications may also include actions to hide keys, such as prepending key names with a null character, which will cause an error and/or be ignored when read via [Reg](https://attack.mitre.org/software/S0075) or other utilities using the Win32 API. Attackers may abuse these pseudo-hidden keys to conceal payloads/commands used to maintain persistence.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: edits"]) --> B["registry"]
    B --> C["new behaviour"]
    B -. "you can notice it in" .-> D[/"Windows Registry Key Modification"/]
    A -. "you can limit it with" .-> E{{"Restrict Registry Permissions"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can modify registry keys, including to enable or disable Remote Desktop Protocol (RDP). |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) has full control of the Registry, including the ability to modify it. |
| [QuasarRAT](https://attack.mitre.org/software/S0262) | Tool | [QuasarRAT](https://attack.mitre.org/software/S0262) has a command to edit the Registry on the victim’s machine. |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can modify registry keys as part of setting a new pass-through authentication agent. |
| [PcShare](https://attack.mitre.org/software/S1050) | Tool | [PcShare](https://attack.mitre.org/software/S1050) can delete its persistence mechanisms from the registry. |

## What to collect so you can see it

- Windows Registry Key Modification
- Process Creation

## Where it has shown up

- During the [2015 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0028), [Sandworm Team](https://attack.mitre.org/groups/G0034) modified in-registry Internet settings to lower internet security before launching `rundll32.exe`, which in-turn launches the malware and communicates with C2 servers over the Internet..
- During [Night Dragon](https://attack.mitre.org/campaigns/C0002), threat actors used [zwShell](https://attack.mitre.org/software/S0350) to establish full remote control of the connected machine and manipulate the Registry.
- During [Operation Honeybee](https://attack.mitre.org/campaigns/C0006), the threat actors used batch files that modified registry keys.

## How you would notice

- **Windows:** Behavior chain involving abnormal registry modifications via CLI, PowerShell, WMI, or direct API calls, especially targeting persistence, privilege escalation, or defense evasion keys, potentially followed by service restart or process execution. Such as editing Notify/Userinit/Startup keys, or disabling SafeDllSearchMode.

## What helps

- **Restrict Registry Permissions:** Ensure proper permissions are set for Registry hives to prevent users from modifying keys for system components that may lead to privilege escalation.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1112](https://attack.mitre.org/techniques/T1112) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence), [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
