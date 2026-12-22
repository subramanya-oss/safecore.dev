---
title: Archive Collected Data
subtitle: They zip and often encrypt data before sending it.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:loose files
box:one archive
lock:sealed
:::

## How it works

An attacker may compress and/or encrypt data that is collected prior to exfiltration. Compressing the data can help to obfuscate the collected data and minimize the amount of data sent over the network. Encryption can be used to hide information that is being exfiltrated from detection or make exfiltration less conspicuous upon inspection by a defender.

Both compression and encryption are done prior to exfiltration, and can be performed using a utility, 3rd party library, or custom method.

## The flow

```mermaid
flowchart TD
    A(["Attacker: loose files"]) --> B["one archive"]
    B --> C["sealed"]
    B -. "you can notice it in" .-> D[/"File Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can ZIP directories on the target system. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can compress data with Zip before sending it over C2. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can zip files and folders for upload. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains a module for compressing data using ZIP. |
| [ShimRatReporter](https://attack.mitre.org/software/S0445) | Tool | [ShimRatReporter](https://attack.mitre.org/software/S0445) used LZ compression to compress initial reconnaissance reports before sending to the C2. |

## What to collect so you can see it

- File Creation
- Process Creation
- Module Load
- Command Execution

## The different ways

- **Archive via Utility** (T1560.001): Attackers may use utilities to compress and/or encrypt collected data prior to exfiltration.
- **Archive via Library** (T1560.002): An attacker may compress or encrypt data that is collected prior to exfiltration using 3rd party libraries.
- **Archive via Custom Method** (T1560.003): An attacker may compress or encrypt data that is collected prior to exfiltration using a custom method.

## Where it has shown up

- [APT28](https://attack.mitre.org/groups/G0007) used a publicly available tool to gather and compress multiple documents on the DCCC and DNC networks.
- [APT32](https://attack.mitre.org/groups/G0050)'s backdoor has used LZMA compression and RC4 encryption before exfiltration.
- [Axiom](https://attack.mitre.org/groups/G0001) has compressed and encrypted data prior to exfiltration.

## How you would notice

- **Windows:** Detects adversarial archiving of files prior to exfiltration by correlating execution of compression/encryption utilities (e.g., makecab.exe, rar.exe, 7z.exe, powershell Compress-Archive) with subsequent creation of large compressed or encrypted files. Identifies abnormal process lineage involving crypt32.dll usage, command-line arguments invoking compression switches, and file write operations to temporary or staging directories.
- **Linux:** Detects adversarial archiving activity through invocation of utilities like tar, gzip, bzip2, or openssl used in non-administrative or unusual contexts. Correlates command execution patterns with file creation of compressed/encrypted outputs in staging directories (e.g., /tmp, /var/tmp).
- **macOS:** Detects use of macOS-native archiving or encryption tools (zip, ditto, hdiutil) for staging collected data. Identifies unexpected invocation of archive utilities by Office apps, browsers, or background daemons. Correlates file creation of .zip/.dmg containers with process lineage anomalies.

## What helps

- **Audit:** System scans can be performed to identify unauthorized archival utilities.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1560](https://attack.mitre.org/techniques/T1560) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | Platform Monitoring |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
