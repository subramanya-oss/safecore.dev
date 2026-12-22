---
title: Input Injection
subtitle: They fake keyboard or mouse input.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:simulates
laptop:your session
gear:acts as you
:::

## How it works

Attackers may simulate keystrokes on a victim’s computer by various means to perform any type of action on behalf of the user, such as launching the command interpreter using keyboard shortcuts,  typing an inline script to be executed, or interacting directly with a GUI-based application.  These actions can be preprogrammed into attacker tooling or executed through physical devices such as Human Interface Devices (HIDs).

For example, attackers have used tooling that monitors the Windows message loop to detect when a user visits bank-specific URLs. If detected, the tool then simulates keystrokes to open the developer console or select the address bar, pastes malicious JavaScript from the clipboard, and executes it - enabling manipulation of content within the browser, such as replacing bank account numbers during transactions.

::: details The longer story
Attackers have also used malicious USB devices to emulate keystrokes that launch PowerShell, leading to the download and execution of malware from attacker-controlled servers.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: simulates"]) --> B["your session"]
    B --> C["acts as you"]
    B -. "you can notice it in" .-> D[/"Drive Creation"/]
    A -. "you can limit it with" .-> E{{"Execution Prevention"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Drive Creation
- Process Creation
- Command Execution
- Script Execution

## Where it has shown up

- FIN7 has used malicious USBs to emulate keystrokes to launch PowerShell to download and execute malware from the attacker's server.

## How you would notice

- **Windows:** Detects suspicious USB HID device enumeration and keystroke injection patterns, such as rapid sequences of input with no user context, scripts executed through simulated keystrokes, or rogue devices presenting themselves as keyboards.
- **Linux:** Detects USB HID device enumeration under `/sys/bus/usb/devices/` and rapid keystroke injection resulting in command execution such as bash or Python scripts launched without interactive user activity.
- **macOS:** Detects abnormal HID device enumeration via I/O Registry (ioreg -p IOUSB) and keystroke injection targeting AppleScript, osascript, or PowerShell equivalents. Defender correlates new USB device connections with rapid script execution.

## What helps

- **Execution Prevention:** Denylist scripting and use application control where appropriate. For example, PowerShell Constrained Language mode can be used to restrict access to sensitive or otherwise dangerous language elements such as those used to execute arbitrary Windows APIs or files (e.g., `Add-Type`).
- **Limit Hardware Installation:** Limit the use of USB devices and removable media within a network.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1674](https://attack.mitre.org/techniques/T1674) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | Executable Allowlisting, Executable Denylisting |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, macOS, Linux |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
