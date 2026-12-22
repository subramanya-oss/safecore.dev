---
title: Peripheral Device Discovery
subtitle: They check which devices are plugged in.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
usb:devices
list:an inventory
:::

## How it works

Attackers may attempt to gather information about attached peripheral devices and components connected to a computer system. Peripheral devices could include auxiliary resources that support a variety of functionalities such as keyboards, printers, cameras, smart card readers, or removable storage. The information may be used to enhance their awareness of the system and network environment or may be used for further actions.

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["devices"]
    B --> C["an inventory"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) can identify peripheral devices on targeted systems. |
| [PlugX](https://attack.mitre.org/software/S0013) | Malware | [PlugX](https://attack.mitre.org/software/S0013) can identify removable media attached to compromised hosts. |
| [Stuxnet](https://attack.mitre.org/software/S0603) | Malware | [Stuxnet](https://attack.mitre.org/software/S0603) enumerates removable drives for infection. |
| [Machete](https://attack.mitre.org/software/S0409) | Malware | [Machete](https://attack.mitre.org/software/S0409) detects the insertion of new devices by listening for the WM_DEVICECHANGE window message. |
| [Ramsay](https://attack.mitre.org/software/S0458) | Malware | [Ramsay](https://attack.mitre.org/software/S0458) can scan for removable media which may contain documents for collection. |

## What to collect so you can see it

- Process Creation
- Drive Access
- Process Access
- File Access

## Where it has shown up

- During [Operation CuckooBees](https://attack.mitre.org/campaigns/C0012), the threat actors used the `fsutil fsinfo drives` command as part of their advanced reconnaissance.
- During [Operation Wocao](https://attack.mitre.org/campaigns/C0014), threat actors discovered removable disks attached to a system.
- [APT28](https://attack.mitre.org/groups/G0007) uses a module to receive a notification every time a USB mass storage device is inserted into a victim.

## How you would notice

- **Windows:** Suspicious enumeration of attached peripherals via WMI, PowerShell, or low-level API calls potentially chained with removable device interactions.
- **Linux:** Enumeration of USB and other peripheral hardware via udevadm, lshw, or /sys or /proc interfaces in proximity to collection or mounting behavior.
- **macOS:** Execution of system utilities like 'system_profiler' and 'ioreg' to enumerate hardware components or USB devices, particularly if followed by clipboard, file, or network activity.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1120](https://attack.mitre.org/techniques/T1120) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
