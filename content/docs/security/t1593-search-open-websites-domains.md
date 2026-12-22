---
title: Search Open Websites/Domains
subtitle: They search public sites and social media about you.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:searches
globe:public web
list:clues
:::

## How it works

Attackers may search freely available websites and/or domains for information about victims that can be used during targeting. Information about victims may be available in various online sites, such as social media, news sites, or those hosting information about business operations such as hiring or requested/rewarded contracts.

Attackers may search in different online sites depending on what information they seek to gather. Information from these sources may reveal opportunities for other forms of reconnaissance (ex: [Phishing for Information](/docs/security/t1598-phishing-for-information) or [Search Open Technical Databases](/docs/security/t1596-search-open-technical-databases)), establishing operational resources (ex: [Establish Accounts](/docs/security/t1585-establish-accounts) or [Compromise Accounts](/docs/security/t1586-compromise-accounts)), and/or initial access (ex: [External Remote Services](/docs/security/t1133-external-remote-services) or [Phishing](/docs/security/t1566-phishing)).

## The flow

```mermaid
flowchart TD
    A(["Attacker: searches"]) --> B["public web"]
    B --> C["clues"]
    A -. "you can limit it with" .-> E{{"Application Developer Guidance"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Shai-Hulud](https://attack.mitre.org/software/S9008) | Malware | [Shai-Hulud](https://attack.mitre.org/software/S9008) has the ability to search open sites and code repositories for compromised credentials. [Shai-Hulud](https://attack.mitre.org/software/S9008) has discovered packages associated with compromised accounts.  [Shai-Hulud](https://attack.mitre.org/software/S9008) has also searched code repositories for other compromised repositories that include predefined parameters or markers to include “Second Coming” combined with an 18-character alphanumeric string. |

## The different ways

- **Social Media** (T1593.001): Attackers may search social media for information about victims that can be used during targeting.
- **Search Engines** (T1593.002): Attackers may use search engines to collect information about victims that can be used during targeting.
- **Code Repositories** (T1593.003): Attackers may search public code repositories for information about victims that can be used during targeting.

## Where it has shown up

- [APT-C-36](https://attack.mitre.org/groups/G0099) has gathered information on Colombian financial institutions, including Bancolombia, BBVA, Banco Caja Social, and Davivienda to craft phishing pages.
- [Contagious Interview](https://attack.mitre.org/groups/G1052) has used open-source indicator of compromise repositories to determine their exposure to include VirusTotal, and MalTrail.
- [Mustang Panda](https://attack.mitre.org/groups/G0129) has used open-source research to identify information about victims to use in targeting to include creating weaponized phishing lures and attachments.

## How you would notice

- **PRE:** Much of this activity may have a very high occurrence and associated false positive rate, as well as potentially taking place outside the visibility of the target organization, making detection difficult for defenders. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access.

## What helps

- **Application Developer Guidance:** Application developers uploading to public code repositories should be careful to avoid publishing sensitive information such as credentials and API keys.
- **Audit:** Scan public code repositories for exposed credentials or other sensitive information before making commits. Ensure that any leaked credentials are removed from the commit history, not just the current latest version of the code.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1593](https://attack.mitre.org/techniques/T1593) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | PR.PS Platform security, DE.CM Continuous monitoring |
| **D3FEND** | Platform Monitoring |
| **ATLAS** | [Search Open Websites/Domains](https://atlas.mitre.org/techniques/AML.T0095), [Code Repositories](https://atlas.mitre.org/techniques/AML.T0095.000) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
