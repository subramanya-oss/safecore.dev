---
title: Exfiltration Over Physical Medium
subtitle: They carry data out physically, on a drive or a phone.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:data
usb:a drive
door:walks out
:::

## How it works

Attackers may attempt to exfiltrate data via a physical medium, such as a removable drive. In certain circumstances, such as an air-gapped network compromise, exfiltration could occur via a physical medium or device introduced by a user. Such media could be an external hard drive, USB drive, cellular phone, MP3 player, or other removable storage and processing device. The physical medium or device could be used as the final exfiltration point or to hop between otherwise disconnected systems.

## The flow

```mermaid
flowchart TD
    A(["Attacker: data"]) --> B["a drive"]
    B --> C["walks out"]
    B -. "you can notice it in" .-> D[/"File Access"/]
    A -. "you can limit it with" .-> E{{"Data Loss Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Machete](https://attack.mitre.org/software/S0409) | Malware | [Machete](https://attack.mitre.org/software/S0409) has a feature to copy files from every drive onto a removable drive in a hidden folder. |
| [Remsec](https://attack.mitre.org/software/S0125) | Malware | [Remsec](https://attack.mitre.org/software/S0125) contains a module to move data from airgapped networks to Internet-connected systems by using a removable USB device. |
| [USBStealer](https://attack.mitre.org/software/S0136) | Malware | [USBStealer](https://attack.mitre.org/software/S0136) exfiltrates collected files via removable media from air-gapped victims. |
| [Agent.btz](https://attack.mitre.org/software/S0092) | Malware | [Agent.btz](https://attack.mitre.org/software/S0092) creates a file named thumb.dd on all USB flash drives connected to the victim. This file contains information about the infected system and activity logs. |
| [SPACESHIP](https://attack.mitre.org/software/S0035) | Malware | [SPACESHIP](https://attack.mitre.org/software/S0035) copies staged data to removable drives when they are inserted into the system. |

## What to collect so you can see it

- File Access
- Drive Creation
- Process Creation
- File Creation

## The different ways

- **Exfiltration over USB** (T1052.001): Attackers may attempt to exfiltrate data over a USB connected physical device.

## How you would notice

- **Windows:** Detects removable drive insertion followed by unusual file access, compression, or staging activity by unauthorized users or unexpected processes.
- **Linux:** Detects mounted external devices (via /media or /mnt) followed by large file read or copy operations by shell scripts, unauthorized users, or staging tools (e.g., tar, rsync).
- **macOS:** Detects mounting of external volumes followed by high-volume or sensitive file access via Finder, terminal, or third-party apps (e.g., rsync, zip).

## What helps

- **Data Loss Prevention:** Data loss prevention can detect and block sensitive data being copied to physical mediums.
- **Disable or Remove Feature or Program:** Disable Autorun if it is unnecessary. Disallow or restrict removable media at an organizational policy level if they are not required for business operations.
- **Limit Hardware Installation:** Limit the use of USB devices and removable media within a network.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1052](https://attack.mitre.org/techniques/T1052) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | PR.DS Data security, PR.PS Platform security |
| **D3FEND** | Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
