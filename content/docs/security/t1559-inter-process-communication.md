---
title: Inter-Process Communication
subtitle: They use the channels programs use to talk, to run code.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:message
link:between programs
gear:runs it
:::

## How it works

Attackers may abuse inter-process communication (IPC) mechanisms for local code or command execution. IPC is typically used by processes to share data, communicate with each other, or synchronize execution. IPC is also commonly used to avoid situations such as deadlocks, which occur when processes are stuck in a cyclic waiting pattern.

Attackers may abuse IPC to execute arbitrary code or commands. IPC mechanisms may differ depending on OS, but typically exists in a form accessible through programming languages/libraries or native interfaces such as Windows [Dynamic Data Exchange](/docs/security/t1559-inter-process-communication) or [Component Object Model](/docs/security/t1559-inter-process-communication). Linux environments support several different IPC mechanisms, two of which being sockets and pipes. Higher level execution mediums, such as those of [Command and Scripting Interpreter](/docs/security/t1059-command-and-scripting-interpreter)s, may also use underlying IPC mechanisms. Attackers may also use [Remote Services](/docs/security/t1021-remote-services) such as [Distributed Component Object Model](/docs/security/t1021-remote-services) to facilitate remote IPC execution.

## The flow

```mermaid
flowchart TD
    A(["Attacker: message"]) --> B["between programs"]
    B --> C["runs it"]
    B -. "you can notice it in" .-> D[/"Process Access"/]
    A -. "you can limit it with" .-> E{{"Application Developer Guidance"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can insert malicious shellcode into Excel.exe using a `Microsoft.Office.Interop` object. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can use the `ITaskService`, `ITaskDefinition` and `ITaskSettings` COM interfaces to schedule a task. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has executed via the use of `subprocess.run` and fed input through standard input `stdin` which acted as a pipe to send data from the parent process and the child process `sys.executable` within memory. |
| [TrickBot](https://attack.mitre.org/software/S0266) | Malware | [TrickBot](https://attack.mitre.org/software/S0266) used COM to setup scheduled task for persistence. |
| [Latrodectus](https://attack.mitre.org/software/S1160) | Malware | [Latrodectus](https://attack.mitre.org/software/S1160) can use the Windows Component Object Model (COM) to set scheduled tasks. |

## What to collect so you can see it

- Process Access
- Named Pipe Metadata
- Process Creation
- File Access

## The different ways

- **Component Object Model** (T1559.001): Attackers may use the Windows Component Object Model (COM) for local code execution.
- **Dynamic Data Exchange** (T1559.002): Attackers may use Windows Dynamic Data Exchange (DDE) to execute arbitrary commands.
- **XPC Services** (T1559.003): Attackers can provide malicious content to an XPC service daemon for local code execution. macOS uses XPC services for basic inter-process communication between various processes, such as between the XPC Service daemon and third-party application privileged helper tools.

## Where it has shown up

- During the [3CX Supply Chain Attack](https://attack.mitre.org/campaigns/C0057), [AppleJeus](https://attack.mitre.org/groups/G1049)'s VEILEDSIGNAL creates and listens on a Windows named pipe to exchange messages between modules.
- During [Operation MidnightEclipse](https://attack.mitre.org/campaigns/C0048), threat actors wrote output to stdout then piped it to bash for execution.
- [Cyclops Blink](https://attack.mitre.org/software/S0687) has the ability to create a pipe to enable inter-process communication.

## How you would notice

- **Windows:** Detects anomalous use of COM, DDE, or named pipes for execution. Correlates creation or access of IPC mechanisms (e.g., named pipes, COM objects) with unusual parent-child process relationships or code injection patterns (e.g., Office spawning cmd.exe via DDE).
- **Linux:** Detects abuse of UNIX domain sockets, pipes, or message queues for unauthorized code execution. Correlates unexpected socket creation with suspicious binaries, abnormal shell pipelines, or injected processes establishing IPC channels.
- **macOS:** Detects anomalous use of Mach ports, Apple Events, or XPC services for inter-process execution or code injection. Focuses on unexpected processes attempting to send privileged Apple Events (e.g., automation scripts injecting into security-sensitive apps).

## What helps

- **Application Developer Guidance:** Enable the Hardened Runtime capability when developing applications. Do not include the `com.apple.security.get-task-allow` entitlement with the value set to any variation of true.
- **Application Isolation and Sandboxing:** Ensure all COM alerts and Protected View are enabled.
- **Behavior Prevention on Endpoint:** On Windows 10, enable Attack Surface Reduction (ASR) rules to prevent DDE attacks and spawning of child processes from Office programs.
- **Disable or Remove Feature or Program:** Registry keys specific to Microsoft Office feature control security can be set to disable automatic DDE/OLE execution. Microsoft also created, and enabled by default, Registry keys to completely disable DDE execution in Word and Excel.
- **Privileged Account Management:** Modify Registry settings (directly or using Dcomcnfg.exe) in `HKEY_LOCAL_MACHINE\\SOFTWARE\\Classes\\AppID\\{AppID_GUID}` associated with the process-wide security of individual COM applications. Modify Registry settings (directly or using Dcomcnfg.exe) in `HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Ole` associated with system-wide security defaults for all COM applications that do no set their own process-wide security.
- **Software Configuration:** Consider disabling embedded files in Office programs, such as OneNote, that do not work with Protected View.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1559](https://attack.mitre.org/techniques/T1559) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | PR.PS Platform security, DE.CM Continuous monitoring, PR.AA Identity and access control |
| **D3FEND** | Process Analysis, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
