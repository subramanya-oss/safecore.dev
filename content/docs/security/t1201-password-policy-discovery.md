---
title: Password Policy Discovery
subtitle: They read your password rules so their guessing fits them.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:asks
list:password policy
key:smarter guesses
:::

## How it works

Attackers may attempt to access detailed information about the password policy used within an enterprise network or cloud environment. Password policies are a way to enforce complex passwords that are difficult to guess or crack through [Brute Force](/docs/security/t1110-brute-force). This information may help the attacker to create a list of common passwords and launch dictionary and/or brute force attacks which adhere to the policy (e.g. if the minimum password length should be 8, then not trying passwords such as 'pass123'; not checking for more than 3-4 passwords per account if the lockout is set to 6 as to not lock out accounts).

Password policies can be set and discovered on Windows, Linux, and macOS systems via various command shell utilities such as `net accounts (/domain)`, `Get-ADDefaultDomainPasswordPolicy`, `chage -l <username>`, `cat /etc/pam.d/common-password`, and `pwpolicy getaccountpolicies`. Attackers may also use a [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) on network devices to discover password policy information (e.g. `show aaa`, `show aaa common-criteria policy all`).

::: details The longer story
Password policies can be discovered in cloud environments using available APIs such as `GetAccountPasswordPolicy` in AWS.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["password policy"]
    B --> C["smarter guesses"]
    B -. "you can notice it in" .-> D[/"User Account Metadata"/]
    A -. "you can limit it with" .-> E{{"Password Policies"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can use `Get-PassPol` to enumerate the domain password policy. |
| [CrackMapExec](https://attack.mitre.org/software/S0488) | Tool | [CrackMapExec](https://attack.mitre.org/software/S0488) can discover the password policies applied to the target system. |
| [Net](https://attack.mitre.org/software/S0039) | Tool | The `net accounts` and `net accounts /domain` commands with [Net](https://attack.mitre.org/software/S0039) can be used to obtain password policy information. |
| [Kwampirs](https://attack.mitre.org/software/S0236) | Malware | [Kwampirs](https://attack.mitre.org/software/S0236) collects password policy information with the command `net accounts`. |

## What to collect so you can see it

- User Account Metadata
- Command Execution
- Process Creation
- Active Directory Object Access

## Where it has shown up

- During [Operation CuckooBees](https://attack.mitre.org/campaigns/C0012), the threat actors used the `net accounts` command as part of their advanced reconnaissance.
- [Chimera](https://attack.mitre.org/groups/G0114) has used the NtdsAudit utility to collect information related to accounts and passwords.
- [OilRig](https://attack.mitre.org/groups/G0049) has used net.exe in a script with `net accounts /domain` to find the password policy of a domain.

## How you would notice

- **Windows:** Cause→effect chain: (1) a user or service spawns a shell/PowerShell that queries local/domain password policy via commands/cmdlets (e.g., `net accounts`, `Get-ADDefaultDomainPasswordPolicy`, `secedit /export`); (2) optional directory/LDAP reads from DCs; (3) same principal performs adjacent Discovery or credential-related actions within a short window. Correlate sysmon process creation with PowerShell ScriptBlock and Security logs.
- **Linux:** Chain: (1) interactive/non-interactive `chage -l`, `grep`/`cat` of PAM config (e.g., `/etc/pam.d/common-password`, `/etc/security/pwquality.conf`); (2) optional reads of `/etc/login.defs`; (3) same user performs account enumeration or password change attempts shortly after. Use auditd `execve` and file read events plus shell history collection.
- **macOS:** Chain: (1) execution of `pwpolicy` or MDM/DirectoryService reads of account policies; (2) optional read of `/Library/Preferences/com.apple.loginwindow` or config profiles; (3) follow-on credential probing or lateral movement by same user/session. Use unified logs and process telemetry.

## What helps

- **Password Policies:** Ensure only valid password filters are registered. Filter DLLs must be present in Windows installation directory (`C:\Windows\System32\` by default) of a domain controller and/or local computer with a corresponding entry in `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\Lsa\Notification Packages`.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1201](https://attack.mitre.org/techniques/T1201) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | Strong Password Policy |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, Linux, macOS, IaaS, Network Devices, Identity Provider, SaaS, Office Suite |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
