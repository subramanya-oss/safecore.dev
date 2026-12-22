---
title: Device Driver Discovery
subtitle: They check which drivers are installed.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
chip:drivers
list:what is there
:::

## How it works

Attackers may attempt to enumerate local device drivers on a victim host. Information about device drivers may highlight various insights that shape follow-on behaviors, such as the function/purpose of the host, present security tools (i.e. [Security Software Discovery](/docs/security/t1518-software-discovery)) or other defenses (e.g., [Virtualization/Sandbox Evasion](/docs/security/t1497-virtualization-sandbox-evasion)), as well as potential exploitable vulnerabilities (e.g., [Exploitation for Privilege Escalation](/docs/security/t1068-exploitation-for-privilege-escalation)).

Many OS utilities may provide information about local device drivers, such as `driverquery.exe` and the `EnumDeviceDrivers()` API function on Windows. Information about device drivers (as well as associated services, i.e., [System Service Discovery](/docs/security/t1007-system-service-discovery)) may also be available in the Registry.

::: details The longer story
On Linux/macOS, device drivers (in the form of kernel modules) may be visible within `/dev` or using utilities such as `lsmod` and `modinfo`.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["drivers"]
    B --> C["what is there"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Remsec](https://attack.mitre.org/software/S0125) | Malware | [Remsec](https://attack.mitre.org/software/S0125) has a plugin to detect active drivers of some security products. |
| [HOPLIGHT](https://attack.mitre.org/software/S0376) | Malware | [HOPLIGHT](https://attack.mitre.org/software/S0376) can enumerate device drivers located in the registry at `HKLM\Software\WBEM\WDM`. |
| [INC Ransomware](https://attack.mitre.org/software/S1139) | Malware | [INC Ransomware](https://attack.mitre.org/software/S1139) can verify the presence of specific drivers on compromised hosts including Microsoft Print to PDF and Microsoft XPS Document Writer. |

## What to collect so you can see it

- Process Creation
- File Access
- Windows Registry Key Modification
- Command Execution

## Where it has shown up

- [Medusa Group](https://attack.mitre.org/groups/G1051) has queried drivers on the victim device through the command `driverquery`.
- [HOPLIGHT](https://attack.mitre.org/software/S0376) can enumerate device drivers located in the registry at `HKLM\Software\WBEM\WDM`.
- [INC Ransomware](https://attack.mitre.org/software/S1139) can verify the presence of specific drivers on compromised hosts including Microsoft Print to PDF and Microsoft XPS Document Writer.

## How you would notice

- **Windows:** Monitor for suspicious usage of driver enumeration utilities (driverquery.exe) or API calls such as EnumDeviceDrivers(). Registry queries against HKLM\SYSTEM\CurrentControlSet\Services and HardwareProfiles that are abnormal may also indicate attempts to discover installed drivers and services. Correlate command execution, process creation, and registry access to build a behavioral chain of driver discovery.
- **Linux:** Detect attempts to enumerate kernel modules through lsmod, modinfo, or inspection of /proc/modules and /dev entries. Focus on unusual execution contexts such as unprivileged users or processes outside expected administrative workflows.
- **macOS:** Detect loading or inspection of kernel extensions (kextstat, kextfind) and file access to /System/Library/Extensions/. Monitor unexpected usage of these utilities by non-administrative users or scripts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1652](https://attack.mitre.org/techniques/T1652) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
