---
title: Account Access Removal
subtitle: They lock you out of your own accounts.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:changes
people:your accounts
lock:you are out
:::

## How it works

Attackers may interrupt availability of system and network resources by inhibiting access to accounts used by legitimate users. Accounts may be deleted, locked, or manipulated (ex: changed credentials, revoked permissions for SaaS platforms such as Sharepoint) to remove access to accounts. Attackers may also subsequently log off and/or perform a [System Shutdown/Reboot](/docs/security/t1529-system-shutdown-reboot) to set malicious changes into place.

In Windows, [Net](https://attack.mitre.org/software/S0039) utility, `Set-LocalUser` and `Set-ADAccountPassword` [PowerShell](/docs/security/t1059-command-and-scripting-interpreter) cmdlets may be used by attackers to modify user accounts. Accounts could also be disabled by Group Policy. In Linux, the `passwd` utility may be used to change passwords. On ESXi servers, accounts can be removed or modified via esxcli (`system account set`, `system account remove`).

::: details The longer story
Attackers who use ransomware or similar attacks may first perform this and other Impact behaviors, such as [Data Destruction](/docs/security/t1485-data-destruction) and [Defacement](/docs/security/t1491-defacement), to impede incident response/recovery before completing the [Data Encrypted for Impact](/docs/security/t1486-data-encrypted-for-impact) objective.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: changes"]) --> B["your accounts"]
    B --> C["you are out"]
    B -. "you can notice it in" .-> D[/"User Account Authentication"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Meteor](https://attack.mitre.org/software/S0688) | Malware | [Meteor](https://attack.mitre.org/software/S0688) has the ability to change the password of local users on compromised hosts and can log off users. |
| [MegaCortex](https://attack.mitre.org/software/S0576) | Malware | [MegaCortex](https://attack.mitre.org/software/S0576) has changed user account passwords and logged users off the system. |
| [DEADWOOD](https://attack.mitre.org/software/S1134) | Malware | [DEADWOOD](https://attack.mitre.org/software/S1134) changes the password for local and domain users via `net.exe` to a random 32 character string to prevent these accounts from logging on. Additionally, [DEADWOOD](https://attack.mitre.org/software/S1134) will terminate the `winlogon.exe` process to prevent attempts to log on to the infected system. |
| [LockerGoga](https://attack.mitre.org/software/S0372) | Malware | [LockerGoga](https://attack.mitre.org/software/S0372) has been observed changing account passwords and logging off current users. |

## What to collect so you can see it

- User Account Authentication
- User Account Modification
- Process Creation
- User Account Deletion

## Where it has shown up

- [Akira](https://attack.mitre.org/groups/G1024) deletes administrator accounts in victim networks prior to encryption.
- [LAPSUS$](https://attack.mitre.org/groups/G1004) has removed a targeted organization's global admin accounts to lock the organization out of all access.
- [DEADWOOD](https://attack.mitre.org/software/S1134) changes the password for local and domain users via `net.exe` to a random 32 character string to prevent these accounts from logging on. Additionally, [DEADWOOD](https://attack.mitre.org/software/S1134) will terminate the `winlogon.exe` process to prevent attempts to log on to the infected system.

## How you would notice

- **Windows:** Correlated user account modification (reset, disable, deletion) events with anomalous process lineage (e.g., PowerShell or net.exe from an interactive session), especially outside of IT admin change windows or by non-admin users.
- **Linux:** Password changes or account deletions via 'passwd', 'userdel', or 'chage' preceded by interactive shell or remote command execution from non-privileged accounts.
- **macOS:** Execution of dscl or sysadminctl commands to disable, delete, or modify users combined with anomalous process ancestry or terminal session launch.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1531](https://attack.mitre.org/techniques/T1531) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows, SaaS, IaaS, Office Suite, ESXi |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
