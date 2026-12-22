---
title: Gather Victim Host Information
subtitle: They learn what computers and software you use.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:collects
laptop:your devices
list:their weak points
:::

## How it works

Attackers may gather information about the victim's hosts that can be used during targeting. Information about hosts may include a variety of details, including administrative data (ex: name, assigned IP, functionality, etc.) as well as specifics regarding its configuration (ex: operating system, language, etc.).

Attackers may gather this information in various ways, such as direct collection actions via [Active Scanning](/docs/security/active-scanning) or [Phishing for Information](/docs/security/t1598-phishing-for-information). Attackers may also compromise sites then include malicious content designed to collect host information from visitors. Information about hosts may also be exposed to attackers via online or other accessible data sets (ex: [Social Media](/docs/security/t1593-search-open-websites-domains) or [Search Victim-Owned Websites](/docs/security/t1594-search-victim-owned-websites)). Gathering this information may reveal opportunities for other forms of reconnaissance (ex: [Search Open Websites/Domains](/docs/security/t1593-search-open-websites-domains) or [Search Open Technical Databases](/docs/security/t1596-search-open-technical-databases)), establishing operational resources (ex: [Develop Capabilities](/docs/security/t1587-develop-capabilities) or [Obtain Capabilities](/docs/security/t1588-obtain-capabilities)), and/or initial access (ex: [Supply Chain Compromise](/docs/security/t1195-supply-chain-compromise) or [External Remote Services](/docs/security/t1133-external-remote-services)).

::: details The longer story
Attackers may also gather victim host information via User-Agent HTTP headers, which are sent to a server to identify the application, operating system, vendor, and/or version of the requesting user agent. This can be used to inform the attacker’s follow-on action. For example, attackers may check user agents for the requesting operating system, then only serve malware for target operating systems while ignoring others.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: collects"]) --> B["your devices"]
    B --> C["their weak points"]
    B -. "you can notice it in" .-> D[/"Response Content"/]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Response Content

## The different ways

- **Hardware** (T1592.001): Attackers may gather information about the victim's host hardware that can be used during targeting.
- **Software** (T1592.002): Attackers may gather information about the victim's host software that can be used during targeting.
- **Firmware** (T1592.003): Attackers may gather information about the victim's host firmware that can be used during targeting.
- **Client Configurations** (T1592.004): Attackers may gather information about the victim's client configurations that can be used during targeting.

## Where it has shown up

- [Volt Typhoon](https://attack.mitre.org/groups/G1017) has conducted pre-compromise reconnaissance for victim host information.

## How you would notice

- **PRE:** Internet scanners may be used to look for patterns associated with malicious content designed to collect host information from visitors. Much of this activity may have a very high occurrence and associated false positive rate, as well as potentially taking place outside the visibility of the target organization, making detection difficult for defenders. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on minimizing the amount and sensitivity of data available to external parties.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1592](https://attack.mitre.org/techniques/T1592) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
