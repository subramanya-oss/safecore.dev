---
title: Scheduled Task/Job
subtitle: They schedule a task so their code runs later, again and again.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
clock:schedules
gear:a task
bug:runs again
:::

## How it works

Attackers may abuse task scheduling functionality to facilitate initial or recurring execution of malicious code. Utilities exist within all major operating systems to schedule programs or scripts to be executed at a specified date and time. A task can also be scheduled on a remote system, provided the proper authentication is met (ex: RPC and file and printer sharing in Windows environments). Scheduling a task on a remote system typically may require being a member of an admin or otherwise privileged group on the remote system.

Attackers may use task scheduling to execute programs at system startup or on a scheduled basis for persistence. These mechanisms can also be abused to run a process under the context of a specified account (such as one with elevated permissions/privileges). Similar to [System Binary Proxy Execution](/docs/security/t1218-system-binary-proxy-execution), attackers have also abused task scheduling to potentially mask one-time execution under a trusted system process.

## The flow

```mermaid
flowchart TD
    A(["Attacker: schedules"]) --> B["a task"]
    B --> C["runs again"]
    B -. "you can notice it in" .-> D[/"Scheduled Job Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) has modules to interact with the Windows task scheduler. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194)'s `New-UserPersistenceOption` Persistence argument can be used to establish via a [Scheduled Task/Job](/docs/security/t1053-scheduled-task-job). |
| [Koadic](https://attack.mitre.org/software/S0250) | Tool | [Koadic](https://attack.mitre.org/software/S0250) has used scheduled tasks to add persistence. |
| [QuasarRAT](https://attack.mitre.org/software/S0262) | Tool | [QuasarRAT](https://attack.mitre.org/software/S0262) contains a .NET wrapper DLL for creating and managing scheduled tasks for maintaining persistence upon reboot. |
| [AsyncRAT](https://attack.mitre.org/software/S1087) | Tool | [AsyncRAT](https://attack.mitre.org/software/S1087) can create a scheduled task to maintain persistence on system start-up. |

## What to collect so you can see it

- Scheduled Job Creation
- Process Creation
- File Modification
- File Creation

## The different ways

- **At** (T1053.002): Attackers may abuse the at utility to perform task scheduling for initial or recurring execution of malicious code.
- **Cron** (T1053.003): Attackers may abuse the cron utility to perform task scheduling for initial or recurring execution of malicious code.
- **Scheduled Task** (T1053.005): Attackers may abuse the Windows Task Scheduler to perform task scheduling for initial or recurring execution of malicious code.
- **Systemd Timers** (T1053.006): Attackers may abuse systemd timers to perform task scheduling for initial or recurring execution of malicious code.
- **Container Orchestration Job** (T1053.007): Attackers may abuse task scheduling functionality provided by container orchestration tools such as Kubernetes to schedule deployment of containers configured to execute malicious code.

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers set FortiGate scheduled tasks to run the attacker generated CLI scripts weekly.
- [Lokibot](https://attack.mitre.org/software/S0447)'s second stage DLL has set a timer using “timeSetEvent” to schedule its next execution.

## How you would notice

- **Windows:** Detects creation or modification of scheduled tasks using schtasks.exe, at.exe, or COM objects followed by execution of outlier processes tied to the scheduled job.
- **Linux:** Detects creation or modification of cron jobs via crontab, /etc/cron.* directories, or systemd timer units with execution by unusual users or non-standard intervals.
- **macOS:** Detects creation or alteration of LaunchAgents or LaunchDaemons with corresponding plist modification followed by execution of associated binaries.

## What helps

- **Audit:** Toolkits like the PowerSploit framework contain PowerUp modules that can be used to explore systems for permission weaknesses in scheduled tasks that could be used to escalate privileges.
- **Operating System Configuration:** Configure settings for scheduled tasks to force tasks to run under the context of the authenticated account instead of allowing them to run as SYSTEM. The associated Registry key is located at `HKLM\SYSTEM\CurrentControlSet\Control\Lsa\SubmitControl`. The setting can be configured through GPO: Computer Configuration > [Policies] > Windows Settings > Security Settings > Local Policies > Security Options: Domain Controller: Allow server operators to schedule tasks, set to disabled.
- **Privileged Account Management:** Configure the Increase Scheduling Priority option to only allow the Administrators group the rights to schedule a priority process. This can be can be configured through GPO: Computer Configuration > [Policies] > Windows Settings > Security Settings > Local Policies > User Rights Assignment: Increase scheduling priority.
- **Restrict File and Directory Permissions:** Restrict access by setting directory and file permissions that are not specific to users or privileged accounts.
- **User Account Management:** Limit privileges of user accounts and remediate Privilege Escalation vectors so only authorized administrators can create scheduled tasks on remote systems.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1053](https://attack.mitre.org/techniques/T1053) |
| **Tactic** | [Execution](/docs/security/tactic-execution), [Persistence](/docs/security/tactic-persistence), [Privilege Escalation](/docs/security/tactic-privilege-escalation) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, User Account Permissions, Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
