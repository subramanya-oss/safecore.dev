---
title: Serverless Execution
subtitle: They run code in your serverless functions.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:their code
cloud:your functions
money:on your bill
:::

## How it works

Attackers may abuse serverless computing, integration, and automation services to execute arbitrary code in cloud environments. Many cloud providers offer a variety of serverless resources, including compute engines, application integration services, and web servers.

Attackers may abuse these resources in various ways as a means of executing arbitrary commands. For example, attackers may use serverless functions to execute malicious code, such as crypto-mining malware (i.e. [Resource Hijacking](/docs/security/t1496-resource-hijacking)). Attackers may also create functions that enable further compromise of the cloud environment. For example, an attacker may use the `IAM:PassRole` permission in AWS or the `iam.serviceAccounts.actAs` permission in Google Cloud to add [Additional Cloud Roles](/docs/security/t1098-account-manipulation) to a serverless cloud function, which may then be able to perform actions the original user cannot.

::: details The longer story
Serverless functions can also be invoked in response to cloud events (i.e. [Event Triggered Execution](/docs/security/t1546-event-triggered-execution)), potentially enabling persistent execution over time. For example, in AWS environments, an attacker may create a Lambda function that automatically adds [Additional Cloud Credentials](/docs/security/t1098-account-manipulation) to a user and a corresponding CloudWatch events rule that invokes that function whenever a new user is created. This is also possible in many cloud-based office application suites. For example, in Microsoft 365 environments, an attacker may create a Power Automate workflow that forwards all emails a user receives or creates anonymous sharing links whenever a user is granted access to a document in SharePoint. In Google Workspace environments, they may instead create an Apps Script that exfiltrates a user's data when they open a file.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: their code"]) --> B["your functions"]
    B --> C["on your bill"]
    B -. "you can notice it in" .-> D[/"Cloud Service Modification"/]
    A -. "you can limit it with" .-> E{{"Account Use Policies"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can create malicious Lambda functions. |

## What to collect so you can see it

- Cloud Service Modification
- Application Log Content

## Where it has shown up

- [Pacu](https://attack.mitre.org/software/S1091) can create malicious Lambda functions.

## How you would notice

- **IaaS:** Correlate creation or modification of serverless functions (e.g., AWS Lambda, GCP Cloud Functions, Azure Functions) with anomalous IAM role assignments or permissions escalation events. Detect subsequent executions of newly created functions that perform unexpected actions such as spawning outbound network connections, accessing sensitive resources, or creating additional credentials.
- **Office Suite:** Monitor for creation of new Power Automate flows or equivalent automation scripts that trigger on user or file events. Detect anomalous actions performed by these automations, such as email forwarding, anonymous link creation, or unexpected API calls to external endpoints.
- **SaaS:** Track creation or update of SaaS automation scripts (e.g., Google Workspace Apps Script). Detect when these scripts are bound to user events such as file opens or account modifications, and correlate with subsequent abnormal API calls that exfiltrate or modify user data.

## What helps

- **Account Use Policies:** Where possible, consider restricting access to and use of serverless functions. For examples, conditional access policies can be applied to users attempting to create workflows in Microsoft Power Automate. Google Apps Scripts that use OAuth can be limited by restricting access to high-risk OAuth scopes.
- **User Account Management:** Remove permissions to create, modify, or run serverless resources from users that do not explicitly require them.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1648](https://attack.mitre.org/techniques/T1648) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | SaaS, IaaS, Office Suite |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
