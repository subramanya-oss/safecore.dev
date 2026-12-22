---
title: Establish Accounts
subtitle: They create fake accounts and personas.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:builds
people:fake profile
chat:looks real
:::

## How it works

Attackers may create and cultivate accounts with services that can be used during targeting. Attackers can create accounts that can be used to build a persona to further operations. Persona development consists of the development of public information, presence, history and appropriate affiliations. This development could be applied to social media, website, or other publicly available information that could be referenced and scrutinized for legitimacy over the course of an operation using that persona or identity.

For operations incorporating social engineering, the utilization of an online persona may be important. These personas may be fictitious or impersonate real people. The persona may exist on a single site or across multiple sites (ex: Facebook, LinkedIn, Twitter, Google, GitHub, Docker Hub, etc.). Establishing a persona may require development of additional documentation to make them seem real. This could include filling out profile information, developing social networks, or incorporating photos.

::: details The longer story
Establishing accounts can also include the creation of accounts with email providers, which may be directly leveraged for [Phishing for Information](/docs/security/t1598-phishing-for-information) or [Phishing](/docs/security/t1566-phishing). In addition, establishing accounts may allow attackers to abuse free services, such as registering for trial periods to [Acquire Infrastructure](/docs/security/t1583-acquire-infrastructure) for malicious purposes.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: builds"]) --> B["fake profile"]
    B --> C["looks real"]
    B -. "you can notice it in" .-> D[/"Network Traffic Content"/]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Network Traffic Content
- Social Media

## The different ways

- **Social Media Accounts** (T1585.001): Attackers may create and cultivate social media accounts that can be used during targeting.
- **Email Accounts** (T1585.002): Attackers may create email accounts that can be used during targeting.
- **Cloud Accounts** (T1585.003): Attackers may create accounts with cloud providers that can be used during targeting.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker created an account with the legitimate residential proxy provider proxy[.]geonode[.]io.
- During [Salesforce Data Exfiltration](https://attack.mitre.org/campaigns/C0059), threat actors created Salesforce trial accounts to register their malicious applications.
- [APT17](https://attack.mitre.org/groups/G0025) has created and cultivated profile pages in Microsoft TechNet. To make profile pages appear more legitimate, [APT17](https://attack.mitre.org/groups/G0025) has created biographical sections and posted in forum threads.

## How you would notice

- **PRE:** Monitor and analyze traffic patterns and packet inspection associated to protocol(s) that do not follow the expected protocol standards and traffic flows (e.g extraneous packets that do not belong to established flows, gratuitous or anomalous traffic patterns, anomalous syntax, or structure). Consider correlation with process monitoring and command line to detect anomalous processes execution and command line arguments associated to traffic patterns (e.g. monitor anomalies in use of files that do not normally initiate connections for respective protocol(s)). Consider monitoring social media activity related to your organization. Suspicious activity may include personas claiming to work for your organization or recently created/modified accounts making numerous connection requests to accounts affiliated with your organization. Much of this activity will take place outside the visibility of the target organization, making detection of this behavior difficult. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access (ex: [Phishing](/docs/security/t1566-phishing)).

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1585](https://attack.mitre.org/techniques/T1585) |
| **Tactic** | [Resource Development](/docs/security/tactic-resource-development) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Establish Accounts](https://atlas.mitre.org/techniques/AML.T0021) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
