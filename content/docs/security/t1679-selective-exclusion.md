---
title: Selective Exclusion
subtitle: They deliberately skip certain files or machines.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:chooses
list:exclusions
mask:less noticed
:::

## How it works

Attackers may intentionally exclude certain files, folders, directories, file types, or system components from encryption or tampering during a ransomware or malicious payload execution. Some file extensions that attackers may avoid encrypting include `.dll`, `.exe`, and `.lnk`.

Attackers may perform this behavior to avoid alerting users, to evade detection by security tools and analysts, or, in the case of ransomware, to ensure that the system remains operational enough to deliver the ransom notice.

::: details The longer story
Exclusions may target files and components whose corruption would cause instability, break core services, or immediately expose the attack. By carefully avoiding these areas, attackers maintain system responsiveness while minimizing indicators that could trigger alarms or otherwise inhibit achieving their goals.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: chooses"]) --> B["exclusions"]
    B --> C["less noticed"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has excluded the `C:\` volume from scanning to reduce its likelihood of being detected during the encryption process using the PowerShell cmdlet `Add-MpPreference – ExclusionPath C:\ -Force`. [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has also excluded encryption of specified file names, and file extensions, to include those associated with critical system functionality. |
| [InvisibleFerret](https://attack.mitre.org/software/S1245) | Malware | [InvisibleFerret](https://attack.mitre.org/software/S1245) has the capability to scan for file names, file extensions, and avoids pre-designated path names and file types. |
| [Embargo](https://attack.mitre.org/software/S1247) | Malware | [Embargo](https://attack.mitre.org/software/S1247) has avoided encrypting specific files and directories by leveraging a regular expression within the ransomware binary. |
| [Medusa Ransomware](https://attack.mitre.org/software/S1244) | Malware | [Medusa Ransomware](https://attack.mitre.org/software/S1244) has avoided specified files, file extensions and folders to ensure successful execution of the payload and continued operations of the impacted device. |
| [DynoWiper](https://attack.mitre.org/software/S9038) | Malware | [DynoWiper](https://attack.mitre.org/software/S9038) has recursively enumerated directories with the exception of the following: System32, Windows, Program Files, Program Files(x86), Temp, Recycle.Bin, $Recycle.Bin, Boot, PerfLogs, AppData, Documents and Settings. |

## What to collect so you can see it

- Command Execution
- Process Creation
- File Modification

## Where it has shown up

- [VOID MANTICORE](https://attack.mitre.org/groups/G1055) has avoided interacting with specific directories to reduce the likelihood of detection.
- [DynoWiper](https://attack.mitre.org/software/S9038) has recursively enumerated directories with the exception of the following: System32, Windows, Program Files, Program Files(x86), Temp, Recycle.Bin, $Recycle.Bin, Boot, PerfLogs, AppData, Documents and Settings.
- [Embargo](https://attack.mitre.org/software/S1247) has avoided encrypting specific files and directories by leveraging a regular expression within the ransomware binary.

## How you would notice

- **Windows:** A process with no prior history or outside of known whitelisted tools initiates file or registry modifications to configure exclusion rules for antivirus, backup, or file-handling systems. Or a file system enumeration for specific file names andcritical extensions like .dll, .exe, .sys, or specific directories such as 'Program Files' or security tool paths or system component discovery for the exclusion of the files or components.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1679](https://attack.mitre.org/techniques/T1679) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
