---
title: Boot or Logon Autostart Execution
subtitle: They add their program to the list that starts automatically.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:adds itself
list:startup list
power:every boot
:::

## How it works

Attackers may configure system settings to automatically execute a program during system boot or logon to maintain persistence or gain higher-level privileges on compromised systems. Operating systems may have mechanisms for automatically running a program on system boot or account logon. These mechanisms may include automatically executing programs that are placed in specially designated directories or are referenced by repositories that store configuration information, such as the Windows Registry. An attacker may achieve the same goal by modifying or extending features of the kernel.

Since some boot or logon autostart programs run with higher privileges, an attacker may use these to elevate privileges.

## The flow

```mermaid
flowchart TD
    A(["Attacker: adds itself"]) --> B["startup list"]
    B --> C["every boot"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can persist by modifying a .LNK file to include a backdoor. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can establish a LNK file in the startup folder for persistence. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) adds itself to the startup folder or adds itself to the Registry key `SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run` for persistence. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can add itself to the Registry key `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` for persistence. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194)'s `Install-SSP` Persistence module can be used to establish by installing a SSP DLL. |

## What to collect so you can see it

- Process Creation
- File Modification
- Windows Registry Key Modification
- File Creation

## The different ways

- **Registry Run Keys / Startup Folder** (T1547.001): Attackers may achieve persistence by adding a program to a startup folder or referencing it with a Registry run key.
- **Authentication Package** (T1547.002): Attackers may abuse authentication packages to execute DLLs when the system boots.
- **Time Providers** (T1547.003): Attackers may abuse time providers to execute DLLs when the system boots.
- **Winlogon Helper DLL** (T1547.004): Attackers may abuse features of Winlogon to execute DLLs and/or executables when a user logs in.
- **Security Support Provider** (T1547.005): Attackers may abuse security support providers (SSPs) to execute DLLs when the system boots.
- **Kernel Modules and Extensions** (T1547.006): Attackers may modify the kernel to automatically execute programs on system boot.
- **Re-opened Applications** (T1547.007): Attackers may modify plist files to automatically run an application when a user logs in.
- **LSASS Driver** (T1547.008): Attackers may modify or add LSASS drivers to obtain persistence on compromised systems.
- **Shortcut Modification** (T1547.009): Attackers may create or modify shortcuts that can execute a program during system boot or user login.
- **Port Monitors** (T1547.010): Attackers may use port monitors to run an attacker supplied DLL during system boot for persistence or privilege escalation.
- **Print Processors** (T1547.012): Attackers may abuse print processors to run malicious DLLs during system boot for persistence and/or privilege escalation.
- **XDG Autostart Entries** (T1547.013): Attackers may add or modify XDG Autostart Entries to execute malicious programs or commands when a user’s desktop environment is loaded at login.
- **Active Setup** (T1547.014): Attackers may achieve persistence by adding a Registry key to the Active Setup of the local machine.
- **Login Items** (T1547.015): Attackers may add login items to execute upon user login to gain persistence or escalate privileges.

## Where it has shown up

- [APT42](https://attack.mitre.org/groups/G1044) has modified the Registry to maintain persistence.
- [BoxCaon](https://attack.mitre.org/software/S0651) established persistence by setting the `HKEY_CURRENT_USER\Software\Microsoft\Windows NT\CurrentVersion\Windows\load` registry key to point to its executable.
- [Dtrack](https://attack.mitre.org/software/S0567)’s RAT makes a persistent target file with auto execution on the host start.

## How you would notice

- **Windows:** Correlation of registry key modification for Run/RunOnce with abnormal parent-child process relationships and outlier execution at user logon or system startup
- **Linux:** Correlates creation/modification of systemd service files or /etc/init.d scripts with outlier process behavior during boot
- **macOS:** Observes creation or modification of LaunchAgent/LaunchDaemon property list files combined with anomalous plist payload execution after user logon

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1547](https://attack.mitre.org/techniques/T1547) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence), [Privilege Escalation](/docs/security/tactic-privilege-escalation) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows, Network Devices |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
