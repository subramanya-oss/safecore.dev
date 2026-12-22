---
title: Group Policy Discovery
subtitle: They read Group Policy to learn the rules and find gaps.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:reads
list:group policy
shield:weak spots
:::

## How it works

Attackers may gather information on Group Policy settings to identify paths for privilege escalation, security measures applied within a domain, and to discover patterns in domain objects that can be manipulated or used to blend in the environment. Group Policy allows for centralized management of user and computer settings in Active Directory (AD). Group policy objects (GPOs) are containers for group policy settings made up of files stored within a predictable network path `\<DOMAIN>\SYSVOL\<DOMAIN>\Policies\`.

Attackers may use commands such as `gpresult` or various publicly available PowerShell functions, such as `Get-DomainGPO` and `Get-DomainGPOLocalGroup`, to gather information on Group Policy settings. Attackers may use this information to shape follow-on behaviors, including determining potential attack paths within the target network as well as opportunities to manipulate Group Policy settings (i.e. [Domain or Tenant Policy Modification](/docs/security/t1484-domain-or-tenant-policy-modification)) for their benefit.

## The flow

```mermaid
flowchart TD
    A(["Attacker: reads"]) --> B["group policy"]
    B --> C["weak spots"]
    B -. "you can notice it in" .-> D[/"Active Directory Object Access"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) includes various modules for enumerating Group Policy. |
| [BloodHound](https://attack.mitre.org/software/S0521) | Tool | [BloodHound](https://attack.mitre.org/software/S0521) has the ability to collect local admin information via GPO. |
| [LunarWeb](https://attack.mitre.org/software/S1141) | Malware | [LunarWeb](https://attack.mitre.org/software/S1141) can capture information on group policy settings |
| [DUSTTRAP](https://attack.mitre.org/software/S1159) | Malware | [DUSTTRAP](https://attack.mitre.org/software/S1159) can identify victim environment Group Policy information. |
| [Emissary](https://attack.mitre.org/software/S0082) | Malware | [Emissary](https://attack.mitre.org/software/S0082) has the capability to execute `gpresult`. |

## What to collect so you can see it

- Active Directory Object Access
- Process Creation
- Command Execution
- Network Traffic Content

## Where it has shown up

- [Leviathan](https://attack.mitre.org/groups/G0065) performed extensive Active Directory enumeration of victim environments during [Leviathan Australian Intrusions](https://attack.mitre.org/campaigns/C0049).
- [Turla](https://attack.mitre.org/groups/G0010) surveys a system upon check-in to discover Group Policy details using the `gpresult` command.
- [BloodHound](https://attack.mitre.org/software/S0521) has the ability to collect local admin information via GPO.

## How you would notice

- **Windows:** Detection of attacker attempts to enumerate Group Policy settings through suspicious command execution (gpresult), PowerShell enumeration (Get-DomainGPO, Get-DomainGPOLocalGroup), and abnormal LDAP queries targeting groupPolicyContainer objects. Defenders observe unusual process lineage, script execution, or LDAP filter activity against domain controllers.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1615](https://attack.mitre.org/techniques/T1615) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
