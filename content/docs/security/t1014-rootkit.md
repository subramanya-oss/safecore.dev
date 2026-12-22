---
title: Rootkit
subtitle: They hide inside the system so it lies about what is running.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:rootkit
gear:the system
mask:hidden
:::

## How it works

Attackers may use rootkits to hide the presence of programs, files, network connections, services, drivers, and other system components. Rootkits are programs that hide the existence of malware by intercepting/hooking and modifying operating system API calls that supply system information.

Rootkits or rootkit enabling functionality may reside at the user or kernel level in the operating system or lower, to include a hypervisor or [System Firmware](/docs/security/t1542-pre-os-boot). Rootkits have been seen for Windows, Linux, and Mac OS X systems.

::: details The longer story
Rootkits that reside or modify boot sectors are known as [Bootkit](/docs/security/t1542-pre-os-boot)s and specifically target the boot process of the operating system.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: rootkit"]) --> B["the system"]
    B --> C["hidden"]
    B -. "you can notice it in" .-> D[/"Service Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [HTRAN](https://attack.mitre.org/software/S0040) | Tool | [HTRAN](https://attack.mitre.org/software/S0040) can install a rootkit to hide network connections from the host OS. |
| [Stuxnet](https://attack.mitre.org/software/S0603) | Malware | [Stuxnet](https://attack.mitre.org/software/S0603) uses a Windows rootkit to mask its binaries and other relevant files. |
| [Ramsay](https://attack.mitre.org/software/S0458) | Malware | [Ramsay](https://attack.mitre.org/software/S0458) has included a rootkit to evade defenses. |
| [Uroburos](https://attack.mitre.org/software/S0022) | Malware | [Uroburos](https://attack.mitre.org/software/S0022) can use its kernel module to prevent its host components from being listed by the targeted system's OS and to mediate requests between user mode and concealed components. |
| [WarzoneRAT](https://attack.mitre.org/software/S0670) | Malware | [WarzoneRAT](https://attack.mitre.org/software/S0670) can include a rootkit to hide processes, files, and startup. |

## What to collect so you can see it

- Service Creation
- File Modification
- Module Load
- Driver Load

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code with generating and executing rootkits.
- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) included hooking the `processHostScanReply()` function on victim Cisco ASA devices.
- During [RedPenguin](https://attack.mitre.org/campaigns/C0056), [UNC3886](https://attack.mitre.org/groups/G1048) used rootkits such as [REPTILE](https://attack.mitre.org/software/S1219) and [MEDUSA](https://attack.mitre.org/software/S1220).

## How you would notice

- **Windows:** Unauthorized or anomalous loading of kernel-mode drivers or DLLs, concealed services, or abnormal modification of boot components indicative of rootkit activity.
- **Linux:** Abnormal loading of kernel modules, direct tampering with /dev, /proc, or LD_PRELOAD behaviors hiding processes or files.
- **macOS:** Execution of unsigned kernel extensions (KEXTs), tampering with LaunchDaemons, or userspace hooks into system libraries.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1014](https://attack.mitre.org/techniques/T1014) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
