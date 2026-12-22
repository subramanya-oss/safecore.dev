---
title: Disk Wipe
subtitle: They wipe whole disks.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:wiper
chip:the disk
flame:unbootable
:::

## How it works

Attackers may wipe or corrupt raw disk data on specific systems or in large numbers in a network to interrupt availability to system and network resources. With direct write access to a disk, attackers may attempt to overwrite portions of disk data. Attackers may opt to wipe arbitrary portions of disk data and/or wipe disk structures like the master boot record (MBR). A complete wipe of all disk sectors may be attempted.

To maximize impact on the target organization in operations where network-wide availability interruption is the goal, malware used for wiping disks may have worm-like features to propagate across a network by leveraging additional techniques like [Valid Accounts](/docs/security/t1078-valid-accounts), [OS Credential Dumping](/docs/security/t1003-os-credential-dumping), and [SMB/Windows Admin Shares](/docs/security/t1021-remote-services).

::: details The longer story
On network devices, attackers may wipe configuration files and other data from the device using [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) commands such as `erase`.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: wiper"]) --> B["the disk"]
    B --> C["unbootable"]
    B -. "you can notice it in" .-> D[/"Drive Modification"/]
    A -. "you can limit it with" .-> E{{"Data Backup"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Diskpart](https://attack.mitre.org/software/S9002) | Tool | [Diskpart](https://attack.mitre.org/software/S9002) can be used to delete a partition or a volume. [Diskpart](https://attack.mitre.org/software/S9002) can also be used to remove all partitions or volume formatting from the selected disk. |
| [RawDisk](https://attack.mitre.org/software/S0364) | Tool | [RawDisk](https://attack.mitre.org/software/S0364) was used in [Shamoon](https://attack.mitre.org/software/S0140) to help overwrite components of disk structure like the MBR and disk partitions. |
| [cipher.exe](https://attack.mitre.org/software/S1205) | Tool | [cipher.exe](https://attack.mitre.org/software/S1205) can be used to overwrite deleted data in specified folders. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) has deleted all files in the Mozilla directory using the following command: `/c del /q /f /s C:\Users\User\AppData\Roaming\Mozilla\firefox*`. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has used a wipe feature that writes 64 MB chunks of data to a targeted drive to exhaust all free space and overwrites previously deleted file content, reducing recovery capabilities. |

## What to collect so you can see it

- Drive Modification
- Command Execution
- User Account Metadata
- Driver Load

## The different ways

- **Disk Content Wipe** (T1561.001): Attackers may erase the contents of storage devices on specific systems or in large numbers in a network to interrupt availability to system and network resources.
- **Disk Structure Wipe** (T1561.002): Attackers may corrupt or wipe the disk data structures on a hard drive necessary to boot a system; targeting specific critical systems or in large numbers in a network to interrupt availability to system and network resources.

## How you would notice

- **Windows:** Unusual direct disk access attempts (e.g., use of \\.\PhysicalDrive notation), abnormal writes to MBR/boot sectors, and installation of kernel drivers that grant raw disk access. Correlate anomalous process creation with disk modification attempts and driver loads.
- **Linux:** Processes invoking destructive commands (dd, shred, wipe) with raw device targets (e.g., /dev/sda, /dev/nvme0n1). Detect direct writes to disk partitions and abnormal superblock or bootloader modifications. Correlate shell execution with subsequent block device I/O.
- **macOS:** Abnormal invocation of diskutil, asr, or low-level APIs (IOKit) to erase/partition drives. Correlate process execution with unified log entries showing destructive disk operations.

## What helps

- **Data Backup:** Consider implementing IT disaster recovery plans that contain procedures for taking regular data backups that can be used to restore organizational data. Ensure backups are stored off system and is protected from common methods attackers may use to gain access and destroy the backups to prevent recovery.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1561](https://attack.mitre.org/techniques/T1561) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | PR.DS Data security |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows, Network Devices |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
