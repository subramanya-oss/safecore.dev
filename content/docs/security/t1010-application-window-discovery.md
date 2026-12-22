---
title: Application Window Discovery
subtitle: They look at which windows are open to learn what you are doing.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
eye:peeks
laptop:open windows
list:your apps
:::

## How it works

Attackers may attempt to get a listing of open application windows. Window listings could convey information about how the system is used. For example, information about application windows could be used to identify potential data to collect as well as identifying security tooling ([Security Software Discovery](/docs/security/t1518-software-discovery)) to evade.

Attackers typically abuse system features for this type of enumeration. For example, they may gather information through native system features such as [Command and Scripting Interpreter](/docs/security/t1059-command-and-scripting-interpreter) commands and [Native API](/docs/security/t1106-native-api) functions.

## The flow

```mermaid
flowchart TD
    A(["Attacker: peeks"]) --> B["open windows"]
    B --> C["your apps"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can enumerate the active Window during keylogging through execution of `GetActiveWindowTitle`. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can list all windows on victim systems. |
| [QuasarRAT](https://attack.mitre.org/software/S0262) | Tool | [APT-C-36](https://attack.mitre.org/groups/G0099) used a customized version of [QuasarRAT](https://attack.mitre.org/software/S0262) to monitor browser windows for strings relating to specific Colombian financial institutions. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can enumerate windows and child windows on a compromised host. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) has the ability to enumerate windows on a compromised host. |

## What to collect so you can see it

- Command Execution
- Process Creation
- Process Access
- OS API Execution

## Where it has shown up

- [HEXANE](https://attack.mitre.org/groups/G1001) has used a PowerShell-based keylogging tool to capture the window title.
- [Lazarus Group](https://attack.mitre.org/groups/G0032) malware IndiaIndia obtains and sends to its C2 server the title of the window for each running process. The KilaAlfa keylogger also reports the title of the window in the foreground.
- [Volt Typhoon](https://attack.mitre.org/groups/G1017) has collected window title information from compromised systems.

## How you would notice

- **Windows:** Processes using Win32 API calls (e.g., EnumWindows, GetForegroundWindow) or scripting tools (e.g., PowerShell, VBScript) to enumerate open windows. These often appear with reconnaissance or data collection TTPs.
- **Linux:** Scripted or binary usage of X11 utilities (e.g., xdotool, wmctrl) or direct /proc/*/window mappings to discover open GUI windows and active desktops.
- **macOS:** Processes that use AppleScript, `CGWindowListCopyWindowInfo`, or `NSRunningApplication` APIs to list active application windows and foreground processes.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1010](https://attack.mitre.org/techniques/T1010) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
