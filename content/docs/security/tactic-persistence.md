---
title: Persistence
subtitle: The attacker arranges to stay, even after a restart or a password change.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:sets it up
power:after a restart
bug:still there
:::

## The idea

The attacker is trying to maintain their foothold.

Persistence consists of techniques that attackers use to keep access to systems across restarts, changed credentials, and other interruptions that could cut off their access. Techniques used for persistence include any access, action, or configuration changes that let them maintain their foothold on systems, such as replacing or hijacking legitimate code or adding startup code.

## The 22 techniques

| Technique | In plain words |
| --- | --- |
| [Account Manipulation](/docs/security/t1098-account-manipulation) | They change an account so they keep access to it. |
| [BITS Jobs](/docs/security/t1197-bits-jobs) | They misuse Windows' background download service to fetch or run things. |
| [Boot or Logon Autostart Execution](/docs/security/t1547-boot-or-logon-autostart-execution) | They add their program to the list that starts automatically. |
| [Boot or Logon Initialization Scripts](/docs/security/t1037-boot-or-logon-initialization-scripts) | They add a script that runs whenever the machine starts or someone logs in. |
| [Cloud Application Integration](/docs/security/t1671-cloud-application-integration) | They add an app to your cloud tenant that keeps access for them. |
| [Compromise Host Software Binary](/docs/security/t1554-compromise-host-software-binary) | They replace a legitimate program with a tampered one. |
| [Create Account](/docs/security/t1136-create-account) | They create a new account to get back in later. |
| [Create or Modify System Process](/docs/security/t1543-create-or-modify-system-process) | They install or change a service so their code keeps running. |
| [Event Triggered Execution](/docs/security/t1546-event-triggered-execution) | They rig an everyday event to set off their code. |
| [Exclusive Control](/docs/security/t1668-exclusive-control) | They block everyone else from what they have taken. |
| [External Remote Services](/docs/security/t1133-external-remote-services) | They come in through your own remote access, such as a VPN. |
| [Implant Internal Image](/docs/security/t1525-implant-internal-image) | They poison a cloud or container image so new machines start infected. |
| [Modify Authentication Process](/docs/security/t1556-modify-authentication-process) | They change the login process to let themselves through. |
| [Modify Registry](/docs/security/t1112-modify-registry) | They edit the Windows Registry to hide, persist or change behaviour. |
| [Office Application Startup](/docs/security/t1137-office-application-startup) | They add something that runs when your office program opens. |
| [Power Settings](/docs/security/t1653-power-settings) | They change power settings so the machine does not sleep or reboot. |
| [Pre-OS Boot](/docs/security/t1542-pre-os-boot) | They hide in code that runs before the operating system. |
| [Scheduled Task/Job](/docs/security/t1053-scheduled-task-job) | They schedule a task so their code runs later, again and again. |
| [Server Software Component](/docs/security/t1505-server-software-component) | They add a backdoor to a server, such as a web shell. |
| [Software Extensions](/docs/security/t1176-software-extensions) | They use a malicious browser or editor extension to stay and spy. |
| [Traffic Signaling](/docs/security/t1205-traffic-signaling) | They hide a door that only opens for a secret knock. |
| [Valid Accounts](/docs/security/t1078-valid-accounts) | They simply sign in with a real account. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
