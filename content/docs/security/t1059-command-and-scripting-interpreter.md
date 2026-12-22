---
title: Command and Scripting Interpreter
subtitle: They use a command line or scripting language to give orders.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:types
server:the system
gear:obeys
:::

## How it works

Attackers may abuse command and script interpreters to execute commands, scripts, or binaries. These interfaces and languages provide ways of interacting with computer systems and are a common feature across many different platforms. Most systems come with some built-in command-line interface and scripting capabilities, for example, macOS and Linux distributions include some flavor of [Unix Shell](/docs/security/t1059-command-and-scripting-interpreter) while Windows installations include the [Windows Command Shell](/docs/security/t1059-command-and-scripting-interpreter) and [PowerShell](/docs/security/t1059-command-and-scripting-interpreter).

There are also cross-platform interpreters such as [Python](/docs/security/t1059-command-and-scripting-interpreter), as well as those commonly associated with client applications such as [JavaScript](/docs/security/t1059-command-and-scripting-interpreter) and [Visual Basic](/docs/security/t1059-command-and-scripting-interpreter).

::: details The longer story
Attackers may abuse these technologies in various ways as a means of executing arbitrary commands. Commands and scripts can be embedded in [Initial Access](https://attack.mitre.org/tactics/TA0001) payloads delivered to victims as lure documents or as secondary payloads downloaded from an existing C2. Attackers may also execute commands through interactive terminals/shells, as well as use various [Remote Services](/docs/security/t1021-remote-services) to achieve remote Execution.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: types"]) --> B["the system"]
    B --> C["obeys"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Antivirus/Antimalware"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) uses a command-line interface to interact with systems. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can use PowerShell to execute commands. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) has a module for loading and executing PowerShell scripts. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) has the ability to execute JavaScript remotely. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can use cmd.exe for execution. |

## What to collect so you can see it

- Process Creation
- Command Execution
- User Account Authentication

## The different ways

- **PowerShell** (T1059.001): Attackers may abuse PowerShell commands and scripts for execution.
- **AppleScript** (T1059.002): Attackers may abuse AppleScript for execution.
- **Windows Command Shell** (T1059.003): Attackers may abuse the Windows command shell for execution.
- **Unix Shell** (T1059.004): Attackers may abuse Unix shell commands and scripts for execution.
- **Visual Basic** (T1059.005): Attackers may abuse Visual Basic (VB) for execution.
- **Python** (T1059.006): Attackers may abuse Python commands and scripts for execution.
- **JavaScript** (T1059.007): Attackers may abuse various implementations of JavaScript for execution.
- **Network Device CLI** (T1059.008): Attackers may abuse scripting or built-in command line interpreters (CLI) on network devices to execute malicious command and payloads.
- **Cloud API** (T1059.009): Attackers may abuse cloud APIs to execute malicious commands.
- **AutoHotKey & AutoIT** (T1059.010): Attackers may execute commands and perform malicious tasks using AutoIT and AutoHotKey automation scripts.
- **Lua** (T1059.011): Attackers may abuse Lua commands and scripts for execution.
- **Hypervisor CLI** (T1059.012): Attackers may abuse hypervisor command line interpreters (CLIs) to execute malicious commands.
- **Container CLI/API** (T1059.013): Attackers may abuse built-in CLI tools or API calls to execute malicious commands in containerized environments.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code to create a reverse shell callback on an Amazon Web Services hosted system.
- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) included the attacker executing command line interface (CLI) commands.
- During [Cutting Edge](https://attack.mitre.org/campaigns/C0029), threat actors used Perl scripts to enable the deployment of the THINSPOOL shell script dropper and for enumerating host data.

## How you would notice

- **Windows:** Detects the execution of scripting or command interpreters (e.g., powershell.exe, cmd.exe, wscript.exe) outside expected administrative time windows or from abnormal user contexts, often followed by encoded/obfuscated arguments or secondary execution events.
- **Linux:** Detects use of shell interpreters (e.g., bash, sh, python, perl) initiated by users or processes not normally executing them, especially when chaining suspicious utilities like netcat, curl, or ssh.
- **macOS:** Detects launch of command-line interpreters via Terminal, Automator, or hidden `osascript`, especially when parent process lineage deviates from user-initiated applications.

## What helps

- **Antivirus/Antimalware:** Anti-virus can be used to automatically quarantine suspicious files.
- **Audit:** Inventory systems for unauthorized command and scripting interpreter installations.
- **Behavior Prevention on Endpoint:** On Windows 10, enable Attack Surface Reduction (ASR) rules to prevent [Visual Basic](/docs/security/t1059-command-and-scripting-interpreter) and [JavaScript](/docs/security/t1059-command-and-scripting-interpreter) scripts from executing potentially malicious downloaded content.
- **Code Signing:** Where possible, only permit execution of signed scripts.
- **Disable or Remove Feature or Program:** Disable or remove any unnecessary or unused shells or interpreters.
- **Execution Prevention:** Use application control where appropriate. For example, PowerShell Constrained Language mode can be used to restrict access to sensitive or otherwise dangerous language elements such as those used to execute arbitrary Windows APIs or files (e.g., `Add-Type`).
- **Limit Software Installation:** Prevent user installation of unrequired command and scripting interpreters.
- **Privileged Account Management:** When PowerShell is necessary, consider restricting PowerShell execution policy to administrators. Be aware that there are methods of bypassing the PowerShell execution policy, depending on environment configuration. PowerShell JEA (Just Enough Administration) may also be used to sandbox administration and limit what commands admins/users can execute through remote PowerShell sessions.
- **Restrict Web-Based Content:** Script blocking extensions can help prevent the execution of scripts and HTA files that may commonly be used during the exploitation process. For malicious code served up through ads, adblockers can help prevent that code from executing in the first place.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1059](https://attack.mitre.org/techniques/T1059) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | File Analysis, Platform Monitoring, Process Analysis, Executable Allowlisting, Executable Denylisting, User Account Permissions, Network Traffic Filtering |
| **ATLAS** | [Command and Scripting Interpreter](https://atlas.mitre.org/techniques/AML.T0050) |
| **Platforms** | Containers, ESXi, IaaS, Identity Provider, Linux, macOS, Network Devices, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
