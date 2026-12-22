---
title: AI-Enabled Exfiltration
subtitle: They get an AI system to carry your data out.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:asks the AI
robot:has your access
cloud:data leaves
:::

## How it works

Attackers may use [Direct Prompt Injection](/docs/security/t1699-direct-prompt-injection), [Indirect Prompt Injection](/docs/security/t1698-indirect-prompt-injection) or other methods to instruct enterprise AI agents to exfiltrate data. When enterprise systems incorporate the use of AI assistants or other AI agents, attackers may abuse these systems to weaponize sanctioned tools available to the agent.

As an AI agent processes queries or ingests data, an injected prompt can cause the agent to use its tool connections in unauthorized or unintended ways. When AI agents are induced to exfiltrate data, other exfiltration techniques likely apply as well to transfer the information out of the network, such as [Exfiltration to Code Repository](/docs/security/t1567-exfiltration-over-web-service) or [Exfiltration Over Web Service](/docs/security/t1567-exfiltration-over-web-service).

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks the AI"]) --> B["has your access"]
    B --> C["data leaves"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Application Isolation and Sandboxing"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Application Log Content
- File Access
- Process Creation
- Script Execution

## How you would notice

- **Windows:** An analyst observes an AI-associated process access data outside $AuthorizedAIDataScope$, followed within $EndpointExfilWindow$ by transfer-capable execution and an outbound connection to a destination outside $AuthorizedAIEndpoints$ from the same process lineage.
- **SaaS:** An analyst observes an AI agent access $ProtectedDataScope$, invoke a tool/API using that information or a derived payload, and the destination service record a successful transfer to a recipient, repository, tenant, domain, or service outside $AuthorizedAIDataFlows$.
- **Linux:** An analyst observes an AI-associated process access data outside $AuthorizedAIDataScope$, followed within $EndpointExfilWindow$ by transfer-capable execution and an outbound connection from the same lineage to a destination outside $AuthorizedAIEndpoints$.

## What helps

- **Application Isolation and Sandboxing:** Ensuring that LLM/AI systems are contained to only within the organizational network with no outside access can contain the exfiltration of sensitive data to within an organizational network.
- **Restrict File and Directory Permissions:** Restrict file permissions to limit the exposure of sensitive data from AI agents.
- **User Training:** Employ user training to include the implications of AI agent use within corporate environments

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1700](https://attack.mitre.org/techniques/T1700) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AA Identity and access control, PR.AT Awareness and training |
| **D3FEND** | Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
