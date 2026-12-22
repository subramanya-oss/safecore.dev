---
title: Local Storage Discovery
subtitle: They look at local disks and volumes.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
chip:local storage
list:what is there
:::

## How it works

Attackers may enumerate local drives, disks, and/or volumes and their attributes like total or free space and volume serial number. This can be done to prepare for ransomware-related encryption, to perform [Lateral Movement](https://attack.mitre.org/tactics/TA0109), or as a precursor to [Direct Volume Access](/docs/security/t1006-direct-volume-access).

On ESXi systems, attackers may use [Hypervisor CLI](/docs/security/t1059-command-and-scripting-interpreter) commands such as `esxcli` to list storage connected to the host as well as `.vmdk` files.

::: details The longer story
On Windows systems, attackers can use `wmic logicaldisk get` to find information about local network drives. They can also use `Get-PSDrive` in PowerShell to retrieve drives and may additionally use Windows API functions such as `GetDriveType`.

Linux has commands such as `parted`, `lsblk`, `fdisk`, `lshw`, and `df` that can list information about disk partitions such as size, type, file system types, and free space. The command `diskutil` on MacOS can be used to list disks while `system_profiler SPStorageDataType` can additionally show information such as a volume’s mount path, file system, and the type of drive in the system.

Infrastructure as a Service (IaaS) cloud providers also have commands for storage discovery such as `describe volume` in AWS, `gcloud compute disks list` in GCP, and `az disk list` in Azure.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["local storage"]
    B --> C["what is there"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can collect information related to a compromised host, including a list of drives. |
| [AsyncRAT](https://attack.mitre.org/software/S1087) | Tool | [AsyncRAT](https://attack.mitre.org/software/S1087) can check the disk size through the values obtained with `DeviceInfo.` |
| [CrackMapExec](https://attack.mitre.org/software/S0488) | Tool | [CrackMapExec](https://attack.mitre.org/software/S0488) can enumerate the system drives and associated system name. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can gather information on the mapped drives and system volume serial number. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) uses the Delphi methods `Sysutils::DiskSize` and `GlobalMemoryStatusEx` to collect disk size and physical memory as part of the malware's anti-analysis checks for running in a virtualized environment. |

## What to collect so you can see it

- Process Creation
- Command Execution
- User Account Authentication

## Where it has shown up

- During [C0017](https://attack.mitre.org/campaigns/C0017), [APT41](https://attack.mitre.org/groups/G0096) issued `ping -n 1 ((cmd /c dir c:\|findstr Number).split()[-1]+` commands to find the volume serial number of compromised systems.
- During [Operation Wocao](https://attack.mitre.org/campaigns/C0014), threat actors discovered the local disks attached to the system and their hardware information including manufacturer and model.
- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) used `fsutil` to check available free space before executing actions that might create large files on disk.

## How you would notice

- **Windows:** Drive enumeration using PowerShell (`Get-PSDrive`), `wmic logicaldisk`, or Win32 API indicative of local volume enumeration by non-admin users or executed outside of baseline system inventory scripts.
- **Linux:** Abnormal use of `lsblk`, `fdisk -l`, `lshw -class disk`, or `parted` by non-admin users or within non-interactive shells suggests suspicious disk enumeration activity.
- **macOS:** Disk enumeration via `diskutil list` or `system_profiler SPStorageDataType` run outside of user login or not associated with system inventory tools

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1680](https://attack.mitre.org/techniques/T1680) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, IaaS, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
