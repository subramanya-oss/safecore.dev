---
title: Data Manipulation
subtitle: They quietly change data so you act on false information.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:alters
db:records
eye:you trust it
:::

## How it works

Attackers may insert, delete, or manipulate data to influence external outcomes or hide activity, thus threatening the integrity of the data. By manipulating data, attackers may attempt to affect a business process, organizational understanding, or decision making.

The type of modification and the impact it will have depends on the target application and process as well as the goals and objectives of the attacker. For complex systems, an attacker would likely need special expertise and possibly access to specialized software related to the system that would typically be gained through a prolonged information gathering campaign to have the desired impact.

## The flow

```mermaid
flowchart TD
    A(["Attacker: alters"]) --> B["records"]
    B --> C["you trust it"]
    B -. "you can notice it in" .-> D[/"File Modification"/]
    A -. "you can limit it with" .-> E{{"Encrypt Sensitive Information"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Metamorfo](https://attack.mitre.org/software/S0455) | Malware | [Metamorfo](https://attack.mitre.org/software/S0455) has a function that can watch the contents of the system clipboard for valid bitcoin addresses, which it then overwrites with the attacker's address. |
| [GlassWorm](https://attack.mitre.org/software/S9010) | Malware | [GlassWorm](https://attack.mitre.org/software/S9010) can intercept and modify transaction details associated with hardware wallet applications before signing. |
| [LightNeuron](https://attack.mitre.org/software/S0395) | Malware | [LightNeuron](https://attack.mitre.org/software/S0395) is capable of modifying email content, headers, and attachments during transit. |
| [PHASEJAM](https://attack.mitre.org/software/S9014) | Malware | [PHASEJAM](https://attack.mitre.org/software/S9014) has blocked legitimate upgrades of Ivanti Connect Secure systems and falsely indicates a successful upgrade while operating on an older version. |
| [MultiLayer Wiper](https://attack.mitre.org/software/S1135) | Malware | [MultiLayer Wiper](https://attack.mitre.org/software/S1135) changes the original path information of deleted files to make recovery efforts more difficult. |

## What to collect so you can see it

- File Modification
- File Creation
- File Metadata
- File Access

## The different ways

- **Stored Data Manipulation** (T1565.001): Attackers may insert, delete, or manipulate data at rest to influence external outcomes or hide activity, thus threatening the integrity of the data.
- **Transmitted Data Manipulation** (T1565.002): Attackers may alter data en route to storage or other systems to manipulate external outcomes or hide activity, thus threatening the integrity of the data.
- **Runtime Data Manipulation** (T1565.003): Attackers may modify systems to manipulate the data as it is accessed and displayed to an end user, thus threatening the integrity of the data.

## Where it has shown up

- [FIN13](https://attack.mitre.org/groups/G1016) has injected fraudulent transactions into compromised networks that mimic legitimate behavior to siphon off incremental amounts of money.
- [PHASEJAM](https://attack.mitre.org/software/S9014) has blocked legitimate upgrades of Ivanti Connect Secure systems and falsely indicates a successful upgrade while operating on an older version.

## How you would notice

- **Windows:** Correlate unauthorized or anomalous file modifications, deletions, or metadata changes with suspicious process execution or API calls. Detect abnormal changes to structured data (e.g., database files, logs, financial records) outside expected business process activity.
- **Linux:** Detect unauthorized manipulation of log files, database entries, or system configuration files through auditd and syslog. Correlate shell commands that alter HISTFILE or data-related processes with abnormal file access patterns.
- **macOS:** Detect manipulation of system or application files in `/Library`, `/System`, or user data directories using FSEvents and Unified Logs. Identify anomalous process execution modifying plist files, structured data, or logs outside expected update cycles.

## What helps

- **Encrypt Sensitive Information:** Consider encrypting important information to reduce an attacker’s ability to perform tailored data modifications.
- **Network Segmentation:** Identify critical business and system processes that may be targeted by attackers and work to isolate and secure those systems against unauthorized access and tampering.
- **Remote Data Storage:** Consider implementing IT disaster recovery plans that contain procedures for taking regular data backups that can be used to restore organizational data. Ensure backups are stored off system and is protected from common methods attackers may use to gain access and manipulate backups.
- **Restrict File and Directory Permissions:** Ensure least privilege principles are applied to important information resources to reduce exposure to data manipulation risk.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1565](https://attack.mitre.org/techniques/T1565) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | PR.DS Data security, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | File Encryption, Disk Encryption, Message Encryption, Network Isolation, Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
