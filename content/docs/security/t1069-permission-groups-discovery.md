---
title: Permission Groups Discovery
subtitle: They find out which groups exist and who is in them.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:asks
people:groups
list:who has power
:::

## How it works

Attackers may attempt to discover group and permission settings. This information can help attackers determine which user accounts and groups are available, the membership of users in particular groups, and which users and groups have elevated permissions.

Attackers may attempt to discover group permission settings in many different ways. This data may provide the attacker with information about the compromised environment that can be used in follow-on activity and targeting.

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["groups"]
    B --> C["who has power"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can use `System.DirectoryServices` namespace to retrieve domain group information. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can use `net group` for discovery on targeted domains. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains modules, such as `Get-LocAdm` for enumerating permission groups. |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can enumerate Azure AD groups. |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can enumerate IAM permissions. |

## What to collect so you can see it

- Process Creation
- Command Execution

## The different ways

- **Local Groups** (T1069.001): Attackers may attempt to find local system groups and permission settings.
- **Domain Groups** (T1069.002): Attackers may attempt to find domain-level groups and permission settings.
- **Cloud Groups** (T1069.003): Attackers may attempt to find cloud groups and permission settings.

## Where it has shown up

- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) used the `Get-ManagementRoleAssignment` PowerShell cmdlet to enumerate Exchange management role assignments through an Exchange Management Shell.
- [APT3](https://attack.mitre.org/groups/G0022) has a tool that can enumerate the permissions associated with Windows groups.
- [APT41](https://attack.mitre.org/groups/G0096) used `net group` commands to enumerate various Windows user groups and permissions.

## How you would notice

- **Windows:** Detection of attacker enumeration of domain or local group memberships via native tools such as net.exe, PowerShell, or WMI. This activity may precede lateral movement or privilege escalation.
- **Linux:** Detection of group enumeration using commands like 'id', 'groups', or 'getent group', often followed by privilege escalation or SSH lateral movement.
- **macOS:** Group membership checks via 'dscl', 'dscacheutil', or 'id', typically executed via terminal or automation scripts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1069](https://attack.mitre.org/techniques/T1069) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, IaaS, Identity Provider, Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
