---
title: Log Enumeration
subtitle: They read your logs to learn how you work and what you see.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:reads
list:logs
eye:learns your defences
:::

## How it works

Attackers may enumerate system and service logs to find useful data. These logs may highlight various types of valuable insights for an attacker, such as user authentication records ([Account Discovery](/docs/security/t1087-account-discovery)), security or vulnerable software ([Software Discovery](/docs/security/t1518-software-discovery)), or hosts within a compromised network ([Remote System Discovery](/docs/security/t1018-remote-system-discovery)).

Host binaries may be leveraged to collect system logs. Examples include using `wevtutil.exe` or [PowerShell](/docs/security/t1059-command-and-scripting-interpreter) on Windows to access and/or export security event information. In cloud environments, attackers may use utilities such as the Azure VM Agent’s `CollectGuestLogs.exe` to collect security logs from cloud hosted infrastructure.

::: details The longer story
Attackers may also target centralized logging infrastructure such as SIEMs. Logs may also be bulk exported and sent to attacker-controlled infrastructure for offline analysis.

In addition to gaining a better understanding of the environment, attackers may also monitor logs in real time to track incident response procedures. This may allow them to adjust their techniques to maintain persistence or evade defenses.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: reads"]) --> B["logs"]
    B --> C["learns your defences"]
    B -. "you can notice it in" .-> D[/"File Access"/]
    A -. "you can limit it with" .-> E{{"User Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can collect CloudTrail event histories and CloudWatch logs. |
| [DUSTTRAP](https://attack.mitre.org/software/S1159) | Malware | [DUSTTRAP](https://attack.mitre.org/software/S1159) can identify infected system log information. |
| [BeaverTail](https://attack.mitre.org/software/S1246) | Malware | [BeaverTail](https://attack.mitre.org/software/S1246) has identified .ldb and .log files stored in browser extension directories for collection and exfiltration. |
| [Akira _v2](https://attack.mitre.org/software/S1194) | Malware | [Akira _v2](https://attack.mitre.org/software/S1194) can enumerate the trace, debug, error, info, and warning logs on targeted systems. |
| [Megazord](https://attack.mitre.org/software/S1191) | Malware | [Megazord](https://attack.mitre.org/software/S1191) has the ability to print the trace, debug, error, info, and warning logs. |

## What to collect so you can see it

- File Access
- Command Execution
- Process Creation

## Where it has shown up

- [APT5](https://attack.mitre.org/groups/G1023) has used the BLOODMINE utility to parse and extract information from Pulse Secure Connect logs.
- [Aquatic Panda](https://attack.mitre.org/groups/G0143) enumerated logs related to authentication in Linux environments prior to deleting selective entries for defense evasion purposes.
- [Ember Bear](https://attack.mitre.org/groups/G1003) has enumerated SECURITY and SYSTEM log files during intrusions.

## How you would notice

- **Windows:** Monitor for use of native utilities such as wevtutil.exe or PowerShell cmdlets (Get-WinEvent, Get-EventLog) to enumerate or export logs. Unusual access to security or system event channels, especially by non-administrative users or processes, should be correlated with subsequent file export or network transfer activity.
- **Linux:** Monitor for suspicious use of commands such as cat, less, grep, or journalctl accessing /var/log/ files. Abnormal enumeration of authentication logs (auth.log, secure) or bulk access to multiple logs in short time windows should be flagged.
- **macOS:** Detect abnormal access to unified logs via log show or fs_usage targeting system log files. Monitor for execution of shell utilities (cat, grep) against /var/log/system.log and for plist modifications enabling verbose logging.

## What helps

- **User Account Management:** Limit the ability to access and export sensitive logs to privileged accounts where possible.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1654](https://attack.mitre.org/techniques/T1654) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, IaaS, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
