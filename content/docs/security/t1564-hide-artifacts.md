---
title: Hide Artifacts
subtitle: They use system features to hide files, windows or accounts.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:their things
mask:hidden feature
eye:you miss it
:::

## How it works

Attackers may attempt to hide artifacts associated with their behaviors to evade detection. Operating systems may have features to hide various artifacts, such as important system files and administrative task execution, to avoid disrupting user work environments and prevent users from changing files or features on the system. Attackers may abuse these features to hide artifacts such as files, directories, user accounts, or other system activity to evade detection.

Attackers may also attempt to hide artifacts associated with malicious behavior by creating computing regions that are isolated from common security instrumentation, such as through the use of virtualization technology.

## The flow

```mermaid
flowchart TD
    A(["Attacker: their things"]) --> B["hidden feature"]
    B --> C["you miss it"]
    B -. "you can notice it in" .-> D[/"File Creation"/]
    A -. "you can limit it with" .-> E{{"Antivirus/Antimalware"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) has the ability to set its window state to hidden. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can modify file attributes to hide the file. |
| [Koadic](https://attack.mitre.org/software/S0250) | Tool | [Koadic](https://attack.mitre.org/software/S0250) has used the command `Powershell.exe -ExecutionPolicy Bypass -WindowStyle Hidden` to hide its window. |
| [QuasarRAT](https://attack.mitre.org/software/S0262) | Tool | [QuasarRAT](https://attack.mitre.org/software/S0262) can hide process windows and make web requests invisible to the compromised user. Requests marked as invisible have been sent with user-agent string `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_9_3) AppleWebKit/537.75.14 (KHTML, like Gecko) Version/7.0.3 Safari/7046A194A` though [QuasarRAT](https://attack.mitre.org/software/S0262) can only be run on Windows systems. |
| [AsyncRAT](https://attack.mitre.org/software/S1087) | Tool | [AsyncRAT](https://attack.mitre.org/software/S1087) can hide the execution of scheduled tasks using `ProcessWindowStyle.Hidden`. |

## What to collect so you can see it

- File Creation
- Command Execution
- Process Creation
- Windows Registry Key Modification

## The different ways

- **Hidden Files and Directories** (T1564.001): Attackers may set files and directories to be hidden to evade detection mechanisms.
- **Hidden Users** (T1564.002): Attackers may use hidden users to hide the presence of user accounts they create or modify.
- **Hidden Window** (T1564.003): Attackers may use hidden windows to conceal malicious activity from the plain sight of users.
- **NTFS File Attributes** (T1564.004): Attackers may use NTFS file attributes to hide their malicious data to evade detection.
- **Hidden File System** (T1564.005): Attackers may use a hidden file system to conceal malicious activity from users and security tools.
- **Run Virtual Instance** (T1564.006): Attackers may carry out malicious operations using a virtual instance to avoid detection.
- **VBA Stomping** (T1564.007): Attackers may hide malicious Visual Basic for Applications (VBA) payloads embedded within MS Office documents by replacing the VBA source code with benign data.
- **Email Hiding Rules** (T1564.008): Attackers may use email rules to hide inbound emails in a compromised user's mailbox.
- **Resource Forking** (T1564.009): Attackers may abuse resource forks to hide malicious code or executables to evade detection and bypass security applications.
- **Process Argument Spoofing** (T1564.010): Attackers may attempt to hide process command-line arguments by overwriting process memory.
- **Ignore Process Interrupts** (T1564.011): Attackers may evade defensive mechanisms by executing commands that hide from process interrupt signals.
- **File/Path Exclusions** (T1564.012): Attackers may attempt to hide their file-based artifacts by writing them to specific folders or file names excluded from antivirus (AV) scanning and other defensive capabilities.
- **Bind Mounts** (T1564.013): Attackers may abuse bind mounts on file structures to hide their activity and artifacts from native utilities.
- **Extended Attributes** (T1564.014): Attackers may abuse extended attributes (xattrs) on macOS and Linux to hide their malicious data to evade detection.

## Where it has shown up

- [Bundlore](https://attack.mitre.org/software/S0482) uses the `mktemp` utility to make unique file and directory names for payloads, such as `TMP_DIR=mktemp -d -t x`.
- [DarkTortilla](https://attack.mitre.org/software/S1066) has used `%HiddenReg%` and `%HiddenKey%` as part of its persistence via the Windows registry.
- [NOOPLDR](https://attack.mitre.org/software/S9025) can hide services used to aid execution.

## How you would notice

- **Windows:** Abuse of file/registry attributes to hide malicious files, directories, or services. Defender view: detection of attrib.exe setting hidden/system flags, creation of Alternate Data Streams, or registry keys altering file visibility.
- **Linux:** Hidden file creation using leading '.' or file attribute changes with chattr (immutable/hidden flags). Defender view: detect execution of chattr, lsattr anomalies, and unusual hidden files appearing in system directories.
- **macOS:** Hidden files via 'chflags hidden' or Apple-specific attributes, LaunchAgents/LaunchDaemons placed in non-standard hidden directories. Defender view: detect command execution modifying file flags and unusual plist creation in hidden paths.

## What helps

- **Antivirus/Antimalware:** Review and audit file/folder exclusions, and limit scope of exclusions to only what is required where possible.
- **Application Developer Guidance:** Application developers should consider limiting the requirements for custom or otherwise difficult to manage file/folder exclusions. Where possible, install applications to trusted system folder paths that are already protected by restricted file and directory permissions.
- **Audit:** Periodically audit virtual machines for abnormalities.
- **Limit Software Installation:** Restrict the installation of software that may be abused to create hidden desktops, such as hVNC, to user groups that require it.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1564](https://attack.mitre.org/techniques/T1564) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security |
| **D3FEND** | File Analysis, Platform Monitoring, Executable Allowlisting |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Office Suite, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
