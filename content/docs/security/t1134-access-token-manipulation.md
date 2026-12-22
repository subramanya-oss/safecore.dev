---
title: Access Token Manipulation
subtitle: They borrow another user's access pass to act with their rights.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
tag:copies a token
people:a user
key:their powers
:::

## How it works

Attackers may modify access tokens to operate under a different user or system security context to perform actions and bypass access controls. Windows uses access tokens to determine the ownership of a running process. A user can manipulate access tokens to make a running process appear as though it is the child of a different process or belongs to someone other than the user that started the process. When this occurs, the process also takes on the security context associated with the new token.

An attacker can use built-in Windows API functions to copy access tokens from existing processes; this is known as token stealing. These tokens can then be applied to an existing process (i.e. [Token Impersonation/Theft](/docs/security/t1134-access-token-manipulation)) or used to spawn a new process (i.e. [Create Process with Token](/docs/security/t1134-access-token-manipulation)). An attacker must already be in a privileged user context (i.e. administrator) to steal a token. However, attackers commonly use token stealing to elevate their security context from the administrator level to the SYSTEM level. An attacker can then use a token to authenticate to a remote system as the account for that token if the account has appropriate permissions on the remote system.

::: details The longer story
Any standard user can use the `runas` command, and the Windows API functions, to create impersonation tokens; it does not require access to an administrator account. There are also other mechanisms, such as Active Directory fields, that can be used to modify access tokens.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: copies a token"]) --> B["a user"]
    B --> C["their powers"]
    B -. "you can notice it in" .-> D[/"Logon Session Metadata"/]
    A -. "you can limit it with" .-> E{{"Privileged Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use [PowerSploit](https://attack.mitre.org/software/S0194)'s `Invoke-TokenManipulation` to manipulate access tokens. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can find a process owned by a specific user and impersonate the associated token. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can obtain a list of SIDs and provide the option for selecting process tokens to impersonate. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can use Invoke-TokenManipulation for manipulating tokens. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194)'s `Invoke-TokenManipulation` Exfiltration module can be used to manipulate tokens. |

## What to collect so you can see it

- Logon Session Metadata
- Process Creation
- Process Access
- OS API Execution

## The different ways

- **Token Impersonation/Theft** (T1134.001): Attackers may duplicate then impersonate another user's existing token to escalate privileges and bypass access controls.
- **Create Process with Token** (T1134.002): Attackers may create a new process with an existing token to escalate privileges and bypass access controls.
- **Make and Impersonate Token** (T1134.003): Attackers may make new tokens and impersonate users to escalate privileges and bypass access controls.
- **Parent PID Spoofing** (T1134.004): Attackers may spoof the parent process identifier (PPID) of a new process to evade process-monitoring defenses or to elevate privileges.
- **SID-History Injection** (T1134.005): Attackers may use SID-History Injection to escalate privileges and bypass access controls.

## Where it has shown up

- During [C0017](https://attack.mitre.org/campaigns/C0017), [APT41](https://attack.mitre.org/groups/G0096) used a ConfuserEx obfuscated BADPOTATO exploit to abuse named-pipe impersonation for local `NT AUTHORITY\SYSTEM` privilege escalation.
- [Blue Mockingbird](https://attack.mitre.org/groups/G0108) has used JuicyPotato to abuse the `SeImpersonate` token privilege to escalate from web application pool accounts to NT Authority\SYSTEM.
- [FIN6](https://attack.mitre.org/groups/G0037) has used has used Metasploit’s named-pipe impersonation technique to escalate privileges.

## How you would notice

- **Windows:** Detection of suspicious token manipulation chains: use of token-related APIs (e.g., LogonUser, DuplicateTokenEx) or commands (runas) → spawning of a new process under a different security context (e.g., SYSTEM) → mismatched parent-child process lineage or anomalies in Event Tracing for Windows (ETW) token/PPID data → abnormal lateral or privilege escalation activity.

## What helps

- **Privileged Account Management:** Limit permissions so that users and user groups cannot create tokens. This setting should be defined for the local system account only. GPO: Computer Configuration > [Policies] > Windows Settings > Security Settings > Local Policies > User Rights Assignment: Create a token object. Also define who can create a process level token to only the local and network service through GPO: Computer Configuration > [Policies] > Windows Settings > Security Settings > Local Policies > User Rights Assignment: Replace a process level token. Administrators should log in as a standard user but run their tools with administrator privileges using the built-in access token manipulation command `runas`.
- **User Account Management:** An attacker must already have administrator level access on the local system to make full use of this technique; be sure to restrict users and accounts to the least privileges they require.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1134](https://attack.mitre.org/techniques/T1134) |
| **Tactic** | [Privilege Escalation](/docs/security/tactic-privilege-escalation), [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
