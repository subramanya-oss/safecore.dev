---
title: Privilege Escalation
subtitle: The attacker turns limited rights into more powerful ones.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
tag:ordinary user
bug:finds a gap
key:admin rights
:::

## The idea

The attacker is trying to gain higher-level permissions.

Privilege Escalation consists of techniques that attackers use to gain higher-level permissions on a system or network. Attackers can often enter and explore a network with unprivileged access but require elevated permissions to follow through on their objectives. Common approaches are to take advantage of system weaknesses, misconfigurations, and vulnerabilities. Examples of elevated access include:

* SYSTEM/root level

* local administrator

* user account with admin-like access

* user accounts with access to specific system or perform specific function

These techniques often overlap with Persistence techniques, as OS features that let an attacker persist can execute in an elevated context.

## The 13 techniques

| Technique | In plain words |
| --- | --- |
| [Abuse Elevation Control Mechanism](/docs/security/t1548-abuse-elevation-control-mechanism) | They abuse the system's own elevation prompts to get more power. |
| [Access Token Manipulation](/docs/security/t1134-access-token-manipulation) | They borrow another user's access pass to act with their rights. |
| [Account Manipulation](/docs/security/t1098-account-manipulation) | They change an account so they keep access to it. |
| [Boot or Logon Autostart Execution](/docs/security/t1547-boot-or-logon-autostart-execution) | They add their program to the list that starts automatically. |
| [Boot or Logon Initialization Scripts](/docs/security/t1037-boot-or-logon-initialization-scripts) | They add a script that runs whenever the machine starts or someone logs in. |
| [Create or Modify System Process](/docs/security/t1543-create-or-modify-system-process) | They install or change a service so their code keeps running. |
| [Domain or Tenant Policy Modification](/docs/security/t1484-domain-or-tenant-policy-modification) | They change central policy so every machine obeys them. |
| [Escape to Host](/docs/security/t1611-escape-to-host) | They break out of a container onto the host machine. |
| [Event Triggered Execution](/docs/security/t1546-event-triggered-execution) | They rig an everyday event to set off their code. |
| [Exploitation for Privilege Escalation](/docs/security/t1068-exploitation-for-privilege-escalation) | They abuse a software bug to get higher rights. |
| [Process Injection](/docs/security/t1055-process-injection) | They slip their code inside another running program. |
| [Scheduled Task/Job](/docs/security/t1053-scheduled-task-job) | They schedule a task so their code runs later, again and again. |
| [Valid Accounts](/docs/security/t1078-valid-accounts) | They simply sign in with a real account. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
