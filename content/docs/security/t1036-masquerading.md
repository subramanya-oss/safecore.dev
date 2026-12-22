---
title: Masquerading
subtitle: They dress up something harmful to look like something trusted.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:bad file
mask:trusted name
eye:fools you
:::

## How it works

Attackers may attempt to manipulate features of their artifacts to make them appear legitimate or benign to users and/or security tools. Masquerading occurs when the name or location of an object, legitimate or malicious, is manipulated or abused for the sake of evading defenses and observation. This may include manipulating file metadata, tricking users into misidentifying the file type, and giving legitimate task or service names.

Renaming abusable system utilities to evade security monitoring is also a form of [Masquerading](/docs/security/t1036-masquerading).

## The flow

```mermaid
flowchart TD
    A(["Attacker: bad file"]) --> B["trusted name"]
    B --> C["fools you"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Antivirus/Antimalware"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has used a payload file named OneDrive.update to appear benign. |
| [PcShare](https://attack.mitre.org/software/S1050) | Tool | [PcShare](https://attack.mitre.org/software/S1050) has been named `wuauclt.exe` to appear as the legitimate Windows Update AutoUpdate Client. |
| [ShimRatReporter](https://attack.mitre.org/software/S0445) | Tool | [ShimRatReporter](https://attack.mitre.org/software/S0445) spoofed itself as `AlphaZawgyl_font.exe`, a specialized Unicode font. |
| [CSPY Downloader](https://attack.mitre.org/software/S0527) | Tool | [CSPY Downloader](https://attack.mitre.org/software/S0527) has attempted to appear as a legitimate Windows service with a fake description claiming it is used to support packed applications. |
| [MCMD](https://attack.mitre.org/software/S0500) | Tool | [MCMD](https://attack.mitre.org/software/S0500) has been named Readme.txt to appear legitimate. |

## What to collect so you can see it

- Process Creation
- File Modification
- File Metadata
- Service Creation

## The different ways

- **Invalid Code Signature** (T1036.001): Attackers may attempt to mimic features of valid code signatures to increase the chance of deceiving a user, analyst, or tool.
- **Right-to-Left Override** (T1036.002): Attackers may abuse the right-to-left override (RTLO or RLO) character (U+202E) to disguise a string and/or file name to make it appear benign.
- **Rename Legitimate Utilities** (T1036.003): Attackers may rename legitimate / system utilities to try to evade security mechanisms concerning the usage of those utilities.
- **Masquerade Task or Service** (T1036.004): Attackers may attempt to manipulate the name of a task or service to make it appear legitimate or benign.
- **Match Legitimate Resource Name or Location** (T1036.005): Attackers may match or approximate the name or location of legitimate files, Registry keys, or other resources when naming/placing them.
- **Space after Filename** (T1036.006): Attackers can hide a program's true filetype by changing the extension of a file.
- **Double File Extension** (T1036.007): Attackers may abuse a double extension in the filename as a means of masquerading the true file type.
- **Masquerade File Type** (T1036.008): Attackers may masquerade malicious payloads as legitimate files through changes to the payload's formatting, including the file’s signature, extension, icon, and contents.
- **Break Process Trees** (T1036.009): An attacker may attempt to evade process tree-based analysis by modifying executed malware's parent process ID (PPID).
- **Masquerade Account Name** (T1036.010): Attackers may match or approximate the names of legitimate accounts to make newly created ones appear benign.
- **Overwrite Process Arguments** (T1036.011): Attackers may modify a process's in-memory arguments to change its name to appear as a legitimate or benign process.
- **Browser Fingerprint** (T1036.012): Attackers may attempt to blend in with legitimate traffic by spoofing browser and system attributes like operating system, system language, platform, user-agent string, resolution, time zone, etc.

## Where it has shown up

- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) involved the use of digital certificates on attacker-controlled network infrastructure that mimicked the formatting used by legitimate Cisco ASA appliances.
- During [C0015](https://attack.mitre.org/campaigns/C0015), the threat actors named a binary file `compareForfor.jpg` to disguise it as a JPG file.
- During [C0018](https://attack.mitre.org/campaigns/C0018), [AvosLocker](https://attack.mitre.org/software/S1053) was disguised using the victim company name as the filename.

## How you would notice

- **Windows:** Attacker renames LOLBINs or deploys binaries with spoofed file names, internal PE metadata, or misleading icons to appear legitimate. File creation is followed by execution or service registration inconsistent with known usage.
- **Linux:** Attacker drops renamed binaries in uncommon directories (e.g., /tmp, /dev/shm) or uses special characters in names (e.g., trailing space, Unicode RLO). Execution or cronjob registration follows shortly after file drop.
- **macOS:** Attacker creates disguised launch daemons or apps with misleading names and bundle metadata (e.g., Info.plist values inconsistent with binary path or icon). Launch is correlated with user logon or persistence setup.

## What helps

- **Antivirus/Antimalware:** Anti-virus can be used to automatically quarantine suspicious files.
- **Audit:** Audit user accounts to ensure that each one has a defined purpose.
- **Behavior Prevention on Endpoint:** Implement security controls on the endpoint, such as a Host Intrusion Prevention System (HIPS), to identify and prevent execution of potentially malicious files (such as those with mismatching file signatures).
- **Code Signing:** Require signed binaries.
- **Execution Prevention:** Use tools that restrict program execution via application control by attributes other than file name for common operating system utilities that are needed.
- **Restrict File and Directory Permissions:** Use file system access controls to protect folders such as C:\\Windows\\System32.
- **User Account Management:** Consider defining and enforcing a naming convention for user accounts to more easily spot generic account names that do not fit the typical schema.
- **User Training:** Train users not to open email attachments or click unknown links (URLs). Such training fosters more secure habits within your organization and will limit many of the risks.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1036](https://attack.mitre.org/techniques/T1036) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control, PR.AT Awareness and training |
| **D3FEND** | File Analysis, Platform Monitoring, Process Analysis, Executable Allowlisting, Executable Denylisting, Local File Permissions, User Account Permissions |
| **ATLAS** | [Masquerading](https://atlas.mitre.org/techniques/AML.T0074) |
| **Platforms** | Containers, ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
