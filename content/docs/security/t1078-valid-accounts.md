---
title: Valid Accounts
subtitle: They simply sign in with a real account.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:real password
door:normal login
server:inside
:::

## How it works

Attackers may obtain and abuse credentials of existing accounts as a means of gaining Initial Access, Persistence, Privilege Escalation, or Defense Evasion. Compromised credentials may be used to bypass access controls placed on various resources on systems within the network and may even be used for persistent access to remote systems and externally available services, such as VPNs, Outlook Web Access, network devices, and remote desktop. Compromised credentials may also grant an attacker increased privilege to specific systems or access to restricted areas of the network. Attackers may choose not to use malware or tools in conjunction with the legitimate access those credentials provide to make it harder to detect their presence.

In some cases, attackers may abuse inactive accounts: for example, those belonging to individuals who are no longer part of an organization. Using these accounts may allow the attacker to evade detection, as the original account user will not be present to identify any anomalous activity taking place on their account.

::: details The longer story
The overlap of permissions for local, domain, and cloud accounts across a network of systems is of concern because the attacker may be able to pivot across accounts and systems to reach a high level of access (i.e., domain or enterprise administrator) to bypass access controls set within the enterprise.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: real password"]) --> B["normal login"]
    B --> C["inside"]
    B -. "you can notice it in" .-> D[/"User Account Authentication"/]
    A -. "you can limit it with" .-> E{{"Account Use Policies"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) leverages valid cloud accounts to perform most of its operations. |
| [TruffleHog](https://attack.mitre.org/software/S9009) | Tool | [TruffleHog](https://attack.mitre.org/software/S9009) has used stolen credentials to log into cloud services to access cloud hosted repositories and other cloud storage solutions to discover sensitive data to include API Keys, tokens and credentials. |
| [Peirates](https://attack.mitre.org/software/S0683) | Tool | [Peirates](https://attack.mitre.org/software/S0683) can use stolen service account tokens to perform its operations. |
| [ROADTools](https://attack.mitre.org/software/S0684) | Tool | [ROADTools](https://attack.mitre.org/software/S0684) leverages valid cloud credentials to perform enumeration operations using the internal Azure AD Graph API. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) can use known credentials to run commands and spawn processes as a domain user account. |

## What to collect so you can see it

- User Account Authentication
- Process Creation
- Logon Session Creation
- Logon Session Metadata

## The different ways

- **Default Accounts** (T1078.001): Attackers may obtain and abuse credentials of a default account as a means of gaining Initial Access, Persistence, Privilege Escalation, or Defense Evasion.
- **Domain Accounts** (T1078.002): Attackers may obtain and abuse credentials of a domain account as a means of gaining Initial Access, Persistence, Privilege Escalation, or Defense Evasion.
- **Local Accounts** (T1078.003): Attackers may obtain and abuse credentials of a local account as a means of gaining Initial Access, Persistence, Privilege Escalation, or Defense Evasion.
- **Cloud Accounts** (T1078.004): Valid accounts in cloud environments may allow attackers to perform actions to achieve Initial Access, Persistence, Privilege Escalation, or Defense Evasion.

## Where it has shown up

- During the [2015 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0028), [Sandworm Team](https://attack.mitre.org/groups/G0034) used valid accounts on the corporate network to escalate privileges, move laterally, and establish persistence within the corporate network.
- During [3CX Supply Chain Attack](https://attack.mitre.org/campaigns/C0057), [AppleJeus](https://attack.mitre.org/groups/G1049) has gained access to the 3CX corporate environment through legitimate VPN credentials.
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code to use compromised valid credentials to authenticate to victim hosts and services.

## How you would notice

- **Windows:** Detection of compromised or misused valid accounts via anomalous logon patterns, abnormal logon types, and inconsistent geographic or time-based activity across Windows endpoints.
- **Linux:** Detection of valid account misuse through SSH logins, sudo/su abuse, and service account anomalies outside expected patterns.
- **macOS:** Detection of interactive and remote logins by service accounts or users at unusual times, with unexpected child process activity.

## What helps

- **Account Use Policies:** Use conditional access policies to block logins from non-compliant devices or from outside defined organization IP ranges.
- **Active Directory Configuration:** Disable legacy authentication, which does not support MFA, and require the use of modern authentication protocols instead.
- **Application Developer Guidance:** Ensure that applications do not store sensitive data or credentials insecurely. (e.g. plaintext credentials in code, published credentials in repositories, or credentials in public cloud storage).
- **Multi-factor Authentication:** Implement multi-factor authentication (MFA) across all account types, including default, local, domain, and cloud accounts, to prevent unauthorized access, even if credentials are compromised. MFA provides a critical layer of security by requiring multiple forms of verification beyond just a password. This measure significantly reduces the risk of attackers abusing valid accounts to gain initial access, escalate privileges, maintain persistence, or evade defenses within your network.
- **Password Policies:** Applications and appliances that use default username and password should be changed immediately after the installation, and before deployment to a production environment. When possible, applications that use SSH keys should be updated periodically and properly secured. Policies should minimize (if not eliminate) reuse of passwords between different user accounts, especially employees using the same credentials for personal accounts that may not be defended by enterprise security resources.
- **Privileged Account Management:** Audit domain and local accounts as well as their permission levels routinely to look for situations that could allow an attacker to gain wide access by obtaining credentials of a privileged account. These audits should also include if default accounts have been enabled, or if new local accounts are created that have not been authorized. Follow best practices for design and administration of an enterprise network to limit privileged account use across administrative tiers.
- **User Account Management:** Regularly audit user accounts for activity and deactivate or remove any that are no longer needed.
- **User Training:** Applications may send push notifications to verify a login as a form of multi-factor authentication (MFA). Train users to only accept valid push notifications and to report suspicious push notifications.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1078](https://attack.mitre.org/techniques/T1078) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access), [Persistence](/docs/security/tactic-persistence), [Privilege Escalation](/docs/security/tactic-privilege-escalation), [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | User Account Permissions, Multi-factor Authentication, Strong Password Policy |
| **ATLAS** | [Valid Accounts](https://atlas.mitre.org/techniques/AML.T0012) |
| **Platforms** | Containers, ESXi, IaaS, Identity Provider, Linux, macOS, Network Devices, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
