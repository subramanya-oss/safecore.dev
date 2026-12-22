---
title: Domain or Tenant Policy Modification
subtitle: They change central policy so every machine obeys them.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:edits policy
server:directory
people:everyone affected
:::

## How it works

Attackers may modify the configuration settings of a domain or identity tenant to evade defenses and/or escalate privileges in centrally managed environments. Such services provide a centralized means of managing identity resources such as devices and accounts, and often include configuration settings that may apply between domains or tenants such as trust relationships, identity syncing, or identity federation.

Modifications to domain or tenant settings may include altering domain Group Policy Objects (GPOs) in Microsoft Active Directory (AD) or changing trust settings for domains, including federation trust relationships between domains or tenants.

::: details The longer story
With sufficient permissions, attackers can modify domain or tenant policy settings. Since configuration settings for these services apply to a large number of identity resources, there are a great number of potential malicious outcomes that can stem from this abuse. Examples of such abuse include:

* modifying GPOs to push a malicious [Scheduled Task](/docs/security/t1053-scheduled-task-job) to computers throughout the domain environment

* modifying domain trusts to include an attacker-controlled domain, allowing attackers to  forge access tokens that will subsequently be accepted by victim domain resources

* changing configuration settings within the AD environment to implement a [Rogue Domain Controller](/docs/security/t1207-rogue-domain-controller).

* adding new, attacker-controlled federated identity providers to identity tenants, allowing attackers to authenticate as any user managed by the victim tenant

Attackers may temporarily modify domain or tenant policy, carry out a malicious action(s), and then revert the change to remove suspicious indicators.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: edits policy"]) --> B["directory"]
    B --> C["everyone affected"]
    B -. "you can notice it in" .-> D[/"Active Directory Object Modification"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use `New-GPOImmediateTask` to modify a GPO that will install and execute a malicious [Scheduled Task/Job](/docs/security/t1053-scheduled-task-job). |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can create a backdoor by converting a domain to a federated domain which will be able to authenticate any user across the tenant. [AADInternals](https://attack.mitre.org/software/S0677) can also modify DesktopSSO information. |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) has pushed a scheduled task via a Group Policy Object for payload execution. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has the ability to modify Group Policy on victim Domain Controllers through a PowerShell script that enables simultaneous ransomware detonation on every computer in domain. |
| [LockBit 3.0](https://attack.mitre.org/software/S1202) | Malware | [LockBit 3.0](https://attack.mitre.org/software/S1202) can enable options for propogation through Group Policy Objects. |

## What to collect so you can see it

- Active Directory Object Modification
- File Modification
- Process Creation
- Application Log Content

## The different ways

- **Group Policy Modification** (T1484.001): Attackers may modify Group Policy Objects (GPOs) to subvert the intended discretionary access controls for a domain, usually with the intention of escalating privileges on the domain.
- **Trust Modification** (T1484.002): Attackers may add new domain trusts, modify the properties of existing domain trusts, or otherwise change the configuration of trust relationships between domains and tenants to evade defenses and/or elevate privileges.Trust details, such as whether or not user identities are federated, allow authentication and authorization properties to apply between domains or tenants for the purpose of accessing shared resources.

## How you would notice

- **Windows:** Attacker modifies Group Policy Objects (GPOs), domain trust, or directory service objects via GUI, CLI, or programmatic APIs. Behavior includes creation/modification of GPOs, delegation permissions, trust objects, or rogue domain controller registration.
- **Identity Provider:** Attacker modifies tenant policy through changes to federation configuration, trust settings, or identity provider additions in Microsoft 365/AzureAD via Portal, PowerShell, or Graph API. Includes setting authentication to federated or updating federated domains.

## What helps

- **Audit:** Identify and correct GPO permissions abuse opportunities (ex: GPO modification privileges) using auditing tools such as [BloodHound](https://attack.mitre.org/software/S0521) (version 1.5.1 and later).
- **Privileged Account Management:** Use least privilege and protect administrative access to the Domain Controller and Active Directory Federation Services (AD FS) server. Do not create service accounts with administrative privileges.
- **User Account Management:** Consider implementing WMI and security filtering to further tailor which users and computers a GPO will apply to.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1484](https://attack.mitre.org/techniques/T1484) |
| **Tactic** | [Privilege Escalation](/docs/security/tactic-privilege-escalation), [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, Identity Provider |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
