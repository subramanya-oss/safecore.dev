---
title: Search Threat Vendor Data
subtitle: They mine reports and feeds from security vendors.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:reads
file:vendor reports
list:what you know
:::

## How it works

Threat actors may seek information/indicators from closed or open threat intelligence sources gathered about their own campaigns, as well as those conducted by other attackers that may align with their target industries, capabilities/objectives, or other operational concerns. These reports may include descriptions of behavior, detailed breakdowns of attacks, atomic indicators such as malware hashes or IP addresses, timelines of a group’s activity, and more. Attackers may change their behavior when planning their future operations.

Attackers have been observed replacing atomic indicators mentioned in blog posts in under a week. Attackers have also been seen searching for their own domain names in threat vendor data and then taking them down, likely to avoid seizure or further investigation.

::: details The longer story
This technique is distinct from [Threat Intel Vendors](/docs/security/t1597-search-closed-sources) in that it describes threat actors performing reconnaissance on their own activity, not in search of victim information.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: reads"]) --> B["vendor reports"]
    B --> C["what you know"]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## Where it has shown up

- [Contagious Interview](https://attack.mitre.org/groups/G1052) has registered accounts with Threat Intelligence vendor services to check for reporting associated with their infrastructure and to evaluate new potential infrastructure.
- [UNC3886](https://attack.mitre.org/groups/G1048) has replaced indicators mentioned in open-source threat intelligence publications at times under a week after their release.

## How you would notice

- **PRE:** Much of this activity may have a very high occurrence and associated false positive rate, as well as potentially taking place outside the visibility of the target organization, making detection difficult for defenders.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on designing defenses that are not reliant on atomic indicators.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1681](https://attack.mitre.org/techniques/T1681) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
