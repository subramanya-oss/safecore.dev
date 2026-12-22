---
title: Compromise Infrastructure
subtitle: They hijack other people's servers to attack from.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:takes over
server:someone else's
mask:not traced to them
:::

## How it works

Attackers may compromise third-party infrastructure that can be used during targeting. Infrastructure solutions include physical or cloud servers, domains, network devices, and third-party web and DNS services. Instead of buying, leasing, or renting infrastructure an attacker may compromise infrastructure and use it during other phases of the attacker lifecycle. Additionally, attackers may compromise numerous machines to form a botnet they can leverage.

Use of compromised infrastructure allows attackers to stage, launch, and execute operations. Compromised infrastructure can help attacker operations blend in with traffic that is seen as normal, such as contact with high reputation or trusted sites. For example, attackers may use compromised infrastructure (potentially also in conjunction with [Digital Certificates](/docs/security/t1588-obtain-capabilities)) to further blend in and support staged information gathering and/or [Phishing](/docs/security/t1566-phishing) campaigns. Attackers may also compromise numerous machines to support [Proxy](/docs/security/t1090-proxy) and/or proxyware services or to form a botnet. Additionally, attackers may compromise infrastructure residing in close proximity to a target to gain [Initial Access](https://attack.mitre.org/tactics/TA0001) via [Wi-Fi Networks](/docs/security/t1669-wi-fi-networks).

::: details The longer story
By using compromised infrastructure, attackers may enable follow-on malicious operations. Prior to targeting, attackers may also compromise the infrastructure of other attackers.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: takes over"]) --> B["someone else's"]
    B --> C["not traced to them"]
    B -. "you can notice it in" .-> D[/"Response Content"/]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Gootloader](https://attack.mitre.org/software/S1138) | Malware | [Gootloader](https://attack.mitre.org/software/S1138) can insert malicious scripts to compromise vulnerable content management systems (CMS). |

## What to collect so you can see it

- Response Content
- Domain Registration
- Active DNS
- Passive DNS

## The different ways

- **Domains** (T1584.001): Attackers may hijack domains and/or subdomains that can be used during targeting.
- **DNS Server** (T1584.002): Attackers may compromise third-party DNS servers that can be used during targeting.
- **Virtual Private Server** (T1584.003): Attackers may compromise third-party Virtual Private Servers (VPSs) that can be used during targeting.
- **Server** (T1584.004): Attackers may compromise third-party servers that can be used during targeting.
- **Botnet** (T1584.005): Attackers may compromise numerous third-party systems to form a botnet that can be used during targeting.
- **Web Services** (T1584.006): Attackers may compromise access to third-party web services that can be used during targeting.
- **Serverless** (T1584.007): Attackers may compromise serverless cloud infrastructure, such as Cloudflare Workers, AWS Lambda functions, or Google Apps Scripts, that can be used during targeting.
- **Network Devices** (T1584.008): Attackers may compromise third-party network devices that can be used during targeting.

## Where it has shown up

- During [APT28 Nearest Neighbor Campaign](https://attack.mitre.org/campaigns/C0051), [APT28](https://attack.mitre.org/groups/G0007) compromised third-party infrastructure in physical proximity to targets of interest for follow-on activities.
- [Indian Critical Infrastructure Intrusions](https://attack.mitre.org/campaigns/C0043) included the use of compromised infrastructure, such as DVR and IP camera devices, for command and control purposes in [ShadowPad](https://attack.mitre.org/software/S0596) activity.

## How you would notice

- **PRE:** Once attackers have provisioned compromised infrastructure (ex: a server for use in command and control), internet scans may help proactively discover compromised infrastructure. Consider looking for identifiable patterns such as services listening, certificates in use, SSL/TLS negotiation features, or other response artifacts associated with attacker C2 software. Consider monitoring for anomalous changes to domain registrant information and/or domain resolution information that may indicate the compromise of a domain. Efforts may need to be tailored to specific domains of interest as benign registration and resolution changes are a common occurrence on the internet. Monitor for queried domain name system (DNS) registry data that may compromise third-party infrastructure that can be used during targeting. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Command and Control. Monitor for logged domain name system (DNS) data that may compromise third-party infrastructure that can be used during targeting. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Command and Control. Monitor for contextual data about an Internet-facing resource gathered from a scan, such as running services or ports that may compromise third-party infrastructure that can be used during targeting. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Command and Control.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1584](https://attack.mitre.org/techniques/T1584) |
| **Tactic** | [Resource Development](/docs/security/tactic-resource-development) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Compromise Infrastructure](https://atlas.mitre.org/techniques/AML.T0128) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
