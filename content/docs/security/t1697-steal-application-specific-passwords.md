---
title: Steal Application Specific Passwords
subtitle: They steal app passwords that skip the second factor.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
eye:grabs
key:app password
door:no second step
:::

## How it works

Attackers may steal Application Specific Passwords (ASPs) to gain access to [Valid Accounts](/docs/security/t1078-valid-accounts), bypassing multifactor authentication (MFA) methods. ASPs are passwords typically used to give third-party applications or legacy devices (which do not support MFA methods) account access.

An attacker may socially engineer a user into providing an ASP (using methods like [Phishing for Information](/docs/security/t1598-phishing-for-information)), generate an ASP for an already compromised account, or obtain an ASP stored on a system. Afterward, attackers may use the ASP to access [Valid Accounts](/docs/security/t1078-valid-accounts) and, in some cases, maintain [Persistence](https://attack.mitre.org/tactics/TA0003), bypassing any form of MFA set on the account.

## The flow

```mermaid
flowchart TD
    A(["Attacker: grabs"]) --> B["app password"]
    B --> C["no second step"]
    B -. "you can notice it in" .-> D[/"User Account Authentication"/]
    A -. "you can limit it with" .-> E{{"Account Use Policies"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- User Account Authentication
- User Account Modification
- Logon Session Creation
- Application Log Content

## Where it has shown up

- [APT42](https://attack.mitre.org/groups/G1044) has stolen application specific passwords to bypass MFA requirements to include victim environments who use the Microsoft App Password feature.

## How you would notice

- **SaaS:** Detect successful SaaS authentication through an application-specific or legacy credential mechanism from a source/client not previously associated with that account, correlated with new session establishment or subsequent access inconsistent with ApprovedASPUsage.
- **Office Suite:** Detect successful Office Suite access using an authentication method that does not perform the account's expected MFA flow, correlated within ASPActivityWindow with first-seen client/application access, an anomalous source/device, or an ASP-related account credential change where available.
- **Identity Provider:** Detect creation of an application-specific password for a user account, correlated within ASPActivityWindow with authentication from a source, device, client, or location outside the account's established baseline, or followed by authentication using a legacy/non-MFA authentication path inconsistent with ApprovedASPUsage.

## What helps

- **Account Use Policies:** Restrict authentication paths/clients/locations through which accounts using legacy/app-password authentication can authenticate. This matters because an ASP that has been stolen shouldn't automatically have unrestricted account reach.
- **Disable or Remove Feature or Program:** Disable ASP functionality where modern authentication is available. Microsoft specifically supports disabling users' ability to create app passwords and recommends disabling legacy authentication so existing app passwords no longer work.
- **User Account Management:** Restrict which users may create/use ASPs; disable ASP creation where unnecessary; remove existing ASPs. Microsoft allows admins to disable creation and separately delete existing ASPs; Google administrators can view/revoke users' application-specific passwords.
- **User Training:** ASPs can be obtained through social engineering, which your technique explicitly includes. Train users not to generate or disclose ASPs in response to unsolicited instructions.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1697](https://attack.mitre.org/techniques/T1697) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Office Suite, Identity Provider, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
