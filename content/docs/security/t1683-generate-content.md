---
title: Generate Content
subtitle: They produce convincing text, images or audio for the attack.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:creates
robot:AI or tools
mail:believable fake
:::

## How it works

Attackers may create or generate content to support targeting and operations. This content may be used to establish personas, impersonate known individuals or organizations, and support [Social Engineering](/docs/security/t1684-social-engineering), fraud, or influence activities. Written materials, audio, images, video, or other media may be developed and tailored to the target and objective.

Content development may occur prior to or during an operation. Attackers may develop or generate content in-house, source it through third parties, or produce it using AI-assisted tools. Attackers may use AI to research targets, develop pretexts, and better understand the organizations and individuals they intend to target or deceive prior to generating content (i.e., [Query Public AI Services](/docs/security/t1682-query-public-ai-services)); for obtaining access to AI tools used in content generation, see [Artificial Intelligence](/docs/security/t1588-obtain-capabilities).

::: details The longer story
Content may be leveraged in support of techniques such as [Phishing](/docs/security/t1566-phishing), [Phishing for Information](/docs/security/t1598-phishing-for-information), [Social Engineering](/docs/security/t1684-social-engineering), [Financial Theft](/docs/security/t1657-financial-theft), or [Establish Accounts](/docs/security/t1585-establish-accounts). Generated or developed content does not include malicious code or scripts (i.e., [Develop Capabilities](/docs/security/t1587-develop-capabilities) and [Artificial Intelligence](/docs/security/t1588-obtain-capabilities)).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: creates"]) --> B["AI or tools"]
    B --> C["believable fake"]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [BACKUPOSINT v9.0 APEX PREDATOR](https://attack.mitre.org/software/S9045) | Malware | [BACKUPOSINT v9.0 APEX PREDATOR](https://attack.mitre.org/software/S9045) has created a skills file titled `AI LATERAL_SUGGESTIONS.md` that included tables mapped with harvested credentials with potential victim internal servers. |
| [Kali365](https://attack.mitre.org/software/S9044) | Malware | [Kali365](https://attack.mitre.org/software/S9044) has generated tailored branded phishing lures to target victims utilizing a myriad of reputable services and brands that entice users to interact with the content. [Kali365](https://attack.mitre.org/software/S9044) has also been enabled with AI such as Claude Sonnet that evaluates emails and generates tailored responses to facilitate BEC activities. |

## The different ways

- **Written Content** (T1683.001): Attackers may create or tailor written materials to support targeting and malicious operations.
- **Audio-Visual Content** (T1683.002): Attackers may create or manipulate audio, image, and video content to support targeting and malicious operations.

## Where it has shown up

- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker used Claude Code to automatically generate comprehensive documentation throughout the phases of the attack, including discovered services, harvested credentials, sensitive data, exploitation techniques, and complete attack progression.
- [BACKUPOSINT v9.0 APEX PREDATOR](https://attack.mitre.org/software/S9045) has created a skills file titled `AI LATERAL_SUGGESTIONS.md` that included tables mapped with harvested credentials with potential victim internal servers.

## How you would notice

- **PRE:** Much of this takes place outside the visibility of the target organization, making detection difficult for defenders. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on designing defenses that are not reliant on atomic indicators.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1683](https://attack.mitre.org/techniques/T1683) |
| **Tactic** | [Resource Development](/docs/security/tactic-resource-development) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
