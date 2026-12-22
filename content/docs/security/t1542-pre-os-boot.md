---
title: Pre-OS Boot
subtitle: They hide in code that runs before the operating system.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:implants
chip:boot firmware
power:starts first
:::

## How it works

Attackers may abuse Pre-OS Boot mechanisms as a way to establish persistence on a system. During the booting process of a computer, firmware and various startup services are loaded before the operating system. These programs control flow of execution before the operating system takes control.

Attackers may overwrite data in boot drivers or firmware such as BIOS (Basic Input/Output System) and The Unified Extensible Firmware Interface (UEFI) to persist on systems at a layer below the operating system. This can be particularly difficult to detect as malware at this level will not be detected by host software-based defenses.

## The flow

```mermaid
flowchart TD
    A(["Attacker: implants"]) --> B["boot firmware"]
    B --> C["starts first"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [TrickBot](https://attack.mitre.org/software/S0266) | Malware | [TrickBot](https://attack.mitre.org/software/S0266) can implant malicious code into a compromised device's firmware. |
| [WhisperGate](https://attack.mitre.org/software/S0689) | Malware | [WhisperGate](https://attack.mitre.org/software/S0689) overwrites the MBR with a bootloader component that performs destructive wiping operations on hard drives and displays a fake ransom note when the host boots. |
| [Carberp](https://attack.mitre.org/software/S0484) | Malware | [Carberp](https://attack.mitre.org/software/S0484) has installed a bootkit on the system to maintain persistence. |
| [FinFisher](https://attack.mitre.org/software/S0182) | Malware | Some [FinFisher](https://attack.mitre.org/software/S0182) variants incorporate an MBR rootkit. |
| [Cyclops Blink](https://attack.mitre.org/software/S0687) | Malware | [Cyclops Blink](https://attack.mitre.org/software/S0687) has maintained persistence by patching legitimate device firmware when it is downloaded, including that of WatchGuard devices. |

## What to collect so you can see it

- Process Creation
- File Modification
- File Creation
- Drive Access

## The different ways

- **System Firmware** (T1542.001): Attackers may modify system firmware to persist on systems.The BIOS (Basic Input/Output System) and The Unified Extensible Firmware Interface (UEFI) or Extensible Firmware Interface (EFI) are examples of system firmware that operate as the software interface between the operating system and hardware of a computer.
- **Component Firmware** (T1542.002): Attackers may modify component firmware to persist on systems.
- **Bootkit** (T1542.003): Attackers may use bootkits to persist on systems.
- **ROMMONkit** (T1542.004): Attackers may abuse the ROM Monitor (ROMMON) by loading an unauthorized firmware with attacker code to provide persistent access and manipulate device behavior that is difficult to detect.
- **TFTP Boot** (T1542.005): Attackers may abuse netbooting to load an unauthorized network device operating system from a Trivial File Transfer Protocol (TFTP) server.

## How you would notice

- **Windows:** Unusual modification of boot records (MBR, VBR) or EFI partitions not associated with legitimate patch cycles or OS upgrades. Registry or WMI events associated with firmware update tools executed from unexpected parent processes. API calls (e.g., DeviceIoControl) writing directly to raw disk sectors. Subsequent abnormal boot configuration changes followed by unsigned driver loads.
- **Linux:** Detection of writes to /boot or EFI directories outside of expected package manager updates. Monitoring kernel log and auditd events for attempts to overwrite bootloader binaries (e.g., grub, shim). Unexpected execution of efibootmgr or dd writing to /dev/sdX devices followed by boot parameter changes.
- **macOS:** Abnormal modification of EFI firmware binaries in /System/Library/CoreServices/ or NVRAM parameters not associated with OS updates. Unified logs capturing calls to bless or nvram commands executed from untrusted parent processes. Sudden unsigned kext loads after EFI variable tampering.

## What helps

- **Audit:** Perform audits or scans of systems, permissions, insecure software, insecure configurations, etc. to identify potential weaknesses.
- **Boot Integrity:** Use Trusted Platform Module technology and a secure or trusted boot process to prevent system integrity from being compromised. Check the integrity of the existing BIOS or EFI to determine if it is vulnerable to modification.
- **Limit Access to Resource Over Network:** Prevent access to file shares, remote access to systems, unnecessary services. Mechanisms to limit access may include use of network concentrators, RDP gateways, etc.
- **Privileged Account Management:** Ensure proper permissions are in place to help prevent attacker access to privileged accounts necessary to perform these actions
- **Update Software:** Patch the BIOS and EFI as necessary.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1542](https://attack.mitre.org/techniques/T1542) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence), [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, Network Isolation, User Account Permissions, Software Update |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
