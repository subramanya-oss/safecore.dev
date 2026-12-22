---
title: Delay Execution
subtitle: They wait before acting, so short checks miss them.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:sits still
clock:waits
flame:then acts
:::

## How it works

Attackers may employ various time-based methods to evade detection and analysis. These techniques often exploit system clocks, delays, or timing mechanisms to obscure malicious activity, blend in with benign activity, and avoid scrutiny. Attackers can perform this behavior within virtualization/sandbox environments or natively on host systems.

Attackers may use programmatic `sleep` commands or native system scheduling functionality, for example [Scheduled Task/Job](/docs/security/t1053-scheduled-task-job). Benign commands or other operations may also be used to delay malware execution or ensure prior commands have had time to execute properly. Loops or otherwise needless repetitions of commands, such as `ping`, may be used to delay malware execution and potentially exceed time thresholds of automated analysis environments. Another variation, commonly referred to as API hammering, involves making various calls to Native API functions to delay execution (while also potentially overloading analysis environments with junk data).

## The flow

```mermaid
flowchart TD
    A(["Attacker: sits still"]) --> B["waits"]
    B --> C["then acts"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | [Vidar](https://attack.mitre.org/software/S9050) has waited for six seconds using the command `timeout /t 6`. |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) has the ability to delay execution. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) has leveraged a persistence script that will sleep for five minutes before additional execution. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has the functionality to delay for a specified number of minutes before file encryption. |
| [TONESHELL](https://attack.mitre.org/software/S1239) | Malware | [TONESHELL](https://attack.mitre.org/software/S1239) has the ability to pause operations for a specified duration prior to follow-on execution of activities. |

## What to collect so you can see it

- Process Creation
- Module Load
- Script Execution

## Where it has shown up

- During the [3CX Supply Chain Attack](https://attack.mitre.org/campaigns/C0057), [AppleJeus](https://attack.mitre.org/groups/G1049)'s software generates a randomly selected date that is between 1-4 weeks in the future. This timestamp is then checked against the current time of the compromised machine, and the malware will sleep until that time is encountered.
- [APT38](https://attack.mitre.org/groups/G0082) has delayed C2 beaconing to longer intervals on network failures.
- [Kimsuky](https://attack.mitre.org/groups/G0094) has used the Sleep function to ensure execution of scripts.

## How you would notice

- **Windows:** Correlated use of sleep/delay mechanisms (e.g., kernel32!Sleep, NTDLL APIs) in short-lived processes, combined with parent processes invoking suspicious scripts (e.g., wscript, powershell) with minimal user interaction.
- **Linux:** Shell scripts or binaries invoking repeated 'sleep', 'ping', or low-level syscalls (e.g., nanosleep) in short-lived execution chains with no user or system interaction. Frequently seen in malicious cron jobs or payload stagers.
- **macOS:** Execution of AppleScript, bash, or launchd jobs that invoke delay functions (e.g., sleep, delay in AppleScript) with limited parent interaction and staged follow-on commands.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1678](https://attack.mitre.org/techniques/T1678) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
