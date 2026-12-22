---
title: Deobfuscate/Decode Files or Information
subtitle: They unpack their hidden code at the moment it is needed.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
mask:scrambled file
wrench:decodes
bug:ready to run
:::

## How it works

Attackers may use [Obfuscated Files or Information](/docs/security/t1027-obfuscated-files-or-information) to hide artifacts of an intrusion from analysis. They may require separate mechanisms to decode or deobfuscate that information depending on how they intend to use it. Methods for doing that include built-in functionality of malware or by using utilities present on the system.

One such example is the use of [certutil](https://attack.mitre.org/software/S0160) to decode a remote access tool portable executable file that has been hidden inside a certificate file. Another example is using the Windows `copy /b` or `type` command to reassemble binary fragments into a malicious payload.

::: details The longer story
Sometimes a user's action may be required to open it for deobfuscation or decryption as part of [User Execution](/docs/security/t1204-user-execution). The user may also be required to input a password to open a password protected compressed/encrypted file that was provided by the attacker.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: scrambled file"]) --> B["decodes"]
    B --> C["ready to run"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has the ability to deobfuscate its payload prior to execution. |
| [PcShare](https://attack.mitre.org/software/S1050) | Tool | [PcShare](https://attack.mitre.org/software/S1050) has decrypted its strings by applying a XOR operation and a decompression using a custom implemented LZM algorithm. |
| [Imminent Monitor](https://attack.mitre.org/software/S0434) | Tool | [Imminent Monitor](https://attack.mitre.org/software/S0434) has decoded malware components that are then dropped to the system. |
| [IronNetInjector](https://attack.mitre.org/software/S0581) | Tool | [IronNetInjector](https://attack.mitre.org/software/S0581) has the ability to decrypt embedded .NET and PE payloads. |
| [certutil](https://attack.mitre.org/software/S0160) | Tool | [certutil](https://attack.mitre.org/software/S0160) has been used to decode binaries hidden inside certificate files as Base64 information. |

## What to collect so you can see it

- Command Execution
- Process Creation
- File Creation
- Process Access

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers decoded a Base64-encoded ZIP archive using the built-in [certutil](https://attack.mitre.org/software/S0160).
- During [APT28 Nearest Neighbor Campaign](https://attack.mitre.org/campaigns/C0051), [APT28](https://attack.mitre.org/groups/G0007) unarchived data using the GUI version of WinRAR.
- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) involved the use of Base64 obfuscated scripts and commands.

## How you would notice

- **Windows:** An attacker leverages built-in tools such as certutil.exe, powershell.exe, or copy.exe to decode, reassemble, or extract hidden malicious content from obfuscated containers or encoded formats. The decoding utility often spawns shortly after file staging or download and may be chained with script interpreters or further payload execution.
- **Linux:** The attacker uses native utilities like base64, gzip, tar, or openssl to decode, decompress, or decrypt files that were previously staged or downloaded. These tools may be chained with curl/wget and executed via bash/zsh, often to extract an embedded payload or reverse shell script.
- **macOS:** The attacker invokes built-in scripting or decoding tools like base64, plutil, or AppleScript-based utilities to decode files embedded in staging artifacts. Decoding often occurs post-download or as part of post-exploitation payload deployment via zsh, python, or osascript.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1140](https://attack.mitre.org/techniques/T1140) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
