---
title: Virtual Machine Discovery
subtitle: They look for virtual machines.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:asks
box:virtual machines
list:inventory
:::

## How it works

An attacker may attempt to enumerate running virtual machines (VMs) after gaining access to a host or hypervisor. For example, attackers may enumerate a list of VMs on an ESXi hypervisor using a [Hypervisor CLI](/docs/security/t1059-command-and-scripting-interpreter) such as `esxcli` or `vim-cmd` (e.g. `esxcli vm process list or vim-cmd vmsvc/getallvms`). Attackers may also directly use a graphical user interface, such as VMware vCenter, to view virtual machines on a host.

Attackers may use the information from [Virtual Machine Discovery](/docs/security/t1673-virtual-machine-discovery) during discovery to shape follow-on behaviors. Subsequently discovered VMs may be leveraged for follow-on activities such as [Service Stop](/docs/security/t1489-service-stop) or [Data Encrypted for Impact](/docs/security/t1486-data-encrypted-for-impact).

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["virtual machines"]
    B --> C["inventory"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) can detect virtual machine environments including ESXi hosts, datacenters, and clusters within vCenter environments. |
| [PureCrypter](https://attack.mitre.org/software/S9019) | Malware | [PureCrypter](https://attack.mitre.org/software/S9019) can identify virtual machines by querying the WMI object Win32_ComputerSystem for manufacturer and model and check it against the regular expression Microsoft/VMWare/Virtual. |
| [VIRTUALPITA](https://attack.mitre.org/software/S1217) | Malware | [VIRTUALPITA](https://attack.mitre.org/software/S1217) can target specific guest virtual machines for script execution. |
| [MiniBus](https://attack.mitre.org/software/S9060) | Malware | [MiniBus](https://attack.mitre.org/software/S9060) has the ability to identify processes associated with virtual machine utilities. |
| [Cheerscrypt](https://attack.mitre.org/software/S1096) | Malware | Cheerscrypt has leveraged `esxcli vm process list` to gather a list of running virtual machines to terminate them. |

## What to collect so you can see it

- Command Execution
- Process Creation

## Where it has shown up

- [UNC3886](https://attack.mitre.org/groups/G1048) has used scripts to enumerate ESXi hypervisors and their guest VMs.
- Cheerscrypt has leveraged `esxcli vm process list` to gather a list of running virtual machines to terminate them.
- [MiniBus](https://attack.mitre.org/software/S9060) has the ability to identify processes associated with virtual machine utilities.

## How you would notice

- **ESXi:** Monitor for execution of hypervisor management commands such as `esxcli vm process list` or `vim-cmd vmsvc/getallvms` that enumerate virtual machines. Defenders observe unexpected users issuing VM listing commands outside normal administrative workflows.
- **Linux:** Detects attempts to enumerate VMs via hypervisor tools like `virsh`, `VBoxManage`, or `qemu-img`. Defender correlates suspicious command invocations with parent process lineage and unexpected users.
- **Windows:** Detects enumeration of VMs using PowerShell (`Get-VM`), VMware Workstation (`vmrun.exe`), or Hyper-V (`VBoxManage.exe`). Defender observes suspicious command lines executed by unexpected users or outside normal administrative sessions.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1673](https://attack.mitre.org/techniques/T1673) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
