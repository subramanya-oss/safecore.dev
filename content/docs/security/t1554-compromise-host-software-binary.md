---
title: Compromise Host Software Binary
subtitle: They replace a legitimate program with a tampered one.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:alters
gear:real program
mask:looks the same
:::

## How it works

Attackers may modify host software binaries to establish persistent access to systems. Software binaries/executables provide a wide range of system commands or services, programs, and libraries. Common software binaries are SSH clients, FTP clients, email clients, web browsers, and many other user or server applications.

Attackers may establish persistence through modifications to host software binaries. For example, an attacker may replace or otherwise infect a legitimate application binary (or support files) with a backdoor. Since these binaries may be routinely executed by applications or the user, the attacker can use this for persistent access to the host. An attacker may also modify a software binary such as an SSH client to persistently collect credentials during logins (i.e., [Modify Authentication Process](/docs/security/t1556-modify-authentication-process)).

::: details The longer story
An attacker may also modify an existing binary by patching in malicious functionality (e.g., IAT Hooking/Entry point patching) prior to the binary’s legitimate execution. For example, an attacker may modify the entry point of a binary to point to malicious code patched in by the attacker before resuming normal execution flow.

After modifying a binary, an attacker may attempt to impair defenses by preventing it from updating (e.g., via the `yum-versionlock` command or `versionlock.list` file in Linux systems that use the yum package manager).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: alters"]) --> B["real program"]
    B --> C["looks the same"]
    B -. "you can notice it in" .-> D[/"File Modification"/]
    A -. "you can limit it with" .-> E{{"Code Signing"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043)  has established persistence through modifying software binaries to include AI coding agents’ configuration or setting files that act as hooks, tasks or execution triggers. |
| [GlassWorm](https://attack.mitre.org/software/S9010) | Malware | [GlassWorm](https://attack.mitre.org/software/S9010) can modify hardware wallet applications. |
| [XCSSET](https://attack.mitre.org/software/S0658) | Malware | [XCSSET](https://attack.mitre.org/software/S0658) uses a malicious browser application to replace the legitimate browser to continuously capture credentials, monitor web traffic, and download additional modules. |
| [Ebury](https://attack.mitre.org/software/S0377) | Malware | [Ebury](https://attack.mitre.org/software/S0377) modifies the `keyutils` library to add malicious behavior to the OpenSSH client and the curl library. |
| [Industroyer](https://attack.mitre.org/software/S0604) | Malware | [Industroyer](https://attack.mitre.org/software/S0604) has used a Trojanized version of the Windows Notepad application for an additional backdoor persistence mechanism. |

## What to collect so you can see it

- File Modification
- Process Creation
- File Creation
- Module Load

## Where it has shown up

- During the [2016 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0025), [Sandworm Team](https://attack.mitre.org/groups/G0034) used a trojanized version of Windows Notepad to add a layer of persistence for [Industroyer](https://attack.mitre.org/software/S0604).
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker requested Claude Code to add a skills file titled claude.md to the project root direct that loads automatically at the start of every Claude Code session.  During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker also routinely updated the skills file to take note of changes and findings.
- During [Cutting Edge](https://attack.mitre.org/campaigns/C0029), threat actors trojanized legitimate files in Ivanti Connect Secure appliances with malicious code.

## How you would notice

- **Windows:** Monitors for unexpected modifications of system or application binaries, particularly signed executables. Correlates file write events with subsequent unsigned or anomalously signed process execution, and checks for tampered binaries outside normal patch cycles.
- **Linux:** Detects modification of system or application binaries by monitoring /usr/bin, /bin, and other privileged directories. Correlates file integrity monitoring (FIM) events with unexpected process executions or service restarts.
- **macOS:** Monitors binary modification in /Applications and system library paths. Detects unsigned or improperly signed binaries executed after modification. Tracks Gatekeeper or notarization bypass attempts tied to modified binaries.

## What helps

- **Code Signing:** Ensure all application component binaries are signed by the correct application developers.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1554](https://attack.mitre.org/techniques/T1554) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
