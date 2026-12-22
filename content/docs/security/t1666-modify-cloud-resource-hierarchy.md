---
title: Modify Cloud Resource Hierarchy
subtitle: They rearrange your cloud accounts to escape your controls.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:moves
cloud:your accounts
shield:rules no longer apply
:::

## How it works

Attackers may attempt to modify hierarchical structures in infrastructure-as-a-service (IaaS) environments to evade defenses.

IaaS environments often group resources into a hierarchy, enabling improved resource management and application of policies to relevant groups. Hierarchical structures differ among cloud providers. For example, in AWS environments, multiple accounts can be grouped under a single organization, while in Azure environments, multiple subscriptions can be grouped under a single management group.

::: details The longer story
Attackers may add, delete, or otherwise modify resource groups within an IaaS hierarchy. For example, in Azure environments, an attacker who has gained access to a Global Administrator account may create new subscriptions in which to deploy resources. They may also engage in subscription hijacking by transferring an existing pay-as-you-go subscription from a victim tenant to an attacker-controlled tenant. This will allow the attacker to use the victim’s compute resources without generating logs on the victim tenant.

In AWS environments, attackers with appropriate permissions in a given account may call the `LeaveOrganization` API, causing the account to be severed from the AWS Organization to which it was tied and removing any Service Control Policies, guardrails, or restrictions imposed upon it by its former Organization. Alternatively, attackers may call the `CreateAccount` API to create a new account within an AWS Organization. This account will use the same payment methods registered to the payment account but may not be subject to existing detections or Service Control Policies.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: moves"]) --> B["your accounts"]
    B --> C["rules no longer apply"]
    B -. "you can notice it in" .-> D[/"Cloud Service Modification"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Cloud Service Modification

## How you would notice

- **IaaS:** Monitor for unauthorized or unusual modifications to cloud resource hierarchies such as AWS Organizations or Azure Management Groups. Defenders may observe anomalous calls to APIs like `LeaveOrganization`, `CreateAccount`, `MoveAccount`, or Azure subscription transfers. Correlate account activity with administrative role assignments, tenant transfers, or new subscription creation that deviates from organizational baselines. Multi-event correlation should track role elevation followed by hierarchy modifications within a short time window.

## What helps

- **Audit:** Periodically audit resource groups in the cloud management console to ensure that only expected items exist, especially close to the top of the hierarchy (e.g., AWS accounts and Azure subscriptions). Typically, top-level accounts (such as the AWS management account) should not contain any workloads or resources.
- **Software Configuration:** In Azure environments, consider setting a policy to block subscription transfers. In AWS environments, consider using Service Control Policies to prevent the use of the `LeaveOrganization` API call.
- **User Account Management:** Limit permissions to add, delete, or modify resource groups to only those required.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1666](https://attack.mitre.org/techniques/T1666) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
