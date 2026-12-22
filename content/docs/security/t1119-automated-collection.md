---
title: Automated Collection
subtitle: They use scripts to gather data without lifting a finger.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
gear:script
folder:sources
file:gathered
:::

## How it works

Once established within a system or network, an attacker may use automated techniques for collecting internal data. Methods for performing this technique could include use of a [Command and Scripting Interpreter](/docs/security/t1059-command-and-scripting-interpreter) to search for and copy information fitting set criteria such as file type, location, or name at specific time intervals.

In cloud-based environments, attackers may also use cloud APIs, data pipelines, command line interfaces, or extract, transform, and load (ETL) services to automatically collect data.

::: details The longer story
This functionality could also be built into remote access tools.

This technique may incorporate use of other techniques such as [File and Directory Discovery](/docs/security/t1083-file-and-directory-discovery) and [Lateral Tool Transfer](/docs/security/t1570-lateral-tool-transfer) to identify and move files, as well as [Cloud Service Dashboard](/docs/security/t1538-cloud-service-dashboard) and [Cloud Storage Object Discovery](/docs/security/t1619-cloud-storage-object-discovery) to identify resources in cloud environments.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: script"]) --> B["sources"]
    B --> C["gathered"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Encrypt Sensitive Information"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can automatically gather the username, domain name, machine name, and other information from a compromised system. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains a module for recursively parsing through files and directories to gather valid credit card numbers. |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can automatically collect data, such as CloudFormation templates, EC2 user data, AWS Inspector reports, and IAM credential reports. |
| [ShimRatReporter](https://attack.mitre.org/software/S0445) | Tool | [ShimRatReporter](https://attack.mitre.org/software/S0445) gathered information automatically, without instruction from a C2, related to the user and host machine that is compiled into a report and sent to the operators. |
| [Mythic](https://attack.mitre.org/software/S0699) | Tool | [Mythic](https://attack.mitre.org/software/S0699) supports scripting of file downloads from agents. |

## What to collect so you can see it

- Process Creation
- File Creation
- File Access
- Script Execution

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code to automate data extraction jobs across multiple databases as a background process.
- [APT41 DUST](https://attack.mitre.org/campaigns/C0040) used tools such as SQLULDR2 and PINEGROVE to gather local system and database information.
- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker used Claude Code to automatically collect and process large volumes of data from without human direction.

## How you would notice

- **Windows:** Automated execution of native utilities and scripts to discover, enumerate, and exfiltrate files and clipboard content. Focus is on detecting repeated file access, scripting engine use, and use of command-line utilities commonly leveraged by collection scripts.
- **Linux:** Repeated or automated access to user document directories or clipboard using shell scripts or utilities like xclip/pbpaste. Detectable via auditd syscall logs or osquery file events.
- **macOS:** Use of pbpaste, AppleScript, or third-party automation frameworks (e.g., Automator) to collect clipboard or file content in bursts. Observable via unified logs.

## What helps

- **Encrypt Sensitive Information:** Encryption and off-system storage of sensitive information may be one way to mitigate collection of files, but may not stop an attacker from acquiring the information if an intrusion persists over a long period of time and the attacker is able to discover and access the data through other means. Strong passwords should be used on certain encrypted documents that use them to prevent offline cracking through [Brute Force](/docs/security/t1110-brute-force) techniques.
- **Remote Data Storage:** Encryption and off-system storage of sensitive information may be one way to mitigate collection of files, but may not stop an attacker from acquiring the information if an intrusion persists over a long period of time and the attacker is able to discover and access the data through other means.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1119](https://attack.mitre.org/techniques/T1119) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | PR.DS Data security |
| **D3FEND** | File Encryption, Disk Encryption, Message Encryption |
| **ATLAS** | [Automated Collection](https://atlas.mitre.org/techniques/AML.T0126) |
| **Platforms** | IaaS, Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
