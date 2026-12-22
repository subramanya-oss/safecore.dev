---
title: Brute Force
subtitle: They try password after password until one works.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:many guesses
lock:a login
door:gets in
:::

## How it works

Attackers may use brute force techniques to gain access to accounts when passwords are unknown or when password hashes are obtained. Without knowledge of the password for an account or set of accounts, an attacker may systematically guess the password using a repetitive or iterative mechanism. Brute forcing passwords can take place via interaction with a service that will check the validity of those credentials or offline against previously acquired credential data, such as password hashes.

Brute forcing credentials may take place at various points during a breach. For example, attackers may attempt to brute force access to [Valid Accounts](/docs/security/t1078-valid-accounts) within a victim environment leveraging knowledge gathered from other post-compromise behaviors such as [OS Credential Dumping](/docs/security/t1003-os-credential-dumping), [Account Discovery](/docs/security/t1087-account-discovery), or [Password Policy Discovery](/docs/security/t1201-password-policy-discovery). Attackers may also combine brute forcing activity with behaviors such as [External Remote Services](/docs/security/t1133-external-remote-services) as part of Initial Access.

::: details The longer story
If an attacker guesses the correct password but fails to log in to a compromised account due to location-based conditional access policies, they may change their infrastructure until they match the victim’s location and therefore bypass those policies.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: many guesses"]) --> B["a login"]
    B --> C["gets in"]
    B -. "you can notice it in" .-> D[/"User Account Authentication"/]
    A -. "you can limit it with" .-> E{{"Account Use Policies"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) has modules for brute forcing local administrator and AD user accounts. |
| [CrackMapExec](https://attack.mitre.org/software/S0488) | Tool | [CrackMapExec](https://attack.mitre.org/software/S0488) can brute force supplied user credentials across a network range. |
| [MailSniper](https://attack.mitre.org/software/S0413) | Tool | [MailSniper](https://attack.mitre.org/software/S0413) can be used for password spraying against Exchange and Office 365. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) can conduct brute force attacks to capture credentials. |
| [TrickBot](https://attack.mitre.org/software/S0266) | Malware | [TrickBot](https://attack.mitre.org/software/S0266) uses brute-force attack against RDP with rdpscanDll module. |

## What to collect so you can see it

- User Account Authentication

## The different ways

- **Password Guessing** (T1110.001): Attackers with no prior knowledge of legitimate credentials within the system or environment may guess passwords to attempt access to accounts.
- **Password Cracking** (T1110.002): Attackers may use password cracking to attempt to recover usable credentials, such as plaintext passwords, when credential material such as password hashes are obtained.
- **Password Spraying** (T1110.003): Attackers may use a single or small list of commonly used passwords against many different accounts to attempt to acquire valid account credentials.
- **Credential Stuffing** (T1110.004): Attackers may use credentials obtained from breach dumps of unrelated accounts to gain access to target accounts through credential overlap.

## Where it has shown up

- During the [2016 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0025), [Sandworm Team](https://attack.mitre.org/groups/G0034) used a script to attempt RPC authentication against a number of hosts.
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code with attempting to brute force SSH connections to systems.
- During [Operation Dream Job](https://attack.mitre.org/campaigns/C0022), [Lazarus Group](https://attack.mitre.org/groups/G0032) performed brute force attacks against administrator accounts.

## How you would notice

- **Windows:** High volume of failed logon attempts followed by a successful one from a suspicious user, host, or timeframe
- **Linux:** Multiple authentication failures for valid or invalid users followed by success from same IP/user
- **Identity Provider:** Password spraying or brute force attempts across user pool within short time intervals

## What helps

- **Account Use Policies:** Set account lockout policies after a certain number of failed login attempts to prevent passwords from being guessed. Too strict a policy may create a denial of service condition and render environments un-usable, with all accounts used in the brute force being locked-out. Use conditional access policies to block logins from non-compliant devices or from outside defined organization IP ranges. Consider blocking risky authentication requests, such as those originating from anonymizing services/proxies.
- **Multi-factor Authentication:** Use multi-factor authentication. Where possible, also enable multi-factor authentication on externally facing services.
- **Password Policies:** Refer to NIST guidelines when creating password policies.
- **User Account Management:** Proactively reset accounts that are known to be part of breached credentials either immediately, or after detecting bruteforce attempts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1110](https://attack.mitre.org/techniques/T1110) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | Multi-factor Authentication, Strong Password Policy, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, ESXi, IaaS, Identity Provider, Linux, macOS, Network Devices, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
