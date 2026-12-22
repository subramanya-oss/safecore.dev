---
title: Create Account
subtitle: They create a new account to get back in later.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
gear:creates
people:new account
door:spare entrance
:::

## How it works

Attackers may create an account to maintain access to victim systems. With a sufficient level of access, creating such accounts may be used to establish secondary credentialed access that does not require persistent remote access tools to be deployed on the system.

Accounts may be created on the local system or within a domain or cloud tenant. In cloud environments, attackers may create accounts that only have access to specific services, which can reduce the chance of detection.

## The flow

```mermaid
flowchart TD
    A(["Attacker: creates"]) --> B["new account"]
    B --> C["spare entrance"]
    B -. "you can notice it in" .-> D[/"User Account Creation"/]
    A -. "you can limit it with" .-> E{{"Multi-factor Authentication"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) has a module for creating a local user if permissions allow. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can user PowerView to execute “net user” commands and create local system accounts. |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can create new Azure AD users. |
| [Net](https://attack.mitre.org/software/S0039) | Tool | The `net user username \password` commands in [Net](https://attack.mitre.org/software/S0039) can be used to create a local account. |
| [PsExec](https://attack.mitre.org/software/S0029) | Tool | [PsExec](https://attack.mitre.org/software/S0029) has the ability to remotely create accounts on target systems. |

## What to collect so you can see it

- User Account Creation
- File Modification
- Process Creation
- Command Execution

## The different ways

- **Local Account** (T1136.001): Attackers may create a local account to maintain access to victim systems.
- **Domain Account** (T1136.002): Attackers may create a domain account to maintain access to victim systems.
- **Cloud Account** (T1136.003): Attackers may create a cloud account to maintain access to victim systems.

## Where it has shown up

- During the [2016 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0025), [Sandworm Team](https://attack.mitre.org/groups/G0034) added a login to a SQL Server with `sp_addlinkedsrvlogin`.
- [Indrik Spider](https://attack.mitre.org/groups/G0119) used `wmic.exe` to add a new user to the system.
- [Salt Typhoon](https://attack.mitre.org/groups/G1045) has created Linux-level users on compromised network devices through modification of `/etc/shadow` and `/etc/passwd`.

## How you would notice

- **Windows:** Attacker uses built-in OS tools or API calls to create local or domain accounts for persistence or lateral movement. Tools such as 'net user', PowerShell, or MMC snap-ins may be used. Detection focuses on Event ID 4720 paired with process lineage and user context.
- **Linux:** Attacker invokes 'useradd', 'adduser', or equivalent system commands or scripts to create local users. Detection focuses on command execution and audit trail of passwd/shadow file modifications.
- **macOS:** Attacker creates new users using 'dscl' commands, GUI tools, or by modifying user plist files. Detection includes monitoring dscl invocation and user-related plist changes.

## What helps

- **Multi-factor Authentication:** Use multi-factor authentication for user and privileged accounts.
- **Network Segmentation:** Configure access controls and firewalls to limit access to domain controllers and systems used to create and manage accounts.
- **Operating System Configuration:** Protect domain controllers by ensuring proper security configuration for critical servers.
- **Privileged Account Management:** Limit the number of accounts with permissions to create other accounts. Do not allow domain administrator accounts to be used for day-to-day operations that may expose them to potential attackers on unprivileged systems.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1136](https://attack.mitre.org/techniques/T1136) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.IR Infrastructure resilience, PR.PS Platform security |
| **D3FEND** | Multi-factor Authentication, Network Isolation, User Account Permissions |
| **ATLAS** | [Create Account](https://atlas.mitre.org/techniques/AML.T0125) |
| **Platforms** | Windows, IaaS, Linux, macOS, Network Devices, Containers, SaaS, Office Suite, Identity Provider, ESXi |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
