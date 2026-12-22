---
title: Develop Capabilities
subtitle: They build their own tools and malware.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:builds
bug:custom tool
box:ready
:::

## How it works

Attackers may build capabilities that can be used during targeting. Rather than purchasing, freely downloading, or stealing capabilities, attackers may develop their own capabilities in-house. This is the process of identifying development requirements and building solutions such as malware, exploits, and self-signed certificates. Attackers may develop capabilities to support their operations throughout numerous phases of the attacker lifecycle.

As with legitimate development efforts, different skill sets may be required for developing capabilities. The skills needed may be located in-house, or may need to be contracted out. Use of a contractor may be considered an extension of that attacker's development capabilities, provided the attacker plays a role in shaping requirements and maintains a degree of exclusivity to the capability. Attackers may also employ the use of [Artificial Intelligence](/docs/security/t1588-obtain-capabilities) for development.

## The flow

```mermaid
flowchart TD
    A(["Attacker: builds"]) --> B["custom tool"]
    B --> C["ready"]
    B -. "you can notice it in" .-> D[/"Malware Content"/]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Malware Content
- Malware Metadata
- Response Content

## The different ways

- **Malware** (T1587.001): Attackers may develop malware and malware components that can be used during targeting.
- **Code Signing Certificates** (T1587.002): Attackers may create self-signed code signing certificates that can be used during targeting.
- **Digital Certificates** (T1587.003): Attackers may create self-signed SSL/TLS certificates that can be used during targeting.
- **Exploits** (T1587.004): Attackers may develop exploits that can be used during targeting.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker used and ingested into the LLM a pre-written document that consisted of techniques and procedures to use when set variables and conditions were encountered.
- [Contagious Interview](https://attack.mitre.org/groups/G1052) developed malicious NPM packages for delivery to or retrieval by victims.
- [Kimsuky](https://attack.mitre.org/groups/G0094) created and used a mailing toolkit to use in spearphishing attacks.

## How you would notice

- **PRE:** Consider analyzing malware for features that may be associated with the attacker and/or their developers, such as compiler used, debugging artifacts, or code similarities. Malware repositories can also be used to identify additional samples associated with the attacker and identify development patterns over time. Much of this activity will take place outside the visibility of the target organization, making detection of this behavior difficult. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Defense Evasion or Command and Control. Monitor for contextual data about a malicious payload, such as compilation times, file hashes, as well as watermarks or other identifiable configuration information. Much of this activity will take place outside the visibility of the target organization, making detection of this behavior difficult. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Defense Evasion or Command and Control. Consider use of services that may aid in the tracking of capabilities, such as certificates, in use on sites across the Internet. In some cases it may be possible to pivot on known pieces of information to uncover other attacker infrastructure. Much of this activity will take place outside the visibility of the target organization, making detection of this behavior difficult. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Defense Evasion or Command and Control.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1587](https://attack.mitre.org/techniques/T1587) |
| **Tactic** | [Resource Development](/docs/security/tactic-resource-development) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Develop Capabilities](https://atlas.mitre.org/techniques/AML.T0017), [Malware](https://atlas.mitre.org/techniques/AML.T0017.003) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
