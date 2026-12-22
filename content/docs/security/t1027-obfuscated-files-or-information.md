---
title: Obfuscated Files or Information
subtitle: They scramble their code or files so scanners cannot read them.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:code
mask:scrambled
shield:slips past
:::

## How it works

Attackers may attempt to make an executable or file difficult to discover or analyze by encrypting, encoding, or otherwise obfuscating its contents on the system or in transit. This is common behavior that can be used across different platforms and the network to evade defenses.

Payloads may be compressed, archived, or encrypted to avoid detection. These payloads may be used during Initial Access or later to mitigate detection. Sometimes a user's action may be required to open and [Deobfuscate/Decode Files or Information](/docs/security/t1140-deobfuscate-decode-files-or-information) for [User Execution](/docs/security/t1204-user-execution). The user may also be required to input a password to open a password protected compressed/encrypted file that was provided by the attacker. Attackers may also use compressed or archived scripts, such as JavaScript.

::: details The longer story
Portions of files can also be encoded to hide the plain-text strings that would otherwise help defenders with discovery. Payloads may also be split into separate, seemingly benign files that only reveal malicious functionality when reassembled.

Attackers may also abuse [Command Obfuscation](/docs/security/t1027-obfuscated-files-or-information) to obscure commands executed from payloads or directly via [Command and Scripting Interpreter](/docs/security/t1059-command-and-scripting-interpreter). Environment variables, aliases, characters, and other platform/language specific semantics can be used to evade signature based detections and application control mechanisms.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: code"]) --> B["scrambled"]
    B --> C["slips past"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Antivirus/Antimalware"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) has the ability to obfuscate commands using `Invoke-Obfuscation`. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) uses RC4 and base64 to obfuscate data, including Registry entries and file paths. [Remcos](https://attack.mitre.org/software/S0332) can also employ control flow flattening to hinder analysis. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has used encrypted payload files and maintains an encrypted configuration structure in memory. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194)'s `Find-AVSignature` AntivirusBypass module can be used to locate single byte anti-virus signatures. |
| [Sliver](https://attack.mitre.org/software/S0633) | Tool | [Sliver](https://attack.mitre.org/software/S0633) obfuscates configuration and other static files using native Go libraries such as `garble` and `gobfuscate` to inhibit configuration analysis and static detection. |

## What to collect so you can see it

- Process Creation
- File Creation
- Command Execution
- File Modification

## The different ways

- **Binary Padding** (T1027.001): Attackers may use binary padding to add junk data and change the on-disk representation of malware.
- **Software Packing** (T1027.002): Attackers may perform software packing or virtual machine software protection to conceal their code.
- **Steganography** (T1027.003): Attackers may use steganography techniques to prevent the detection of hidden information.
- **Compile After Delivery** (T1027.004): Attackers may attempt to make payloads difficult to discover and analyze by delivering files to victims as uncompiled code.
- **Indicator Removal from Tools** (T1027.005): Attackers may remove indicators from tools if they believe their malicious tool was detected, quarantined, or otherwise curtailed.
- **HTML Smuggling** (T1027.006): Attackers may smuggle data and files past content filters by hiding malicious payloads inside of seemingly benign HTML files.
- **Dynamic API Resolution** (T1027.007): Attackers may obfuscate then dynamically resolve API functions called by their malware to conceal malicious functionalities and impair defensive analysis.
- **Stripped Payloads** (T1027.008): Attackers may attempt to make a payload difficult to analyze by removing symbols, strings, and other human readable information.
- **Embedded Payloads** (T1027.009): Attackers may embed payloads within other files to conceal malicious content from defenses.
- **Command Obfuscation** (T1027.010): Attackers may obfuscate content during command execution to impede detection.
- **Fileless Storage** (T1027.011): Attackers may store data in "fileless" formats to conceal malicious activity from defenses.
- **LNK Icon Smuggling** (T1027.012): Attackers may smuggle commands to download malicious payloads past content filters by hiding them within otherwise seemingly benign windows shortcut files.
- **Encrypted/Encoded File** (T1027.013): Attackers may encrypt or encode files to obfuscate strings, bytes, and other specific patterns to impede detection.
- **Polymorphic Code** (T1027.014): Attackers may use polymorphic code (also known as metamorphic or mutating code) to evade detection.
- **Compression** (T1027.015): Attackers may use compression to obfuscate their payloads or files.
- **Junk Code Insertion** (T1027.016): Attackers may use junk code / dead code to obfuscate a malware’s functionality.
- **SVG Smuggling** (T1027.017): Attackers may smuggle data and files past content filters by hiding malicious payloads inside of seemingly benign SVG files.
- **Invisible Unicode** (T1027.018): Attackers may abuse invisible or non-printing Unicode characters to conceal malicious content within files, scripts, or text.

## Where it has shown up

- During the [2016 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0025), [Sandworm Team](https://attack.mitre.org/groups/G0034) used heavily obfuscated code with [Industroyer](https://attack.mitre.org/software/S0604) in its Windows Notepad backdoor.
- During the [3CX Supply Chain Attack](https://attack.mitre.org/campaigns/C0057), [AppleJeus](https://attack.mitre.org/groups/G1049) payloads use AES-256 GCM cipher to encrypt data to include ICONICSTEALER and VEILEDSIGNAL.
- During [C0015](https://attack.mitre.org/campaigns/C0015), the threat actors used Base64-encoded strings.

## How you would notice

- **Windows:** Correlates script execution or suspicious parent processes with creation or modification of encoded, compressed, or encrypted file formats (e.g., .zip, .7z, .enc) and abnormal command-line syntax or PowerShell obfuscation.
- **Linux:** Detects use of gzip, base64, tar, or openssl in scripts or commands that encode/encrypt files after file staging or system enumeration.
- **macOS:** Monitors use of archive or encryption tools (zip, openssl) tied to user-scripted activity or binaries writing encoded payloads under /Users or /Volumes.

## What helps

- **Antivirus/Antimalware:** Anti-virus can be used to automatically detect and quarantine suspicious files. Consider utilizing the Antimalware Scan Interface (AMSI) on Windows 10+ to analyze commands after being processed/interpreted.
- **Audit:** Consider periodic review of common fileless storage locations (such as the Registry or WMI repository) to potentially identify abnormal and malicious data.
- **Behavior Prevention on Endpoint:** On Windows 10+, enable Attack Surface Reduction (ASR) rules to prevent execution of potentially obfuscated payloads.
- **User Training:** Ensure that a finite amount of ingress points to a software deployment system exist with restricted access for those required to allow and enable newly deployed software.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1027](https://attack.mitre.org/techniques/T1027) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AT Awareness and training |
| **D3FEND** | File Analysis, Platform Monitoring, Process Analysis |
| **ATLAS** | [Obfuscated Files or Information](https://atlas.mitre.org/techniques/AML.T0123) |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
