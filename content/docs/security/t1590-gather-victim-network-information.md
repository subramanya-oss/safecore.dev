---
title: Gather Victim Network Information
subtitle: They learn about your domains, addresses and network layout.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:collects
wifi:your network
list:a map
:::

## How it works

Attackers may gather information about the victim's networks that can be used during targeting. Information about networks may include a variety of details, including administrative data (ex: IP ranges, domain names, etc.) as well as specifics regarding its topology and operations.

Attackers may gather this information in various ways, such as direct collection actions via [Active Scanning](/docs/security/active-scanning) or [Phishing for Information](/docs/security/t1598-phishing-for-information). Information about networks may also be exposed to attackers via online or other accessible data sets (ex: [Search Open Technical Databases](/docs/security/t1596-search-open-technical-databases)). Gathering this information may reveal opportunities for other forms of reconnaissance (ex: [Active Scanning](/docs/security/active-scanning) or [Search Open Websites/Domains](/docs/security/t1593-search-open-websites-domains)), establishing operational resources (ex: [Acquire Infrastructure](/docs/security/t1583-acquire-infrastructure) or [Compromise Infrastructure](/docs/security/t1584-compromise-infrastructure)), and/or initial access (ex: [Trusted Relationship](/docs/security/t1199-trusted-relationship)).

## The flow

```mermaid
flowchart TD
    A(["Attacker: collects"]) --> B["your network"]
    B --> C["a map"]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can gather information about a tenant’s domains using public Microsoft APIs. |

## The different ways

- **Domain Properties** (T1590.001): Attackers may gather information about the victim's network domain(s) that can be used during targeting.
- **DNS** (T1590.002): Attackers may gather information about the victim's DNS that can be used during targeting.
- **Network Trust Dependencies** (T1590.003): Attackers may gather information about the victim's network trust dependencies that can be used during targeting.
- **Network Topology** (T1590.004): Attackers may gather information about the victim's network topology that can be used during targeting.
- **IP Addresses** (T1590.005): Attackers may gather the victim's IP addresses that can be used during targeting.
- **Network Security Appliances** (T1590.006): Attackers may gather information about the victim's network security appliances that can be used during targeting.

## Where it has shown up

- [HAFNIUM](https://attack.mitre.org/groups/G0125) gathered the fully qualified domain names (FQDNs) for targeted Exchange servers in the victim's environment.
- [Indrik Spider](https://attack.mitre.org/groups/G0119) has downloaded tools, such as the Advanced Port Scanner utility and Lansweeper, to conduct internal reconnaissance of the victim network. [Indrik Spider](https://attack.mitre.org/groups/G0119) has also accessed the victim’s VMware VCenter, which had information about host configuration, clusters, etc.
- [Volt Typhoon](https://attack.mitre.org/groups/G1017) has conducted extensive pre-compromise reconnaissance to learn about the target organization’s network.

## How you would notice

- **PRE:** Much of this activity may have a very high occurrence and associated false positive rate, as well as potentially taking place outside the visibility of the target organization, making detection difficult for defenders. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on minimizing the amount and sensitivity of data available to external parties.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1590](https://attack.mitre.org/techniques/T1590) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
