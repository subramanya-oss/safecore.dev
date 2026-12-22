---
title: Multi-Factor Authentication Request Generation
subtitle: They spam approval prompts until someone taps yes.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:has password
phone:prompt after prompt
door:you tap yes
:::

## How it works

Attackers may attempt to bypass multi-factor authentication (MFA) mechanisms and gain access to accounts by generating MFA requests sent to users.

Attackers in possession of credentials to [Valid Accounts](/docs/security/t1078-valid-accounts) may be unable to complete the login process if they lack access to the 2FA or MFA mechanisms required as an additional credential and security control. To circumvent this, attackers may abuse the automatic generation of push notifications to MFA services such as Duo Push, Microsoft Authenticator, Okta, or similar services to have the user grant access to their account. If attackers lack credentials to victim accounts, they may also abuse automatic push notification generation when this option is configured for self-service password reset (SSPR).

::: details The longer story
In some cases, attackers may continuously repeat login attempts to bombard users with MFA push notifications, SMS messages, and phone calls, potentially resulting in the user finally accepting the authentication request in response to “MFA fatigue.”
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: has password"]) --> B["prompt after prompt"]
    B --> C["you tap yes"]
    B -. "you can notice it in" .-> D[/"User Account Authentication"/]
    A -. "you can limit it with" .-> E{{"Account Use Policies"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- User Account Authentication
- Application Log Content
- Logon Session Metadata

## Where it has shown up

- During [C0027](https://attack.mitre.org/campaigns/C0027), [Scattered Spider](https://attack.mitre.org/groups/G1015) attempted to gain access by continuously sending MFA messages to the victim until they accept the MFA push challenge.
- [APT29](https://attack.mitre.org/groups/G0016) has used repeated MFA requests to gain access to victim accounts.
- [LAPSUS$](https://attack.mitre.org/groups/G1004) has spammed target users with MFA prompts in the hope that the legitimate user will grant necessary approval.

## How you would notice

- **Identity Provider:** Monitor for excessive or anomalous MFA push notifications or token requests, especially when login attempts originate from unusual IPs or geolocations and do not correspond to legitimate user-initiated sessions.
- **IaaS:** Detect abnormal MFA activity within cloud service provider logs, such as repeated generation of MFA challenges for the same user session or mismatched MFA device and login origin.
- **Windows:** Detect repeated failed login events followed by MFA challenges triggered in rapid succession, especially if originating from service accounts or anomalous IP addresses.

## What helps

- **Account Use Policies:** Enable account restrictions to prevent login attempts, and the subsequent 2FA/MFA service requests, from being initiated from suspicious locations or when the source of the login attempts do not match the location of the 2FA/MFA smart device. Use conditional access policies to block logins from non-compliant devices or from outside defined organization IP ranges.
- **Multi-factor Authentication:** Implement more secure 2FA/MFA mechanisms in replacement of simple push or one-click 2FA/MFA options. For example, having users enter a one-time code provided by the login screen into the 2FA/MFA application or utilizing other out-of-band 2FA/MFA mechanisms (such as rotating code-based hardware tokens providing rotating codes that need an accompanying user pin) may be more secure. Furthermore, change default configurations and implement limits upon the maximum number of 2FA/MFA request prompts that can be sent to users in period of time.
- **User Training:** Train users to only accept 2FA/MFA requests from login attempts they initiated, to review source location of the login attempt prompting the 2FA/MFA requests, and to report suspicious/unsolicited prompts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1621](https://attack.mitre.org/techniques/T1621) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.AT Awareness and training |
| **D3FEND** | Multi-factor Authentication |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, Linux, macOS, IaaS, SaaS, Office Suite, Identity Provider |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
