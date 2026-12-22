---
title: Cloud Application Integration
subtitle: They add an app to your cloud tenant that keeps access for them.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
box:their app
cloud:your tenant
key:lasting access
:::

## How it works

Attackers may achieve persistence by leveraging OAuth application integrations in a software-as-a-service environment. Attackers may create a custom application, add a legitimate application into the environment, or even co-opt an existing integration to achieve malicious ends.

OAuth is an open standard that allows users to authorize applications to access their information on their behalf. In a SaaS environment such as Microsoft 365 or Google Workspace, users may integrate applications to improve their workflow and achieve tasks.

::: details The longer story
Leveraging application integrations may allow attackers to persist in an environment – for example, by granting consent to an application from a high-privileged attacker-controlled account to maintain access to its data, even in the event of losing access to the account. In some cases, integrations may remain valid even after the original consenting user account is disabled. Application integrations may also allow attackers to bypass multi-factor authentication requirements through the use of [Application Access Token](/docs/security/t1550-use-alternate-authentication-material)s. Finally, they may enable persistent [Automated Exfiltration](/docs/security/t1020-automated-exfiltration) over time.

Creating or adding a new application may require the attacker to create a dedicated [Cloud Account](/docs/security/t1136-create-account) for the application and assign it [Additional Cloud Roles](/docs/security/t1098-account-manipulation) – for example, in Microsoft 365 environments, an application can only access resources via an associated service principal.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: their app"]) --> B["your tenant"]
    B --> C["lasting access"]
    B -. "you can notice it in" .-> D[/"Cloud Service Modification"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Cloud Service Modification
- Active Directory Object Modification
- Application Log Content

## Where it has shown up

- During [Salesforce Data Exfiltration](https://attack.mitre.org/campaigns/C0059), threat actors deceived victims into authorizing malicious connected apps to their organization's Salesforce portal.

## How you would notice

- **Office Suite:** Detects suspicious OAuth application integrations within Office 365 or Google Workspace environments, such as new app registrations, unexpected consent grants, or privilege assignments. Defenders should correlate between application creation/modification events and associated user or service principal activity to identify persistence via app integrations.
- **SaaS:** Detects anomalous SaaS application integration activity across environments such as Slack, Salesforce, or other enterprise SaaS services. Focus is on unauthorized app additions, unusual permission grants, and persistence through service principal tokens.

## What helps

- **Audit:** Periodically review SaaS integrations for unapproved or potentially malicious applications.
- **Disable or Remove Feature or Program:** Do not allow users to add new application integrations into a SaaS environment. In Entra ID environments, consider enforcing the “Do not allow user consent” option.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1671](https://attack.mitre.org/techniques/T1671) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security |
| **D3FEND** | Platform Monitoring |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Office Suite, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
