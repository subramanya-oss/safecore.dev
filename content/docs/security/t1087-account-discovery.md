---
title: Account Discovery
subtitle: They list the accounts that exist.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:asks
people:accounts
list:targets
:::

## How it works

Attackers may attempt to get a listing of valid accounts, usernames, or email addresses on a system or within a compromised environment. This information can help attackers determine which accounts exist, which can aid in follow-on behavior such as brute-forcing, spear-phishing attacks, or account takeovers (e.g., [Valid Accounts](/docs/security/t1078-valid-accounts)).

Attackers may use several methods to enumerate accounts, including abuse of existing tools, built-in commands, and potential misconfigurations that leak account names and roles or permissions in the targeted environment.

::: details The longer story
For examples, cloud environments typically provide easily accessible interfaces to obtain user lists. On hosts, attackers can use default [PowerShell](/docs/security/t1059-command-and-scripting-interpreter) and other command line functionality to identify accounts. Information about email addresses and accounts may also be extracted by searching an infected system’s files.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["accounts"]
    B --> C["targets"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Operating System Configuration"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can acquire local and domain user account information. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can use `System.Security.AccessControl` namespaces to retrieve domain user information. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) uses PowerView and Pywerview to perform discovery commands such as net user, net group, net local group, etc. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can use LDAP queries, `net group "Domain Admins" /domain` and `net user /domain` for discovery. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can enumerate local and domain user account information. |

## What to collect so you can see it

- Process Creation
- User Account Metadata
- Cloud Service Enumeration
- Group Enumeration

## The different ways

- **Local Account** (T1087.001): Attackers may attempt to get a listing of local system accounts.
- **Domain Account** (T1087.002): Attackers may attempt to get a listing of domain accounts.
- **Email Account** (T1087.003): Attackers may attempt to get a listing of email addresses and accounts.
- **Cloud Account** (T1087.004): Attackers may attempt to get a listing of cloud accounts.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code to attempt to discover accounts by cycling through relative identifiers (RIDs).
- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker used Claude Code to query internal database user account tables to enumerate accounts and identify high-privilege accounts within compromised environments.
- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) obtained a list of users and their roles from an Exchange server using `Get-ManagementRoleAssignment`.

## How you would notice

- **Windows:** Detection of processes performing local or domain account enumeration by invoking account directory queries or security APIs followed by structured output of account lists. The defender observes command execution or API invocation patterns that retrieve account information and produce enumeration artifacts shortly afterward.
- **Linux:** Enumeration of users and groups through suspicious shell commands or unauthorized access to /etc/passwd or /etc/shadow.
- **macOS:** Detection of account enumeration through directory service queries or system utilities accessing account metadata stores, followed by structured enumeration output.

## What helps

- **Operating System Configuration:** Prevent administrator accounts from being enumerated when an application is elevating through UAC since it can lead to the disclosure of account names. The Registry key is located `HKLM\ SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\CredUI\EnumerateAdministrators`. It can be disabled through GPO: Computer Configuration > [Policies] > Administrative Templates > Windows Components > Credential User Interface: E numerate administrator accounts on elevation.
- **User Account Management:** Manage the creation, modification, use, and permissions associated to user accounts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1087](https://attack.mitre.org/techniques/T1087) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, IaaS, Identity Provider, Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
