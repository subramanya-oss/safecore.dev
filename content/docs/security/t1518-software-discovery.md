---
title: Software Discovery
subtitle: They list installed software, especially security products.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
box:programs
list:what to avoid
:::

## How it works

Attackers may attempt to get a listing of software and software versions that are installed on a system or in a cloud environment. Attackers may use the information from [Software Discovery](/docs/security/t1518-software-discovery) during automated discovery to shape follow-on behaviors, including whether or not the attacker fully infects the target and/or attempts specific actions.

Such software may be deployed widely across the environment for configuration management or security reasons, such as [Software Deployment Tools](/docs/security/t1072-software-deployment-tools), and may allow attackers broad access to infect devices or move laterally.

::: details The longer story
Attackers may attempt to enumerate software for a variety of reasons, such as figuring out what security measures are present or if the compromised system has a version of software that is vulnerable to [Exploitation for Privilege Escalation](/docs/security/t1068-exploitation-for-privilege-escalation).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["programs"]
    B --> C["what to avoid"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can enumerate antivirus software on the target. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can determine if an anti-virus product is installed through the resolution of the service's virtual SID. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can detect EDR userland hooks. |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can enumerate AWS security services, including WAF rules and GuardDuty detectors. |
| [ShimRatReporter](https://attack.mitre.org/software/S0445) | Tool | [ShimRatReporter](https://attack.mitre.org/software/S0445) gathered a list of installed software on the infected host. |

## What to collect so you can see it

- Command Execution
- Process Creation
- Cloud Service Enumeration
- Application Log Content

## The different ways

- **Security Software Discovery** (T1518.001): Attackers may attempt to get a listing of security software, configurations, defensive tools, and sensors that are installed on a system or in a cloud environment.
- **Backup Software Discovery** (T1518.002): Attackers may attempt to get a listing of backup software or configurations that are installed on a system.

## Where it has shown up

- During [Juicy Mix](https://attack.mitre.org/campaigns/C0044), [OilRig](https://attack.mitre.org/groups/G0049) used browser data dumper tools to create a list of users with Google Chrome installed.
- During [Operation Dust Storm](https://attack.mitre.org/campaigns/C0016), the threat actors deployed a file called `DeployJava.js` to fingerprint installed software on a victim system prior to exploit delivery.
- During [Operation Wocao](https://attack.mitre.org/campaigns/C0014), threat actors collected a list of installed software on the infected system.

## How you would notice

- **Windows:** Attacker spawns a process or script to enumerate installed software using WMI, registry, or PowerShell, potentially followed by additional discovery or evasion behavior.
- **Linux:** Attacker invokes 'dpkg -l', 'rpm -qa', or other package managers via shell or script to enumerate installed software.
- **macOS:** Attacker runs 'system_profiler SPApplicationsDataType' or queries plist files to enumerate software via Terminal or scripts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1518](https://attack.mitre.org/techniques/T1518) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, IaaS, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
