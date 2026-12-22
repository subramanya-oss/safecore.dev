---
title: System Shutdown/Reboot
subtitle: They shut down or restart machines to disrupt work.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:orders
power:off
flame:work stops
:::

## How it works

Attackers may shut down/reboot systems to interrupt access to, or aid in the destruction of, those systems. Operating systems may contain commands to initiate a shutdown/reboot of a machine or network device. In some cases, these commands may also be used to initiate a shutdown/reboot of a remote computer or network device via [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) (e.g. `reload`). They may also include shutdown/reboot of a virtual machine via hypervisor / cloud consoles or command line tools.

Shutting down or rebooting systems may disrupt access to computer resources for legitimate users while also impeding incident response/recovery.

::: details The longer story
Attackers may also use Windows API functions, such as `InitializeSystemShutdownExW` or `ExitWindowsEx`, to force a system to shut down or reboot. Alternatively, the `NtRaiseHardError`or `ZwRaiseHardError` Windows API functions with the `ResponseOption` parameter set to `OptionShutdownSystem` may deliver a “blue screen of death” (BSOD) to a system. In order to use these API functions, an attacker may need to acquire `SeShutdownPrivilege` (e.g., via [Access Token Manipulation](/docs/security/t1134-access-token-manipulation)).

In some cases, the system may not be able to boot again.

Attackers may attempt to shut down/reboot a system after impacting it in other ways, such as [Disk Structure Wipe](/docs/security/t1561-disk-wipe) or [Inhibit System Recovery](/docs/security/t1490-inhibit-system-recovery), to hasten the intended effects on system availability.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: orders"]) --> B["off"]
    B --> C["work stops"]
    B -. "you can notice it in" .-> D[/"Host Status"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can shutdown and restart remote devices. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) has used the `shutdown`command to shut down and/or restart the victim system. |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) can initiate a reboot of the backup server to hinder recovery. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has conducted clean shutdowns of running VMs in ESXI environments using `vim-cmd vmsvc/power.off <vmid> > /dev/null 2>&1`. [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has also forcibly terminated running VM processes using `esxcli vm process kill --type=force --world-id=<world_id> > /dev/null 2>&1`. |
| [Latrodectus](https://attack.mitre.org/software/S1160) | Malware | [Latrodectus](https://attack.mitre.org/software/S1160) has the ability to restart compromised hosts. |

## What to collect so you can see it

- Host Status
- Command Execution
- Process Creation

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers forced victim devices to reboot to finalize destruction of impacted systems.
- [APT37](https://attack.mitre.org/groups/G0067) has used malware that will issue the command `shutdown /r /t 1` to reboot a system after wiping its MBR.
- [APT38](https://attack.mitre.org/groups/G0082) has used a custom MBR wiper named BOOTWRECK, which will initiate a system reboot after wiping the victim's MBR.

## How you would notice

- **Windows:** Correlate process execution of shutdown/reboot commands (e.g., shutdown.exe, restart-computer) with host status change logs (Event IDs 1074, 6006) and absence of related administrative context (e.g., user not in Helpdesk group).
- **Linux:** Detect 'shutdown', 'reboot', or 'systemctl poweroff' executions with auditd/syslog and absence of scheduled maintenance windows or approved user context.
- **macOS:** Identify use of 'shutdown', 'reboot', or 'osascript' system shutdown invocations within unified logs and track unexpected shutdown sequences initiated by GUI or script. Cross-reference with user activity or absence thereof.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1529](https://attack.mitre.org/techniques/T1529) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
