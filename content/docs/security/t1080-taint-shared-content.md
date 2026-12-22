---
title: Taint Shared Content
subtitle: They plant harmful files in places colleagues share.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:plants
folder:shared space
people:others open it
:::

## How it works

Attackers may deliver payloads to remote systems by adding content to shared storage locations, such as network drives or internal code repositories. Content stored on network drives or in other shared locations may be tainted by adding malicious programs, scripts, or exploit code to otherwise valid files. Once a user opens the shared tainted content, the malicious portion can be executed to run the attacker's code on a remote system. Attackers may use tainted shared content to move laterally.

A directory share pivot is a variation on this technique that uses several other techniques to propagate malware when users access a shared network directory. It uses [Shortcut Modification](/docs/security/t1547-boot-or-logon-autostart-execution) of directory .LNK files that use [Masquerading](/docs/security/t1036-masquerading) to look like the real directories, which are hidden through [Hidden Files and Directories](/docs/security/t1564-hide-artifacts). The malicious .LNK-based directories have an embedded command that executes the hidden malware file in the directory and then opens the real intended directory so that the user's expected action still occurs. When used with frequently used network directories, the technique may result in frequent reinfections and broad access to systems and potentially to new and higher privileged accounts.

::: details The longer story
Attackers may also compromise shared network directories through binary infections by appending or prepending its code to the healthy binary on the shared network directory. The malware may modify the original entry point (OEP) of the healthy binary to ensure that it is executed before the legitimate code. The infection could continue to spread via the newly infected file when it is executed by a remote system. These infections may target both binary and non-binary formats that end with extensions including, but not limited to, .EXE, .DLL, .SCR, .BAT, and/or .VBS.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: plants"]) --> B["shared space"]
    B --> C["others open it"]
    B -. "you can notice it in" .-> D[/"File Creation"/]
    A -. "you can limit it with" .-> E{{"Antivirus/Antimalware"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can replace legitimate software or documents in the compromised network with their trojanized versions, in an attempt to propagate itself within the network. |
| [Stuxnet](https://attack.mitre.org/software/S0603) | Malware | [Stuxnet](https://attack.mitre.org/software/S0603) infects remote servers via network shares and by infecting WinCC database views with malicious code. |
| [Ramsay](https://attack.mitre.org/software/S0458) | Malware | [Ramsay](https://attack.mitre.org/software/S0458) can spread itself by infecting other portable executable files on networks shared drives. |
| [Ursnif](https://attack.mitre.org/software/S0386) | Malware | [Ursnif](https://attack.mitre.org/software/S0386) has copied itself to and infected files in network drives for propagation. |
| [Conti](https://attack.mitre.org/software/S0575) | Malware | [Conti](https://attack.mitre.org/software/S0575) can spread itself by infecting other remote machines via network shared drives. |

## What to collect so you can see it

- File Creation
- Network Share Access
- File Modification

## Where it has shown up

- [BRONZE BUTLER](https://attack.mitre.org/groups/G0060) has placed malware on file shares and given it the same name as legitimate documents on the share.
- [Cinnamon Tempest](https://attack.mitre.org/groups/G1021) has deployed ransomware from a batch file in a network share.
- [Darkhotel](https://attack.mitre.org/groups/G0012) used a virus that propagates by infecting executables stored on shared drives.

## How you would notice

- **Windows:** Detects attacker tampering of shared directories via file drops (e.g., malicious LNK, EXE, VBS) followed by user execution or suspicious network activity.
- **Linux:** Detects script or binary modification within shared NFS/SMB directories followed by process execution from those paths.
- **macOS:** Detects modification of shared network folders via .app bundles or scripting files with hidden extensions (e.g., double extensions like docx.app).

## What helps

- **Antivirus/Antimalware:** Anti-virus can be used to automatically quarantine suspicious files.
- **Execution Prevention:** Identify potentially malicious software that may be used to taint content or may result from it and audit and/or block the unknown programs by using application control tools, like AppLocker, or Software Restriction Policies where appropriate.
- **Exploit Protection:** Use utilities that detect or mitigate common features used in exploitation, such as the Microsoft Enhanced Mitigation Experience Toolkit (EMET).
- **Restrict File and Directory Permissions:** Protect shared folders by minimizing users who have write access.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1080](https://attack.mitre.org/techniques/T1080) |
| **Tactic** | [Lateral Movement](/docs/security/tactic-lateral-movement) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | File Analysis, Executable Allowlisting, Executable Denylisting, Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, SaaS, Linux, macOS, Office Suite |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
