---
title: Power Settings
subtitle: They change power settings so the machine does not sleep or reboot.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:changes
power:stays on
bug:keeps running
:::

## How it works

Attackers may impair a system's ability to hibernate, reboot, or shut down to extend access to infected machines. When a computer enters a dormant state, some or all software and hardware may cease to operate which can disrupt malicious activity.

Attackers may abuse system utilities and configuration settings to maintain access by preventing machines from entering a state, such as standby, that can terminate malicious activity.

::: details The longer story
For example, `powercfg` controls all configurable power system settings on a Windows system and can be abused to prevent an infected host from locking or shutting down. Attackers may also extend system lock screen timeout settings. Other relevant settings, such as disk and hibernate timeout, can be similarly abused to keep the infected machine running even if no user is active.

Aware that some malware cannot survive system reboots, attackers may entirely delete files used to invoke system shut down or reboot.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: changes"]) --> B["stays on"]
    B --> C["keeps running"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Line Dancer](https://attack.mitre.org/software/S1186) | Malware | [Line Dancer](https://attack.mitre.org/software/S1186) can modify the crash dump process on infected machines to skip crash dump generation and proceed directly to device reboot for both persistence and forensic evasion purposes. |
| [Line Runner](https://attack.mitre.org/software/S1188) | Malware | [Line Runner](https://attack.mitre.org/software/S1188) used CVE-2024-20353 to trigger victim devices to reboot, in the process unzipping and installing the [Line Dancer](https://attack.mitre.org/software/S1186) payload. |

## What to collect so you can see it

- Process Creation
- File Modification
- Command Execution

## Where it has shown up

- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) involved exploitation of CVE-2024-20353 to force a victim Cisco ASA to reboot, triggering the automated unzipping and execution of the [Line Runner](https://attack.mitre.org/software/S1188) implant.
- [Line Dancer](https://attack.mitre.org/software/S1186) can modify the crash dump process on infected machines to skip crash dump generation and proceed directly to device reboot for both persistence and forensic evasion purposes.
- [Line Runner](https://attack.mitre.org/software/S1188) used CVE-2024-20353 to trigger victim devices to reboot, in the process unzipping and installing the [Line Dancer](https://attack.mitre.org/software/S1186) payload.

## How you would notice

- **Windows:** Monitor command execution of powercfg.exe with arguments modifying sleep, hibernate, or display timeouts. Abnormal or repeated modifications to power settings outside administrative baselines may indicate persistence attempts. Correlate process creation with registry and system configuration changes to build behavioral chains.
- **Linux:** Detect execution of system utilities (systemctl, systemd-inhibit, systemdsleep) modifying sleep or hibernate behavior. Abnormal edits to system configuration files (e.g., /etc/systemd/sleep.conf) should be correlated with process execution to identify persistence techniques.
- **macOS:** Monitor pmset command executions altering sleep/hibernate/standby parameters. Unexpected modifications to /Library/Preferences/SystemConfiguration/com.apple.PowerManagement.plist or similar files should be correlated with process activity.

## What helps

- **Audit:** Periodically inspect systems for abnormal and unexpected power settings that may indicate malicious activty.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1653](https://attack.mitre.org/techniques/T1653) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | Platform Monitoring |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, Linux, macOS, Network Devices |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
