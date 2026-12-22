---
title: Search Victim-Owned Websites
subtitle: They read your own website for useful details.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
eye:reads
globe:your website
list:names and tech
:::

## How it works

Attackers may search websites owned by the victim for information that can be used during targeting. Victim-owned websites may contain a variety of details, including names of departments/divisions, physical locations, and data about key employees such as names, roles, and contact info (ex: [Email Addresses](/docs/security/t1589-gather-victim-identity-information)). These sites may also have details highlighting business operations and relationships.

Attackers may search victim-owned websites to gather actionable information. Information from these sources may reveal opportunities for other forms of reconnaissance (ex: [Phishing for Information](/docs/security/t1598-phishing-for-information) or [Search Open Technical Databases](/docs/security/t1596-search-open-technical-databases)), establishing operational resources (ex: [Establish Accounts](/docs/security/t1585-establish-accounts) or [Compromise Accounts](/docs/security/t1586-compromise-accounts)), and/or initial access (ex: [Trusted Relationship](/docs/security/t1199-trusted-relationship) or [Phishing](/docs/security/t1566-phishing)).

::: details The longer story
In addition to manually browsing the website, attackers may attempt to identify hidden directories or files that could contain additional sensitive information or vulnerable functionality. They may do this through automated activities such as [Wordlist Scanning](/docs/security/active-scanning), as well as by leveraging files such as sitemap.xml and robots.txt.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: reads"]) --> B["your website"]
    B --> C["names and tech"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Application Log Content

## Where it has shown up

- [APT41 DUST](https://attack.mitre.org/campaigns/C0040) involved access of external victim websites for target development.
- During [Cutting Edge](https://attack.mitre.org/campaigns/C0029), threat actors peformed reconnaissance of victims' internal websites via proxied connections.
- [Leviathan](https://attack.mitre.org/groups/G0065) enumerated compromised web application resources to identify additional endpoints and resources linkd to the website for follow-on access during [Leviathan Australian Intrusions](https://attack.mitre.org/campaigns/C0049).

## How you would notice

- **PRE:** Monitor for suspicious network traffic that could be indicative of attacker reconnaissance, such as rapid successions of requests indicative of web crawling and/or large quantities of requests originating from a single source (especially if the source is known to be associated with an attacker). Analyzing web metadata may also reveal artifacts that can be attributed to potentially malicious activity, such as referer or user-agent string HTTP/S fields.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on minimizing the amount and sensitivity of data available to external parties.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1594](https://attack.mitre.org/techniques/T1594) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Search Victim-Owned Websites](https://atlas.mitre.org/techniques/AML.T0003) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
