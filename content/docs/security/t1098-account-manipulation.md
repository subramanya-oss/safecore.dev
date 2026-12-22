---
title: Account Manipulation
subtitle: They change an account so they keep access to it.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:has access
people:an account
lock:keeps it
:::

## How it works

Attackers may manipulate accounts to maintain and/or elevate access to victim systems. Account manipulation may consist of any action that preserves or modifies attacker access to a compromised account, such as modifying credentials or permission groups. These actions could also include account activity designed to subvert security policies, such as performing iterative password updates to bypass password duration policies and preserve the life of compromised credentials.

In order to create or manipulate accounts, the attacker must already have sufficient permissions on systems or the domain. However, account manipulation may also lead to privilege escalation where modifications grant access to additional roles, permissions, or higher-privileged [Valid Accounts](/docs/security/t1078-valid-accounts).

## The flow

```mermaid
flowchart TD
    A(["Attacker: has access"]) --> B["an account"]
    B --> C["keeps it"]
    B -. "you can notice it in" .-> D[/"User Account Modification"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can register a device to Azure AD. |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can generate SSH and API keys for AWS infrastructure and additional API keys for other IAM users. |
| [Mimikatz](https://attack.mitre.org/software/S0002) | Tool | The [Mimikatz](https://attack.mitre.org/software/S0002) credential dumper has been extended to include Skeleton Key domain controller authentication bypass functionality. The `LSADUMP::ChangeNTLM` and `LSADUMP::SetNTLM` modules can also manipulate the password hash of an account without knowing the clear text value. |
| [Net](https://attack.mitre.org/software/S0039) | Tool | The `net localgroup` and `net group` commands in [Net](https://attack.mitre.org/software/S0039) can be used to add existing users to local and domain groups. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) elevates accounts created through the malware to the local administration group during execution. |

## What to collect so you can see it

- User Account Modification
- Process Creation
- File Modification
- Active Directory Object Modification

## The different ways

- **Additional Cloud Credentials** (T1098.001): Attackers may add attacker-controlled credentials to a cloud account to maintain persistent access to victim accounts and instances within the environment.
- **Additional Email Delegate Permissions** (T1098.002): Attackers may grant additional permission levels to maintain persistent access to an attacker-controlled email account.
- **Additional Cloud Roles** (T1098.003): An attacker may add additional roles or permissions to an attacker-controlled cloud account to maintain persistent access to a tenant.
- **SSH Authorized Keys** (T1098.004): Attackers may modify the SSH authorized_keys file to maintain persistence on a victim host.
- **Device Registration** (T1098.005): Attackers may register a device to an attacker-controlled account.
- **Additional Container Cluster Roles** (T1098.006): An attacker may add additional roles or permissions to an attacker-controlled user or service account to maintain persistent access to a container orchestration system.
- **Additional Local or Domain Groups** (T1098.007): An attacker may add additional local or domain groups to an attacker-controlled account to maintain persistent access to a system or domain.

## Where it has shown up

- During the [2016 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0025), [Sandworm Team](https://attack.mitre.org/groups/G0034) used the `sp_addlinkedsrvlogin` command in MS-SQL to create a link between a created account and other servers in the network.
- [HAFNIUM](https://attack.mitre.org/groups/G0125) has granted privileges to domain accounts and reset the password for default admin accounts.
- [Lazarus Group](https://attack.mitre.org/groups/G0032) malware WhiskeyDelta-Two contains a function that attempts to rename the administrator’s account.

## How you would notice

- **Windows:** Account attribute changes (e.g., password set, group membership, servicePrincipalName, logon hours) correlated with unusual process lineage or timing, indicating privilege escalation or persistence via valid accounts.
- **Linux:** Use of native tools or scripting (e.g., `usermod`, `passwd`, `groupmod`) to escalate permissions or persist access on existing users, correlated with login or process events.
- **macOS:** Modifications to user accounts via `dscl`, `pwpolicy`, or System Preferences CLI (`sysadminctl`) that alter user groups, enable root, or bypass MDM restrictions.

## What helps

- **Disable or Remove Feature or Program:** Remove unnecessary and potentially abusable authentication and authorization mechanisms where possible.
- **Multi-factor Authentication:** Use multi-factor authentication for user and privileged accounts.
- **Network Segmentation:** Configure access controls and firewalls to limit access to critical systems and domain controllers. Most cloud environments support separate virtual private cloud (VPC) instances that enable further segmentation of cloud systems.
- **Operating System Configuration:** Protect domain controllers by ensuring proper security configuration for critical servers to limit access by potentially unnecessary protocols and services, such as SMB file sharing.
- **Privileged Account Management:** Do not allow domain administrator accounts to be used for day-to-day operations that may expose them to potential attackers on unprivileged systems.
- **Restrict File and Directory Permissions:** Restrict access to potentially sensitive files that deal with authentication and/or authorization.
- **User Account Management:** Ensure that low-privileged user accounts do not have permissions to modify accounts or account-related policies.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1098](https://attack.mitre.org/techniques/T1098) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence), [Privilege Escalation](/docs/security/tactic-privilege-escalation) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AA Identity and access control, PR.IR Infrastructure resilience |
| **D3FEND** | Multi-factor Authentication, Network Isolation, User Account Permissions, Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, ESXi, IaaS, Identity Provider, Linux, macOS, Network Devices, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
