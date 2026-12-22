---
title: Execution
subtitle: The attacker makes their code run on a system.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:delivers code
gear:it runs
bug:now active
:::

## The idea

The attacker is trying to run malicious code or instructions on a system.

Execution consists of techniques that result in attacker-controlled code running on a local or remote system. Techniques that run malicious code are often paired with techniques from all other tactics to achieve broader goals, like exploring a network or stealing data. For example, an attacker might use a remote access tool to run a PowerShell script that does Remote System Discovery.

## The 22 techniques

| Technique | In plain words |
| --- | --- |
| [BITS Jobs](/docs/security/t1197-bits-jobs) | They misuse Windows' background download service to fetch or run things. |
| [Cloud Administration Command](/docs/security/t1651-cloud-administration-command) | They use cloud management features to run commands on your machines. |
| [Command and Scripting Interpreter](/docs/security/t1059-command-and-scripting-interpreter) | They use a command line or scripting language to give orders. |
| [Container Administration Command](/docs/security/t1609-container-administration-command) | They run commands through the container management service. |
| [Deploy Container](/docs/security/t1610-deploy-container) | They start a container of their own on your platform. |
| [Direct Prompt Injection](/docs/security/t1699-direct-prompt-injection) | They type instructions that talk an AI out of its rules. |
| [ESXi Administration Command](/docs/security/t1675-esxi-administration-command) | They use ESXi's management tools to control virtual machines. |
| [Exploitation for Client Execution](/docs/security/t1203-exploitation-for-client-execution) | They send something that exploits a flaw in an app you use. |
| [Hijack Execution Flow](/docs/security/t1574-hijack-execution-flow) | They make a normal program load their code instead of the real one. |
| [Indirect Prompt Injection](/docs/security/t1698-indirect-prompt-injection) | They hide instructions in content an AI will read. |
| [Input Injection](/docs/security/t1674-input-injection) | They fake keyboard or mouse input. |
| [Inter-Process Communication](/docs/security/t1559-inter-process-communication) | They use the channels programs use to talk, to run code. |
| [Native API](/docs/security/t1106-native-api) | They call the operating system's internal functions directly. |
| [Poisoned Pipeline Execution](/docs/security/t1677-poisoned-pipeline-execution) | They tamper with your build pipeline so it runs their code. |
| [Scheduled Task/Job](/docs/security/t1053-scheduled-task-job) | They schedule a task so their code runs later, again and again. |
| [Serverless Execution](/docs/security/t1648-serverless-execution) | They run code in your serverless functions. |
| [Shared Modules](/docs/security/t1129-shared-modules) | They make a program load their shared library. |
| [Software Deployment Tools](/docs/security/t1072-software-deployment-tools) | They misuse the tool IT uses to install software everywhere. |
| [System Services](/docs/security/t1569-system-services) | They run code through the system's service manager. |
| [Trusted Developer Utilities Proxy Execution](/docs/security/t1127-trusted-developer-utilities-proxy-execution) | They run their code through a trusted developer tool. |
| [User Execution](/docs/security/t1204-user-execution) | They persuade you to run it yourself. |
| [Windows Management Instrumentation](/docs/security/t1047-windows-management-instrumentation) | They use Windows' own management tool to run commands. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
