---
title: Acquire Infrastructure
subtitle: They rent or buy servers and domains for the attack.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
money:pays
server:servers and domains
box:ready
:::

## How it works

Attackers may buy, lease, rent, or obtain infrastructure that can be used during targeting. A wide variety of infrastructure exists for hosting and orchestrating attacker operations. Infrastructure solutions include physical or cloud servers, domains, and third-party web services. Some infrastructure providers offer free trial periods, enabling infrastructure acquisition at limited to no cost. Additionally, botnets are available for rent or purchase.

Use of these infrastructure solutions allows attackers to stage, launch, and execute operations. Solutions may help attacker operations blend in with traffic that is seen as normal, such as contacting third-party web services or acquiring infrastructure to support [Proxy](/docs/security/t1090-proxy), including from residential proxy services. Depending on the implementation, attackers may use infrastructure that makes it difficult to physically tie back to them as well as use infrastructure that can be rapidly provisioned, modified, and shut down.

## The flow

```mermaid
flowchart TD
    A(["Attacker: pays"]) --> B["servers and domains"]
    B --> C["ready"]
    B -. "you can notice it in" .-> D[/"Response Metadata"/]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) command and control includes hard-coded domains in the malware chosen to masquerade as legitimate services such as Akamai CDN or Amazon Web Services. |
| [Raspberry Robin](https://attack.mitre.org/software/S1130) | Malware | [Raspberry Robin](https://attack.mitre.org/software/S1130) variants have been delivered via malicious advertising items that, when interacted with, download a malicious archive file containing the initial payload, hosted on services such as Discord. |
| [XLoader](https://attack.mitre.org/software/S1207) | Malware | [XLoader](https://attack.mitre.org/software/S1207) can use hardcoded command and control domain configurations created by the XLoader authors. These are designed to mimic domain registrars and hosting service providers such as Hostinger and Namecheap. |

## What to collect so you can see it

- Response Metadata
- Response Content
- Active DNS
- Passive DNS

## The different ways

- **Domains** (T1583.001): Attackers may acquire domains that can be used during targeting.
- **DNS Server** (T1583.002): Attackers may set up their own Domain Name System (DNS) servers that can be used during targeting.
- **Virtual Private Server** (T1583.003): Attackers may rent Virtual Private Servers (VPSs) that can be used during targeting.
- **Server** (T1583.004): Attackers may buy, lease, rent, or obtain physical servers that can be used during targeting.
- **Botnet** (T1583.005): Attackers may buy, lease, or rent a network of compromised systems that can be used during targeting.
- **Web Services** (T1583.006): Attackers may register for web services that can be used during targeting.
- **Serverless** (T1583.007): Attackers may purchase and configure serverless cloud infrastructure, such as Cloudflare Workers, AWS Lambda functions, or Google Apps Scripts, that can be used during targeting.
- **Malvertising** (T1583.008): Attackers may purchase online advertisements that can be abused to distribute malware to victims.

## Where it has shown up

- [Agrius](https://attack.mitre.org/groups/G1030) typically uses commercial VPN services for anonymizing last-hop traffic to victim networks, such as ProtonVPN.
- [Contagious Interview](https://attack.mitre.org/groups/G1052) has used services such as Astrill VPN.
- [Ember Bear](https://attack.mitre.org/groups/G1003) uses services such as IVPN, SurfShark, and Tor to add anonymization to operations.

## How you would notice

- **PRE:** Monitor for contextual data about an Internet-facing resource gathered from a scan, such as running services or ports that may buy, lease, or rent infrastructure that can be used during targeting. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Command and Control. Once attackers have provisioned infrastructure (ex: a server for use in command and control), internet scans may help proactively discover attacker acquired infrastructure. Consider looking for identifiable patterns such as services listening, certificates in use, SSL/TLS negotiation features, or other response artifacts associated with attacker C2 software. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Command and Control. Monitor for queried domain name system (DNS) registry data that may buy, lease, or rent infrastructure that can be used during targeting. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Command and Control. Monitor for logged domain name system (DNS) data that may buy, lease, or rent infrastructure that can be used during targeting. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Command and Control. Consider use of services that may aid in tracking of newly acquired infrastructure, such as WHOIS databases for domain registration information. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Command and Control.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1583](https://attack.mitre.org/techniques/T1583) |
| **Tactic** | [Resource Development](/docs/security/tactic-resource-development) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Acquire Infrastructure](https://atlas.mitre.org/techniques/AML.T0008), [Domains](https://atlas.mitre.org/techniques/AML.T0008.002), [Serverless](https://atlas.mitre.org/techniques/AML.T0008.004) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
