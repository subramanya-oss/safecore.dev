---
title: Search Open Technical Databases
subtitle: They check public databases such as DNS and certificate records.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:looks up
db:public records
list:your footprint
:::

## How it works

Attackers may search freely available technical databases for information about victims that can be used during targeting. Information about victims may be available in online databases and repositories, such as registrations of domains/certificates as well as public collections of network data/artifacts gathered from traffic and/or scans.

Attackers may search in different open databases depending on what information they seek to gather. Information from these sources may reveal opportunities for other forms of reconnaissance (ex: [Phishing for Information](/docs/security/t1598-phishing-for-information) or [Search Open Websites/Domains](/docs/security/t1593-search-open-websites-domains)), establishing operational resources (ex: [Acquire Infrastructure](/docs/security/t1583-acquire-infrastructure) or [Compromise Infrastructure](/docs/security/t1584-compromise-infrastructure)), and/or initial access (ex: [External Remote Services](/docs/security/t1133-external-remote-services) or [Trusted Relationship](/docs/security/t1199-trusted-relationship)).

## The flow

```mermaid
flowchart TD
    A(["Attacker: looks up"]) --> B["public records"]
    B --> C["your footprint"]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## The different ways

- **DNS/Passive DNS** (T1596.001): Attackers may search DNS data for information about victims that can be used during targeting.
- **WHOIS** (T1596.002): Attackers may search public WHOIS data for information about victims that can be used during targeting.
- **Digital Certificates** (T1596.003): Attackers may search public digital certificate data for information about victims that can be used during targeting.
- **CDNs** (T1596.004): Attackers may search content delivery network (CDN) data about victims that can be used during targeting.
- **Scan Databases** (T1596.005): Attackers may search within public scan databases for information about victims that can be used during targeting.

## Where it has shown up

- [APT28](https://attack.mitre.org/groups/G0007) has used large language models (LLMs) to assist in script development and deployment.
- [Kimsuky](https://attack.mitre.org/groups/G0094) has used LLMs to better understand publicly reported vulnerabilities.

## How you would notice

- **PRE:** Much of this activity may have a very high occurrence and associated false positive rate, as well as potentially taking place outside the visibility of the target organization, making detection difficult for defenders. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on minimizing the amount and sensitivity of data available to external parties.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1596](https://attack.mitre.org/techniques/T1596) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Search Open Technical Databases](https://atlas.mitre.org/techniques/AML.T0000), [Scan Databases](https://atlas.mitre.org/techniques/AML.T0000.003) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
