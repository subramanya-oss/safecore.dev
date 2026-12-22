---
title: Gather Victim Identity Information
subtitle: They collect names, emails and login details about your people.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:collects
people:your staff
list:identities
:::

## How it works

Attackers may gather information about the victim's identity that can be used during targeting. Information about identities may include a variety of details, including personal data (ex: employee names, email addresses, security question responses, etc.) as well as sensitive details such as credentials or multi-factor authentication (MFA) configurations.

Attackers may gather this information in various ways, such as direct elicitation via [Phishing for Information](/docs/security/t1598-phishing-for-information). Information about users could also be enumerated via other active means (i.e. [Active Scanning](/docs/security/active-scanning)) such as probing and analyzing responses from authentication services that may reveal valid usernames in a system or permitted MFA /methods associated with those usernames. Information about victims may also be exposed to attackers via online or other accessible data sets (ex: [Social Media](/docs/security/t1593-search-open-websites-domains) or [Search Victim-Owned Websites](/docs/security/t1594-search-victim-owned-websites)).

::: details The longer story
Gathering this information may reveal opportunities for other forms of reconnaissance (ex: [Search Open Websites/Domains](/docs/security/t1593-search-open-websites-domains) or [Phishing for Information](/docs/security/t1598-phishing-for-information)), establishing operational resources (ex: [Compromise Accounts](/docs/security/t1586-compromise-accounts)), and/or initial access (ex: [Phishing](/docs/security/t1566-phishing) or [Valid Accounts](/docs/security/t1078-valid-accounts)).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: collects"]) --> B["your staff"]
    B --> C["identities"]
    B -. "you can notice it in" .-> D[/"Network Traffic Content"/]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can check for the existence of user email addresses using public Microsoft APIs. |

## What to collect so you can see it

- Network Traffic Content

## The different ways

- **Credentials** (T1589.001): Attackers may gather credentials that can be used during targeting.
- **Email Addresses** (T1589.002): Attackers may gather email addresses that can be used during targeting.
- **Employee Names** (T1589.003): Attackers may gather employee names that can be used during targeting.

## Where it has shown up

- For [Operation Dream Job](https://attack.mitre.org/campaigns/C0022), [Lazarus Group](https://attack.mitre.org/groups/G0032) conducted extensive reconnaissance research on potential targets.
- During [Operation Wocao](https://attack.mitre.org/campaigns/C0014), threat actors targeted people based on their organizational roles and privileges.
- [APT32](https://attack.mitre.org/groups/G0050) has conducted targeted surveillance against activists and bloggers.

## How you would notice

- **PRE:** Monitor for suspicious network traffic that could be indicative of probing for user information, such as large/iterative quantities of authentication requests originating from a single source (especially if the source is known to be associated with an attacker/botnet). Analyzing web metadata may also reveal artifacts that can be attributed to potentially malicious activity, such as referer or user-agent string HTTP/S fields.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on minimizing the amount and sensitivity of data available to external parties.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1589](https://attack.mitre.org/techniques/T1589) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Gather Victim Identity Information](https://atlas.mitre.org/techniques/AML.T0087) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
