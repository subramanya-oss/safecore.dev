---
title: Gather Victim Org Information
subtitle: They learn how your organisation works and who does what.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:reads
people:your company
list:org chart
:::

## How it works

Attackers may gather information about the victim's organization that can be used during targeting. Information about an organization may include a variety of details, including the names of divisions/departments, specifics of business operations, as well as the roles and responsibilities of key employees.

Attackers may gather this information in various ways, such as direct elicitation via [Phishing for Information](/docs/security/t1598-phishing-for-information). Information about an organization may also be exposed to attackers via online or other accessible data sets (ex: [Social Media](/docs/security/t1593-search-open-websites-domains) or [Search Victim-Owned Websites](/docs/security/t1594-search-victim-owned-websites)). Gathering this information may reveal opportunities for other forms of reconnaissance (ex: [Phishing for Information](/docs/security/t1598-phishing-for-information) or [Search Open Websites/Domains](/docs/security/t1593-search-open-websites-domains)), establishing operational resources (ex: [Establish Accounts](/docs/security/t1585-establish-accounts) or [Compromise Accounts](/docs/security/t1586-compromise-accounts)), and/or initial access (ex: [Phishing](/docs/security/t1566-phishing) or [Trusted Relationship](/docs/security/t1199-trusted-relationship)).

## The flow

```mermaid
flowchart TD
    A(["Attacker: reads"]) --> B["your company"]
    B --> C["org chart"]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## The different ways

- **Determine Physical Locations** (T1591.001): Attackers may gather the victim's physical location(s) that can be used during targeting.
- **Business Relationships** (T1591.002): Attackers may gather information about the victim's business relationships that can be used during targeting.
- **Identify Business Tempo** (T1591.003): Attackers may gather information about the victim's business tempo that can be used during targeting.
- **Identify Roles** (T1591.004): Attackers may gather information about identities and roles within the victim organization that can be used during targeting.

## Where it has shown up

- During [Operation Digital Eye](https://attack.mitre.org/campaigns/C0061), threat actors concealed malicious activity by using terms that aligned with the technological context of the targeted organization.
- For [Operation Dream Job](https://attack.mitre.org/campaigns/C0022), [Lazarus Group](https://attack.mitre.org/groups/G0032) gathered victim organization information to identify specific targets.
- [APT28](https://attack.mitre.org/groups/G0007) has used large language models (LLMs) to gather information about satellite capabilities.

## How you would notice

- **PRE:** Much of this activity may have a very high occurrence and associated false positive rate, as well as potentially taking place outside the visibility of the target organization, making detection difficult for defenders. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on minimizing the amount and sensitivity of data available to external parties.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1591](https://attack.mitre.org/techniques/T1591) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
