---
title: System Time Discovery
subtitle: They check the clock and time zone, often to time their moves.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
clock:system time
list:when to act
:::

## How it works

An attacker may gather the system time and/or time zone settings from a local or remote system. The system time is set and stored by services, such as the Windows Time Service on Windows or `systemsetup` on macOS. These time settings may also be synchronized between systems and services in an enterprise network, typically accomplished with a network time server within a domain.

System time information may be gathered in a number of ways, such as with [Net](https://attack.mitre.org/software/S0039) on Windows by performing `net time \\hostname` to gather the system time on a remote system. The victim's time zone may also be inferred from the current system time or gathered by using `w32tm /tz`. In addition, attackers can discover device uptime through functions such as `GetTickCount()` to determine how long it has been since the system booted up.

::: details The longer story
On network devices, [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) commands such as `show clock detail` can be used to see the current time configuration. On ESXi servers, `esxcli system clock get` can be used for the same purpose.

In addition, system calls – such as `time()` – have been used to collect the current time on Linux devices. On macOS systems, attackers may use commands such as `systemsetup -gettimezone` or `timeIntervalSinceNow` to gather current time zone information or current date and time.

This information could be useful for performing other techniques, such as executing a file with a [Scheduled Task/Job](/docs/security/t1053-scheduled-task-job), or to discover locality information based on time zone to assist in victim targeting (i.e. [System Location Discovery](/docs/security/t1614-system-location-discovery)). Attackers may also use knowledge of system time as part of a time bomb, or delaying execution until a specified date/time.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["system time"]
    B --> C["when to act"]
    B -. "you can notice it in" .-> D[/"Scheduled Job Metadata"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can collect start time information from a compromised host. |
| [AsyncRAT](https://attack.mitre.org/software/S1087) | Tool | [AsyncRAT](https://attack.mitre.org/software/S1087) can check whether the current system hour and day of the week are within operating hours defined it its configuration. |
| [Net](https://attack.mitre.org/software/S0039) | Tool | The `net time` command can be used in [Net](https://attack.mitre.org/software/S0039) to determine the local or remote system time. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) gathers the local system time from the victim’s machine. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) can identify the system time on a targeted host. |

## What to collect so you can see it

- Scheduled Job Metadata
- Process Creation
- Command Execution
- OS API Execution

## Where it has shown up

- During [C0015](https://attack.mitre.org/campaigns/C0015), the threat actors used the command `net view /all time` to gather the local time of a compromised network.
- During [Operation CuckooBees](https://attack.mitre.org/campaigns/C0012), the threat actors used the `net time` command as part of their advanced reconnaissance.
- During [Operation Wocao](https://attack.mitre.org/campaigns/C0014), threat actors used the `time` command to retrieve the current time of a compromised system.

## How you would notice

- **Windows:** Untrusted or unusual process/script (cmd.exe, powershell.exe, w32tm.exe, net.exe, custom binaries) queries system time/timezone (e.g., w32tm /tz, net time \\host, Get-TimeZone, GetTickCount API) and (optionally) is followed within a short window by time-based scheduling or conditional execution (e.g., schtasks /create, at.exe, PowerShell Start-Sleep with large values).
- **Linux:** A process (often spawned by a shell, interpreter, or malware implant) executes time discovery via commands (date, timedatectl, hwclock, cat /etc/timezone, /proc/uptime) or direct syscalls (time(), clock_gettime) and is (optionally) followed by scheduled task creation/modification (crontab, at) or conditional sleep logic.
- **macOS:** Process/script execution of systemsetup -gettimezone, date, ioreg, or API usage (timeIntervalSinceNow, gettimeofday) followed by time-based scheduling (launchd plist modification) or sleep-based execution.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1124](https://attack.mitre.org/techniques/T1124) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
