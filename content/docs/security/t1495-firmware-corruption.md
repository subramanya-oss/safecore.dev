---
title: Firmware Corruption
subtitle: They corrupt the low-level firmware so hardware will not work.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:overwrites
chip:firmware
flame:dead device
:::

## How it works

Attackers may overwrite or corrupt the flash memory contents of system BIOS or other firmware in devices attached to a system to render them inoperable or unable to boot, thus denying the availability to use the devices and/or the system. Firmware is software that is loaded and executed from non-volatile memory on hardware devices to initialize and manage device functionality. These devices may include the motherboard, hard drive, or video cards.

In general, attackers may manipulate, overwrite, or corrupt firmware to deny the use of the system or devices. For example, corruption of firmware responsible for loading the operating system for network devices may render the network devices inoperable. Depending on the device, this attack may also result in [Data Destruction](/docs/security/t1485-data-destruction).

## The flow

```mermaid
flowchart TD
    A(["Attacker: overwrites"]) --> B["firmware"]
    B --> C["dead device"]
    B -. "you can notice it in" .-> D[/"Firmware Modification"/]
    A -. "you can limit it with" .-> E{{"Boot Integrity"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [TrickBot](https://attack.mitre.org/software/S0266) | Malware | [TrickBot](https://attack.mitre.org/software/S0266) module "Trickboot" can write or erase the UEFI/BIOS firmware of a compromised device. |
| [Bad Rabbit](https://attack.mitre.org/software/S0606) | Malware | [Bad Rabbit](https://attack.mitre.org/software/S0606) has used an executable that installs a modified bootloader to prevent normal boot-up. |

## What to collect so you can see it

- Firmware Modification
- Process Creation
- Driver Load
- Network Traffic Content

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), attackers performed a factory-reset on compromised devices that hampered forensic investigations.
- [Bad Rabbit](https://attack.mitre.org/software/S0606) has used an executable that installs a modified bootloader to prevent normal boot-up.
- [TrickBot](https://attack.mitre.org/software/S0266) module "Trickboot" can write or erase the UEFI/BIOS firmware of a compromised device.

## How you would notice

- **Windows:** Firmware flash utility invoked with elevated privileges followed by raw access to firmware device path or changes to boot configuration.
- **Linux:** Direct write access to /dev/mem or /sys/firmware combined with usage of firmware flashing utilities (e.g., flashrom).
- **macOS:** EFI updates executed via system processes or binaries outside of expected patch windows or using unsigned firmware packages.

## What helps

- **Boot Integrity:** Check the integrity of the existing BIOS and device firmware to determine if it is vulnerable to modification.
- **Privileged Account Management:** Prevent attacker access to privileged accounts or access necessary to replace system firmware.
- **Update Software:** Patch the BIOS and other firmware as necessary to prevent successful use of known vulnerabilities.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1495](https://attack.mitre.org/techniques/T1495) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | User Account Permissions, Software Update |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
