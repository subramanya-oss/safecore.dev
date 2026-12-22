---
title: Indirect Prompt Injection
subtitle: They hide instructions in content an AI will read.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:hidden instruction
robot:your AI reads it
gear:obeys the attacker
:::

## How it works

Attackers may deliver malicious prompts to an LLM indirectly by embedding the prompts in content that the attacker expects may be processed by an LLM. These prompts can be included in web pages, documents, emails, tickets, code, or other sources that an agent, copilot, or other AI system may retrieve and process. When an LLM processes this content, the embedded instructions may cause the system to perform unintended behaviors.

Attackers may use indirect prompt injection to [Impair Autonomous Defenses](/docs/security/t1685-disable-or-modify-tools), and for unauthorized execution of any capabilities available to the LLM.

## The flow

```mermaid
flowchart TD
    A(["Attacker: hidden instruction"]) --> B["your AI reads it"]
    B --> C["obeys the attacker"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Execution Prevention"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Application Log Content

## How you would notice

- **SaaS:** An analyst observes an AI application retrieve or ingest lower-trust content containing instructions that attempt to redirect the application's behavior. Within the same agent execution context, the AI system subsequently attempts a tool invocation, resource access, or workflow transition outside the actions authorized for the original task or retrieved resource. The analyst correlates content provenance, instruction evidence, subsequent operation, and authorization context to identify potential promotion of untrusted content into operational authority.

## What helps

- **Execution Prevention:** Prevent instructions contained in retrieved or externally supplied content from independently authorizing consequential agent actions. Require tool/API requests derived from external content to satisfy authorization and policy controls independent of the model-generated decision.
- **Network Segmentation:** Restrict network resources and external destinations accessible to AI agents that process untrusted content. Limit outbound communication and access to unrelated internal services to reduce exfiltration and lateral effects following successful injection.
- **Privileged Account Management:** Prevent AI agents processing untrusted or externally controlled content from automatically exercising privileged permissions. Require additional authorization for sensitive operations derived from retrieved content.
- **Restrict File and Directory Permissions:** Restrict AI agents to files, directories, repositories, and content stores required for their approved workflows. Limit write access separately from read access where possible to reduce the actions available following successful indirect prompt injection.
- **User Account Management:** Use dedicated identities for AI agents and restrict their permissions to the minimum resources and actions required by the approved workflow. Do not allow retrieved content to change the authorization context associated with the agent.
- **User Training:** Train users and administrators to treat content processed by AI agents as potentially adversarial and to require independent validation before approving sensitive actions proposed as a result of externally sourced content.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1698](https://attack.mitre.org/techniques/T1698) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.IR Infrastructure resilience, PR.AA Identity and access control, PR.AT Awareness and training |
| **D3FEND** | Executable Allowlisting, Executable Denylisting, Network Isolation, User Account Permissions, Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
