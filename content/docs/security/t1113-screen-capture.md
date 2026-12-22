---
title: Screen Capture
subtitle: They take pictures of your screen.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
eye:snaps
laptop:your screen
file:screenshot
:::

## How it works

Attackers may attempt to take screen captures of the desktop to gather information over the course of an operation. Screen capturing functionality may be included as a feature of a remote access tool used in post-compromise operations. Taking a screenshot is also typically possible through native utilities or API calls, such as `CopyFromScreen`, `xwd`, or `screencapture`.

## The flow

```mermaid
flowchart TD
    A(["Attacker: snaps"]) --> B["your screen"]
    B --> C["screenshot"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) is capable of capturing screenshots on Windows and macOS systems. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can take a screenshot of the current desktop. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can drop a mouse-logger that will take small screenshots around at each click and then send back to the server. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) takes automated screenshots of the infected machine. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can take screenshots on compromised hosts. |

## What to collect so you can see it

- Process Creation
- Module Load

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers captured screenshots of devices using `nircmd` console through the command `nircmd.exe “savescreenshot C:\Windows\Temp\imagetmp.png`.
- [APT28](https://attack.mitre.org/groups/G0007) has used tools to take screenshots from victims.
- [APT39](https://attack.mitre.org/groups/G0087) has used a screen capture utility to take screenshots on a compromised host.

## How you would notice

- **Windows:** Unusual use of screen capture APIs (e.g., CopyFromScreen) or command-line tools to write image files to disk.
- **macOS:** Invocation of built-in commands like screencapture or use of undocumented APIs from suspicious parent processes.
- **Linux:** Use of tools like xwd or import to generate screenshots, especially under non-GUI parent processes.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1113](https://attack.mitre.org/techniques/T1113) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
