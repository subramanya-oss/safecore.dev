---
title: Data from Removable Media
subtitle: They copy files from USB sticks and other plug-in drives.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
usb:a drive
folder:its files
file:copied
:::

## How it works

Attackers may search connected removable media on computers they have compromised to find files of interest. Sensitive data can be collected from any removable media (optical disk drive, USB memory, etc.) connected to the compromised system prior to Exfiltration. Interactive command shells may be in use, and common functionality within [cmd](https://attack.mitre.org/software/S0106) may be used to gather information.

Some attackers may also use [Automated Collection](/docs/security/t1119-automated-collection) on removable media.

## The flow

```mermaid
flowchart TD
    A(["Attacker: a drive"]) --> B["its files"]
    B --> C["copied"]
    B -. "you can notice it in" .-> D[/"File Access"/]
    A -. "you can limit it with" .-> E{{"Data Loss Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can collect jpeg files from connected MTP devices. |
| [Machete](https://attack.mitre.org/software/S0409) | Malware | [Machete](https://attack.mitre.org/software/S0409) can find, encrypt, and upload files from fixed and removable drives. |
| [Ramsay](https://attack.mitre.org/software/S0458) | Malware | [Ramsay](https://attack.mitre.org/software/S0458) can collect data from removable media and stage it for exfiltration. |
| [FunnyDream](https://attack.mitre.org/software/S1044) | Malware | The [FunnyDream](https://attack.mitre.org/software/S1044) FilePakMonitor component has the ability to collect files from removable devices. |
| [AppleSeed](https://attack.mitre.org/software/S0622) | Malware | [AppleSeed](https://attack.mitre.org/software/S0622) can find and collect data from removable media devices. |

## What to collect so you can see it

- File Access
- Drive Creation
- Process Creation

## Where it has shown up

- An [APT28](https://attack.mitre.org/groups/G0007) backdoor may collect the entire contents of an inserted USB device.
- A [Gamaredon Group](https://attack.mitre.org/groups/G0047) file stealer has the capability to steal data from newly connected logical volumes on a system, including USB drives.
- [OilRig](https://attack.mitre.org/groups/G0049) has used Wireshark’s usbcapcmd utility to capture USB traffic.

## How you would notice

- **Windows:** Attacker mounts a USB device and begins enumerating, copying, or compressing files using scripting engines, cmd, or remote access tools.
- **Linux:** Attacker mounts external drive to /media or /mnt then accesses or copies targeted data via shell, cp, or tar.
- **macOS:** Attacker attaches USB drive and accesses sensitive files using Finder, cp, or bash scripts.

## What helps

- **Data Loss Prevention:** Data loss prevention can restrict access to sensitive data and detect sensitive data that is unencrypted.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1025](https://attack.mitre.org/techniques/T1025) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | PR.DS Data security |
| **D3FEND** | Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
