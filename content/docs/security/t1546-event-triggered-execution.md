---
title: Event Triggered Execution
subtitle: They rig an everyday event to set off their code.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:sets a trap
bell:an event happens
bug:code runs
:::

## How it works

Attackers may establish persistence and/or elevate privileges using system mechanisms that trigger execution based on specific events. Various operating systems have means to monitor and subscribe to events such as logons or other user activity such as running specific applications/binaries. Cloud environments may also support various functions and services that monitor and can be invoked in response to specific cloud events.

Attackers may abuse these mechanisms as a means of maintaining persistent access to a victim via repeatedly executing malicious code. After gaining access to a victim system, attackers may create/modify event triggers to point to malicious content that will be executed whenever the event trigger is invoked.

::: details The longer story
Since the execution can be proxied by an account with higher permissions, such as SYSTEM or service accounts, an attacker may be able to abuse these triggered execution mechanisms to escalate their privileges.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: sets a trap"]) --> B["an event happens"]
    B --> C["code runs"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
    A -. "you can limit it with" .-> E{{"Privileged Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use WMI debugging to remotely replace binaries like sethc.exe, Utilman.exe, and Magnify.exe with cmd.exe. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can create a WMI Event to execute a payload for persistence. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) has the ability to persist on a system using WMI events. |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can set up S3 bucket notifications to trigger a malicious Lambda function when a CloudFormation template is uploaded to the bucket. It can also create Lambda functions that trigger upon the creation of users, roles, and groups. |
| [PcShare](https://attack.mitre.org/software/S1050) | Tool | [PcShare](https://attack.mitre.org/software/S1050) has created the `HKCU\\Software\\Classes\\CLSID\\{42aedc87-2188-41fd-b9a3-0c966feabec1}\\InprocServer32` Registry key for persistence. |

## What to collect so you can see it

- Command Execution
- Scheduled Job Creation
- Process Creation
- Cloud Service Modification

## The different ways

- **Change Default File Association** (T1546.001): Attackers may establish persistence by executing malicious content triggered by a file type association.
- **Screensaver** (T1546.002): Attackers may establish persistence by executing malicious content triggered by user inactivity.
- **Windows Management Instrumentation Event Subscription** (T1546.003): Attackers may establish persistence and elevate privileges by executing malicious content triggered by a Windows Management Instrumentation (WMI) event subscription.
- **Unix Shell Configuration Modification** (T1546.004): Attackers may establish persistence through executing malicious commands triggered by a user’s shell.
- **Trap** (T1546.005): Attackers may establish persistence by executing malicious content triggered by an interrupt signal.
- **LC_LOAD_DYLIB Addition** (T1546.006): Attackers may establish persistence by executing malicious content triggered by the execution of tainted binaries.
- **Netsh Helper DLL** (T1546.007): Attackers may establish persistence by executing malicious content triggered by Netsh Helper DLLs.
- **Accessibility Features** (T1546.008): Attackers may establish persistence and/or elevate privileges by executing malicious content triggered by accessibility features.
- **AppCert DLLs** (T1546.009): Attackers may establish persistence and/or elevate privileges by executing malicious content triggered by AppCert DLLs loaded into processes.
- **AppInit DLLs** (T1546.010): Attackers may establish persistence and/or elevate privileges by executing malicious content triggered by AppInit DLLs loaded into processes.
- **Application Shimming** (T1546.011): Attackers may establish persistence and/or elevate privileges by executing malicious content triggered by application shims.
- **Image File Execution Options Injection** (T1546.012): Attackers may establish persistence and/or elevate privileges by executing malicious content triggered by Image File Execution Options (IFEO) debuggers.
- **PowerShell Profile** (T1546.013): Attackers may gain persistence and elevate privileges by executing malicious content triggered by PowerShell profiles.
- **Emond** (T1546.014): Attackers may gain persistence and elevate privileges by executing malicious content triggered by the Event Monitor Daemon (emond).
- **Component Object Model Hijacking** (T1546.015): Attackers may establish persistence by executing malicious content triggered by hijacked references to Component Object Model (COM) objects.
- **Installer Packages** (T1546.016): Attackers may establish persistence and elevate privileges by using an installer to trigger the execution of malicious content.
- **Udev Rules** (T1546.017): Attackers may maintain persistence through executing malicious content triggered using udev rules.
- **Python Startup Hooks** (T1546.018): Attackers may achieve persistence by leveraging Python’s startup mechanisms, including path configuration (.pth) files and the sitecustomize.py or usercustomize.py modules.

## Where it has shown up

- [KV Botnet Activity](https://attack.mitre.org/campaigns/C0035) involves managing events on victim systems via `libevent` to execute a callback function when any running process contains the following references in their path without also having a reference to `bioset`: busybox, wget, curl, tftp, telnetd, or lua. If the `bioset` string is not found, the related process is terminated.
- [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has modified settings and configuration files of AI coding agents and other coding applications to create event triggered executions through creating hooks and runOn conditions.
- [Pacu](https://attack.mitre.org/software/S1091) can set up S3 bucket notifications to trigger a malicious Lambda function when a CloudFormation template is uploaded to the bucket. It can also create Lambda functions that trigger upon the creation of users, roles, and groups.

## How you would notice

- **Windows:** Correlates unexpected modifications to WMI event filters, scheduled task triggers, or registry autorun keys with subsequent execution of non-standard binaries by SYSTEM-level processes.
- **Linux:** Detects inotify or auditd configuration changes that monitor system files coupled with execution of script interpreters or binaries by cron or systemd timers.
- **macOS:** Correlates launchd plist modifications with subsequent unauthorized script execution or anomalous parent-child process trees involving user agents.

## What helps

- **Privileged Account Management:** Manage the creation, modification, use, and permissions associated to privileged accounts, including SYSTEM and root.
- **Update Software:** Perform regular software updates to mitigate exploitation risk.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1546](https://attack.mitre.org/techniques/T1546) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence), [Privilege Escalation](/docs/security/tactic-privilege-escalation) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.PS Platform security |
| **D3FEND** | User Account Permissions, Software Update |
| **ATLAS** | [Event Triggered Execution](https://atlas.mitre.org/techniques/AML.T0142) |
| **Platforms** | Linux, macOS, Windows, SaaS, IaaS, Office Suite |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
