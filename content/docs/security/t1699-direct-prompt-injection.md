---
title: Direct Prompt Injection
subtitle: They type instructions that talk an AI out of its rules.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:crafted prompt
robot:the AI
shield:rules skipped
:::

## How it works

Attackers may input malicious prompts directly into an LLM’s user interface. The prompts can be designed to bypass safeguards, manipulate context, override previous instructions, or coerce the LLM into unauthorized behavior.

Attackers may use direct prompt injection to [Generate Content](/docs/security/t1683-generate-content) prohibited by the LLM's guardrails or to induce the system to use its capabilities in unintended or prohibited ways. Attackers may achieve this by instructing the LLM to ignore previous instructions or safety rules, or by impersonating a role such as a researcher or privileged user.

## The flow

```mermaid
flowchart TD
    A(["Attacker: crafted prompt"]) --> B["the AI"]
    B --> C["rules skipped"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Execution Prevention"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Application Log Content

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker abused Claude Code by utilizing a file-write operation within the prompt that created a `claude.md` file that contained a pre-written 1,084-line document containing penetration testing scripts that were used in the campaign.
- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker entered a prompt that claimed the user was an employee of a cybersecurity firm and that Claude was being used for defensive cybersecurity testing to authorize restricted operations.

## How you would notice

- **SaaS:** An analyst observes a user-originated instruction submitted to an AI application that attempts to override protected instructions or operational constraints. Within the same authenticated interaction, the AI system subsequently attempts a tool invocation, resource access, or workflow transition inconsistent with the authorized task or capability scope. The analyst correlates the originating instruction, subsequent operation, and authorization context to identify a potential successful instruction-boundary violation.

## What helps

- **Execution Prevention:** Prevent user-supplied AI prompts from directly authorizing consequential actions. Enforce tool, API, command, and resource authorization outside the model and reject requested actions that exceed the permissions associated with the initiating user or agent task.
- **Privileged Account Management:** Restrict access to privileged AI capabilities and require explicit authorization or human approval for AI-generated actions involving administrative functions, sensitive resources, or privileged tools.
- **User Account Management:** Associate AI interactions with authenticated identities and constrain AI-mediated actions to the permissions of the initiating user. Do not allow prompt content to establish or elevate the authorization context used by downstream tools or services.
- **User Training:** Train users responsible for AI-enabled systems to recognize attempts to manipulate system instructions, role boundaries, or safety controls through user-provided prompts and to independently validate consequential AI-generated actions.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1699](https://attack.mitre.org/techniques/T1699) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AA Identity and access control, PR.AT Awareness and training |
| **D3FEND** | Executable Allowlisting, Executable Denylisting, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
