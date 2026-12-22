---
title: Software Deployment Tools
subtitle: They misuse the tool IT uses to install software everywhere.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:takes control
box:deploy tool
server:every machine
:::

## How it works

Attackers may gain access to and use centralized software suites installed within an enterprise to execute commands and move laterally through the network. Configuration management and software deployment applications may be used in an enterprise network or cloud environment for routine administration purposes. These systems may also be integrated into CI/CD pipelines. Examples of such solutions include: SCCM, HBSS, Altiris, AWS Systems Manager, Microsoft Intune, Azure Arc, and GCP Deployment Manager.

Access to network-wide or enterprise-wide endpoint management software may enable an attacker to achieve remote code execution on all connected systems. The access may be used to laterally move to other systems, gather information, or cause a specific effect, such as wiping the hard drives on all endpoints.

::: details The longer story
SaaS-based configuration management services may allow for broad [Cloud Administration Command](/docs/security/t1651-cloud-administration-command) on cloud-hosted instances, as well as the execution of arbitrary commands on on-premises endpoints. For example, Microsoft Configuration Manager allows Global or Intune Administrators to run scripts as SYSTEM on on-premises devices joined to Entra ID. Such services may also use [Web Protocols](/docs/security/t1071-application-layer-protocol) to communicate back to attacker owned infrastructure.

Network infrastructure devices may also have configuration management tools that can be similarly abused by attackers.

The permissions required for this action vary by system configuration; local credentials may be sufficient with direct access to the third-party system, or specific domain credentials may be required. However, the system may require an administrative account to log in or to access specific functionality.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: takes control"]) --> B["deploy tool"]
    B --> C["every machine"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Active Directory Configuration"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Wiper](https://attack.mitre.org/software/S0041) | Malware | It is believed that a patch management system for an anti-virus product commonly installed among targeted companies was used to distribute the [Wiper](https://attack.mitre.org/software/S0041) malware. |

## What to collect so you can see it

- Process Creation
- Application Log Content
- Command Execution
- Network Traffic Flow

## Where it has shown up

- During [C0018](https://attack.mitre.org/campaigns/C0018), the threat actors used PDQ Deploy to move [AvosLocker](https://attack.mitre.org/software/S1053) and tools across the network.
- [APT32](https://attack.mitre.org/groups/G0050) compromised McAfee ePO to move laterally by distributing malware as a software deployment task.
- [Medusa Group](https://attack.mitre.org/groups/G1051) has used software deployment and management solutions to deploy their encryption payload to include BigFix and PDQ Deploy.

## How you would notice

- **Windows:** Detects SCCM, Intune, or remote push execution spawning scripts or binaries from SYSTEM context or unusual consoles (e.g., cmtrace.exe launching PowerShell or cmd.exe).
- **Linux:** Detects remote scripts or binaries deployed via Puppet, Chef, Ansible, or shell scripts from orchestration servers executing outside maintenance windows or in unmanaged nodes.
- **macOS:** Detects script or binary execution initiated via JAMF, Munki, or custom MDM agents outside of baseline, or JAMF launching new Terminal or osascript processes from remote command payloads.

## What helps

- **Active Directory Configuration:** Ensure proper system and access isolation for critical network systems through use of group policy.
- **Limit Software Installation:** Restrict the use of third-party software suites installed within an enterprise network.
- **Multi-factor Authentication:** Ensure proper system and access isolation for critical network systems through use of multi-factor authentication.
- **Network Segmentation:** Ensure proper system isolation for critical network systems through use of firewalls.
- **Password Policies:** Verify that account credentials that may be used to access deployment systems are unique and not used throughout the enterprise network.
- **Privileged Account Management:** Grant access to application deployment systems only to a limited number of authorized administrators.
- **Remote Data Storage:** If the application deployment system can be configured to deploy only signed binaries, then ensure that the trusted signing certificates are not co-located with the application deployment system and are instead located on a system that cannot be accessed remotely or to which remote access is tightly controlled.
- **Update Software:** Patch deployment systems regularly to prevent potential remote access through [Exploitation for Privilege Escalation](/docs/security/t1068-exploitation-for-privilege-escalation).
- **User Account Management:** Ensure that any accounts used by third-party providers to access these systems are traceable to the third-party and are not used throughout the network or used by other third-party providers in the same environment. Ensure there are regular reviews of accounts provisioned to these systems to verify continued business need, and ensure there is governance to trace de-provisioning of access that is no longer required. Ensure proper system and access isolation for critical network systems through use of account privilege separation.
- **User Training:** Have a strict approval policy for use of deployment systems.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1072](https://attack.mitre.org/techniques/T1072) |
| **Tactic** | [Execution](/docs/security/tactic-execution), [Lateral Movement](/docs/security/tactic-lateral-movement) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.PS Platform security, PR.IR Infrastructure resilience, PR.DS Data security, PR.AT Awareness and training |
| **D3FEND** | User Account Permissions, Executable Allowlisting, Multi-factor Authentication, Network Isolation, Strong Password Policy, Software Update |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Network Devices, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
