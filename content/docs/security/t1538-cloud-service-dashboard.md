---
title: Cloud Service Dashboard
subtitle: They click through your cloud console to learn what you have.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:signs in
laptop:web console
list:your setup
:::

## How it works

An attacker may use a cloud service dashboard GUI with stolen credentials to gain useful information from an operational cloud environment, such as specific services, resources, and features. For example, the GCP Command Center can be used to view all assets, review findings of potential security risks, and run additional queries, such as finding public IP addresses and open ports.

Depending on the configuration of the environment, an attacker may be able to enumerate more information via the graphical dashboard than an API. This also allows the attacker to gain information without manually making any API requests.

## The flow

```mermaid
flowchart TD
    A(["Attacker: signs in"]) --> B["web console"]
    B --> C["your setup"]
    B -. "you can notice it in" .-> D[/"Logon Session Creation"/]
    A -. "you can limit it with" .-> E{{"User Account Management"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Logon Session Creation
- User Account Authentication
- Application Log Content
- Cloud Storage Metadata

## Where it has shown up

- [Scattered Spider](https://attack.mitre.org/groups/G1015) abused AWS Systems Manager Inventory to identify targets on the compromised network prior to lateral movement.

## How you would notice

- **IaaS:** Detects web console login events followed by read-only or metadata retrieval activity from GUI sources (e.g., browser session, mobile client) rather than API/CLI sources. Correlates across CloudTrail, IAM identity logs, and user-agent context.
- **Identity Provider:** Detects successful login to cloud identity portals (e.g., Okta, Azure AD, Google Identity) from atypical geolocations, devices, or user agents immediately followed by dashboard/portal navigation to sensitive pages such as user or app configuration.
- **Office Suite:** Detects login to admin consoles (e.g., Microsoft 365 Admin Center) from unrecognized users, devices, or geolocations followed by non-API data review or configuration read actions that suggest GUI dashboard use.

## What helps

- **User Account Management:** Enforce the principle of least-privilege by limiting dashboard visibility to only the resources required. This may limit the discovery value of the dashboard in the event of a compromised account.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1538](https://attack.mitre.org/techniques/T1538) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS, SaaS, Office Suite, Identity Provider |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
