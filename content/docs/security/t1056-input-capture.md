---
title: Input Capture
subtitle: They record what you type or enter.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
eye:watches
laptop:your typing
key:your password
:::

## How it works

Attackers may use methods of capturing user input to obtain credentials or collect information. During normal system usage, users often provide credentials to various different locations, such as login pages/portals or system dialog boxes. Input capture mechanisms may be transparent to the user (e.g. [Credential API Hooking](/docs/security/t1056-input-capture)) or rely on deceiving the user into providing input into what they believe to be a genuine service (e.g. [Web Portal Capture](/docs/security/t1056-input-capture)).

## The flow

```mermaid
flowchart TD
    A(["Attacker: watches"]) --> B["your typing"]
    B --> C["your password"]
    B -. "you can notice it in" .-> D[/"File Access"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) includes keylogging capabilities for Windows, Linux, and macOS systems. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) has a keylogging capability. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) uses a keylogger to capture keystrokes it then sends back to the server after it is stopped. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) has a command for keylogging. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) has modules for keystroke logging and capturing credentials from spoofed Outlook authentication messages. |

## What to collect so you can see it

- File Access
- Process Access
- File Modification
- OS API Execution

## The different ways

- **Keylogging** (T1056.001): Attackers may log user keystrokes to intercept credentials as the user types them.
- **GUI Input Capture** (T1056.002): Attackers may mimic common operating system GUI components to prompt users for credentials with a seemingly legitimate prompt.
- **Web Portal Capture** (T1056.003): Attackers may install code on externally facing portals, such as a VPN login page, to capture and transmit credentials of users who attempt to log into the service.
- **Credential API Hooking** (T1056.004): Attackers may hook into Windows application programming interface (API) functions and Linux system functions to collect user credentials.

## Where it has shown up

- [Leviathan](https://attack.mitre.org/groups/G0065) captured submitted multfactor authentication codes and other technical artifacts related to remote access sessions during [Leviathan Australian Intrusions](https://attack.mitre.org/campaigns/C0049).
- [Versa Director Zero Day Exploitation](https://attack.mitre.org/campaigns/C0039) intercepted and harvested credentials from user logins to compromised devices.
- [APT39](https://attack.mitre.org/groups/G0087) has used tools to capture mouse movements.

## How you would notice

- **Windows:** Monitors for abnormal process behavior and API calls like SetWindowsHookEx, GetAsyncKeyState, or device input polling commonly used for keystroke logging.
- **Linux:** Detects use of tools/scripts accessing input devices like /dev/input/* or evdev via suspicious processes lacking GUI context.
- **macOS:** Monitors for TCC-bypassing or unauthorized access to input services like IOHIDSystem or Quartz Event Services used in keylogging or screen monitoring.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1056](https://attack.mitre.org/techniques/T1056) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access), [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
