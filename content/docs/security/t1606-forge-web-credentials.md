---
title: Forge Web Credentials
subtitle: They forge cookies or tokens that your service accepts.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:forges
tag:fake token
door:welcomed in
:::

## How it works

Attackers may forge credential materials that can be used to gain access to web applications or Internet services. Web applications and services (hosted in cloud SaaS environments or on-premise servers) often use session cookies, tokens, or other materials to authenticate and authorize user access.

Attackers may generate these credential materials to gain access to web resources. This differs from [Steal Web Session Cookie](/docs/security/t1539-steal-web-session-cookie), [Steal Application Access Token](/docs/security/t1528-steal-application-access-token), and other similar behaviors in that the credentials are new and forged by the attacker, rather than stolen or intercepted from legitimate users.

::: details The longer story
The generation of web credentials often requires secret values, such as passwords, [Private Keys](/docs/security/t1552-unsecured-credentials), or other cryptographic seed values. Attackers may also forge tokens by taking advantage of features such as the `AssumeRole` and `GetFederationToken` APIs in AWS, which allow users to request temporary security credentials (i.e., [Temporary Elevated Cloud Access](/docs/security/t1548-abuse-elevation-control-mechanism)), or the `zmprov gdpak` command in Zimbra, which generates a pre-authentication key that can be used to generate tokens for any user in the domain.

Once forged, attackers may use these web credentials to access resources (ex: [Use Alternate Authentication Material](/docs/security/t1550-use-alternate-authentication-material)), which may bypass multi-factor and other authentication protection mechanisms.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: forges"]) --> B["fake token"]
    B --> C["welcomed in"]
    B -. "you can notice it in" .-> D[/"Web Credential Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can be used to create SAML tokens using the AD Federated Services token signing certificate. |

## What to collect so you can see it

- Web Credential Creation
- Logon Session Creation
- Web Credential Usage
- Process Access

## The different ways

- **Web Cookies** (T1606.001): Attackers may forge web cookies that can be used to gain access to web applications or Internet services.
- **SAML Tokens** (T1606.002): An attacker may forge SAML tokens with any permissions claims and lifetimes if they possess a valid SAML token-signing certificate.

## How you would notice

- **IaaS:** Defenders may detect attackers forging web credentials in IaaS environments by monitoring for anomalous API activity such as AssumeRole or GetFederationToken being executed by unusual principals. These events often correlate with sudden logon sessions from unfamiliar IP addresses or regions. The chain is usually secret material misuse (stolen private key or password) → API request generating a new token → access to high-value resources.
- **Identity Provider:** Forged web credentials may manifest as anomalous SAML token issuance, OpenID Connect token minting, or Zimbra pre-auth key usage. Defenders may see tokens issued without normal authentication events, multiple valid tokens generated simultaneously, or signing anomalies in IdP logs.
- **Windows:** Forged web credentials on Windows endpoints may be detected by anomalous browser cookie files, local token cache manipulations, or tools injecting tokens into sessions. Defenders may observe processes accessing LSASS or browser credential stores unexpectedly, followed by unusual logon sessions.

## What helps

- **Audit:** Administrators should perform an audit of all access lists and the permissions they have been granted to access web applications and services. This should be done extensively on all resources to establish a baseline, followed up on with periodic audits of new or updated resources. Suspicious accounts/credentials should be investigated and removed. Enable advanced auditing on ADFS. Check the success and failure audit options in the ADFS Management snap-in. Enable Audit Application Generated events on the AD FS farm via Group Policy Object.
- **Privileged Account Management:** Restrict permissions and access to the AD FS server to only originate from privileged access workstations.
- **Software Configuration:** Configure browsers/applications to regularly delete persistent web credentials (such as cookies).
- **User Account Management:** Ensure that user accounts with administrative rights follow best practices, including use of privileged access workstations, Just in Time/Just Enough Administration (JIT/JEA), and strong authentication. Reduce the number of users that are members of highly privileged Directory Roles. In AWS environments, prohibit users from calling the `sts:GetFederationToken` API unless explicitly required.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1606](https://attack.mitre.org/techniques/T1606) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AA Identity and access control, PR.PS Platform security |
| **D3FEND** | Platform Monitoring, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | SaaS, Windows, macOS, Linux, IaaS, Office Suite, Identity Provider |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
