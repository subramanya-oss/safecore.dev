---
title: Inhibit System Recovery
subtitle: They wipe backups and recovery tools so you cannot bounce back.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
trash:deletes
db:backups
lock:no way back
:::

## How it works

Attackers may delete or remove built-in data and turn off services designed to aid in the recovery of a corrupted system to prevent recovery. This may deny access to available backups and recovery options.

Operating systems may contain features that can help fix corrupted systems, such as a backup catalog, volume shadow copies, and automatic repair features. Attackers may disable or delete system recovery features to augment the effects of [Data Destruction](/docs/security/t1485-data-destruction) and [Data Encrypted for Impact](/docs/security/t1486-data-encrypted-for-impact). Furthermore, attackers may disable recovery notifications, then corrupt backups.

::: details The longer story
A number of native Windows utilities have been used by attackers to disable or delete system recovery features:

* `vssadmin.exe` can be used to delete all volume shadow copies on a system - `vssadmin.exe delete shadows /all /quiet`

* [Windows Management Instrumentation](/docs/security/t1047-windows-management-instrumentation) can be used to delete volume shadow copies - `wmic shadowcopy delete`

* `wbadmin.exe` can be used to delete the Windows Backup Catalog - `wbadmin.exe delete catalog -quiet`

* `bcdedit.exe` can be used to disable automatic Windows recovery features by modifying boot configuration data - `bcdedit.exe /set {default} bootstatuspolicy ignoreallfailures & bcdedit /set {default} recoveryenabled no`

* `REAgentC.exe` can be used to disable Windows Recovery Environment (WinRE) repair/recovery options of an infected system

* `diskshadow.exe` can be used to delete all volume shadow copies on a system - `diskshadow delete shadows all`

On network devices, attackers may use [Disk Wipe](/docs/security/t1561-disk-wipe) to delete backup firmware images and reformat the file system, then [System Shutdown/Reboot](/docs/security/t1529-system-shutdown-reboot) to reload the device. Together this activity may leave network devices completely inoperable and inhibit recovery operations.

On ESXi servers, attackers may delete or encrypt snapshots of virtual machines to support [Data Encrypted for Impact](/docs/security/t1486-data-encrypted-for-impact), preventing them from being leveraged as backups (e.g., via ` vim-cmd vmsvc/snapshot.removeall`).

Attackers may also delete “online” backups that are connected to their network – whether via network storage media or through folders that sync to cloud services. In cloud environments, attackers may disable versioning and backup policies and delete snapshots, database backups, machine images, and prior versions of objects designed to be used in disaster recovery scenarios.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: deletes"]) --> B["backups"]
    B --> C["no way back"]
    B -. "you can notice it in" .-> D[/"File Deletion"/]
    A -. "you can limit it with" .-> E{{"Data Backup"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can can remove all system restore points. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) can delete system restore points through the command `cmd.exe /c vssadmin delete shadows /for=c: /all /quiet”`. |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) can execute `vssadmin.exe delete shadows /all /quiet` to remove volume shadow copies and can disable High Availability (HA) and Distributed Resource Scheduler (DRS) in vCenter clusters. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has deleted Volume Shadow Copies through the use of `vssadmin delete shadows /all /quiet` and `wmic shadowcopy delete`. [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has also inhibited system recovery by stopping backup services, disabling endpoint protection agents and remote access tools. |
| [REvil](https://attack.mitre.org/software/S0496) | Malware | [REvil](https://attack.mitre.org/software/S0496) can use vssadmin to delete volume shadow copies and bcdedit to disable recovery features. |

## What to collect so you can see it

- File Deletion
- Command Execution
- Snapshot Deletion
- Process Creation

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers deleted Windows Volume Shadow Copies using `vssadmin delete shadows`.
- [BlackByte](https://attack.mitre.org/groups/G1043) resized and deleted volume shadow copy files to prevent system recovery after encryption.
- [Medusa Group](https://attack.mitre.org/groups/G1051) has deleted recovery files such as shadow copies using `vssadmin.exe`.

## How you would notice

- **Windows:** Process chains that use native utilities (vssadmin, wbadmin, diskshadow, bcdedit, REAgentC, wmic) with arguments to delete shadow copies, disable recovery, or remove backup catalogs
- **Linux:** Shell utilities or scripts deleting `/etc/systemd/system/rescue.target`, `/etc/fstab` backups, or `/boot/efi` partitions; chattr used to block snapshot auto-recovery
- **ESXi:** ESXi shell or vim-cmd execution that deletes all VM snapshots using vmsvc/snapshot.removeall or rm on snapshot paths

## What helps

- **Data Backup:** Consider implementing IT disaster recovery plans that contain procedures for taking regular data backups that can be used to restore organizational data. Ensure backups are stored off system and is protected from common methods attackers may use to gain access and destroy the backups to prevent recovery. In cloud environments, enable versioning on storage objects where possible, and copy backups to other accounts or regions to isolate them from the original copies. On ESXi servers, ensure that disk images and snapshots of virtual machines are regularly taken, with copies stored off system.
- **Execution Prevention:** Consider using application control configured to block execution of utilities such as `diskshadow.exe` that may not be required for a given system or network to prevent potential misuse by attackers.
- **Operating System Configuration:** Consider technical controls to prevent the disabling of services or deletion of files involved in system recovery. Additionally, ensure that WinRE is enabled using the following command: `reagentc /enable`.
- **User Account Management:** Limit the user accounts that have access to backups to only those required. In AWS environments, consider using Service Control Policies to restrict API calls to delete backups, snapshots, and images.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1490](https://attack.mitre.org/techniques/T1490) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | PR.DS Data security, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Executable Allowlisting, Executable Denylisting, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, ESXi, IaaS, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
