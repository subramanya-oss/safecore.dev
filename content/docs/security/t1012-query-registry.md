---
title: Query Registry
subtitle: They read the Windows Registry to learn how the machine is set up.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:queries
list:registry
search:settings
:::

## How it works

Attackers may interact with the Windows Registry to gather information about the system, configuration, and installed software.

The Registry contains a significant amount of information about the operating system, configuration, software, and security. Information can easily be queried using the [Reg](https://attack.mitre.org/software/S0075) utility, though other means to access the Registry exist. Some of the information may help attackers to further their operation within a network. Attackers may use the information from [Query Registry](/docs/security/t1012-query-registry) during automated discovery to shape follow-on behaviors, including whether or not the attacker fully infects the target and/or attempts specific actions.

## The flow

```mermaid
flowchart TD
    A(["Attacker: queries"]) --> B["registry"]
    B --> C["settings"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can use the `GetRegValue` function to check Registry keys within `HKCU\Software\Policies\Microsoft\Windows\Installer\AlwaysInstallElevated` and `HKLM\Software\Policies\Microsoft\Windows\Installer\AlwaysInstallElevated`. It also contains additional modules that can check software AutoRun values and use the Win32 namespace to get values from HKCU, HKLM, HKCR, and HKCC hives. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can obtain Registry data from targeted systems. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194) contains a collection of Privesc-PowerUp modules that can query Registry keys for potential opportunities. |
| [PcShare](https://attack.mitre.org/software/S1050) | Tool | [PcShare](https://attack.mitre.org/software/S1050) can search the registry files of a compromised host. |
| [Reg](https://attack.mitre.org/software/S0075) | Tool | [Reg](https://attack.mitre.org/software/S0075) may be used to gather details from the Windows Registry of a local or remote system at the command-line interface. |

## What to collect so you can see it

- Process Creation
- Windows Registry Key Modification
- Command Execution

## Where it has shown up

- During [Operation Wocao](https://attack.mitre.org/campaigns/C0014), the threat actors executed `/c cd /d c:\windows\temp\ & reg query HKEY_CURRENT_USER\Software\<username>\PuTTY\Sessions\` to detect recent PuTTY sessions, likely to further lateral movement.
- [APT32](https://attack.mitre.org/groups/G0050)'s backdoor can query the Windows Registry to gather system information.
- [APT38](https://attack.mitre.org/groups/G0082) has run node.js malware to query the Registry to discover installed software.

## How you would notice

- **Windows:** Registry read access associated with suspicious or non-interactive processes querying system config, installed software, or security settings.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1012](https://attack.mitre.org/techniques/T1012) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
