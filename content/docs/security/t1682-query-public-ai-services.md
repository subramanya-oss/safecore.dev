---
title: Query Public AI Services
subtitle: They ask public AI tools about their target.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:asks
robot:public AI
list:answers
:::

## How it works

Attackers may query publicly accessible artificial intelligence (AI) services, such as large language models (LLMs), to support targeting and operations. In addition to searching websites or databases directly (i.e., [Search Open Websites/Domains](/docs/security/t1593-search-open-websites-domains)), attackers may use AI services to synthesize, aggregate, and analyze publicly available information at scale. This may include identifying individuals or organizations to target, researching organizational structures and personnel, identifying technologies used by target organizations, researching business relationships to develop plausible pretexts for [Social Engineering](/docs/security/t1684-social-engineering) approaches, identifying contact information for use in [Phishing](/docs/security/t1566-phishing) or [Phishing for Information](/docs/security/t1598-phishing-for-information), or gathering derogatory or sensitive information about individuals that may be used for extortion or coercion.

Information gathered through AI services may be leveraged for other behaviors, such as establishing operational resources (i.e., [Generate Content](/docs/security/t1683-generate-content) or [Establish Accounts](/docs/security/t1585-establish-accounts)). For obtaining access to AI tools and services, see [Artificial Intelligence](/docs/security/t1588-obtain-capabilities).

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["public AI"]
    B --> C["answers"]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker used Anthropic’s Claude Code and OpenAI’s GPT-4.1 AI to conduct operations.
- APT42 has leveraged LLMs to search for official emails to build target lists, and conduct reconnaissance on potential business partners.
- [Kimsuky](https://attack.mitre.org/groups/G0094) has used LLMs to identify think tanks, government organizations, and experts to inform targeting for spearphishing campaigns.

## How you would notice

- **PRE:** Much of this takes place outside the visibility of the target organization, making detection difficult for defenders. Detection efforts may be focused on related stages of the attacker lifecycle, such as during Initial Access.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls. Efforts should focus on designing defenses that are not reliant on atomic indicators.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1682](https://attack.mitre.org/techniques/T1682) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
