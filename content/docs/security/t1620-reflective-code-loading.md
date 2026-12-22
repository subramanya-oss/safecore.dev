---
title: Reflective Code Loading
subtitle: They load code straight into memory, never touching the disk.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:code
chip:memory only
eye:no file to find
:::

## How it works

Attackers may reflectively load code into a process to conceal the execution of malicious payloads. Reflective loading involves allocating then executing payloads directly within the memory of the process, vice creating a thread or process backed by a file path on disk (e.g., [Shared Modules](/docs/security/t1129-shared-modules)).

Reflectively loaded payloads may be compiled binaries, anonymous files (only present in RAM), or just snubs of fileless executable code (ex: position-independent shellcode). For example, the `Assembly.Load()` method executed by [PowerShell](/docs/security/t1059-command-and-scripting-interpreter) may be abused to load raw code into the running process.

::: details The longer story
Reflective code injection is very similar to [Process Injection](/docs/security/t1055-process-injection) except that the “injection” loads code into the processes’ own memory instead of that of a separate process. Reflective loading may evade process-based detections since the execution of the arbitrary code may be masked within a legitimate or otherwise benign process. Reflectively loading payloads directly into memory may also avoid creating files or other artifacts on disk, while also enabling malware to keep these payloads encrypted (or otherwise obfuscated) until execution.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: code"]) --> B["memory only"]
    B --> C["no file to find"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can run a .NET executable within the memory of a sacrificial process by loading the CLR. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has used reflective loading to execute malicious DLLs. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194) reflectively loads a Windows PE file into a process. |
| [Donut](https://attack.mitre.org/software/S0695) | Tool | [Donut](https://attack.mitre.org/software/S0695) can generate code modules that enable in-memory execution of VBScript, JScript, EXE, DLL, and dotNET payloads. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154)'s `execute-assembly` command can run a .NET executable within the memory of a sacrificial process by loading the CLR. |

## What to collect so you can see it

- Process Creation
- Module Load
- OS API Execution
- Script Execution

## Where it has shown up

- During the [3CX Supply Chain Attack](https://attack.mitre.org/campaigns/C0057), [AppleJeus](https://attack.mitre.org/groups/G1049) leverages the publicly available open-source project DAVESHELL to convert PE-COFF files to position-independent code to reflectively load the payload into memory.
- During [SharePoint ToolShell Exploitation](https://attack.mitre.org/campaigns/C0058), threat actors reflectively loaded payloads using `System.Reflection.Assembly.Load`.
- [APT38](https://attack.mitre.org/groups/G0082) has configured malicious payloads to reflectively load using the macOS `NSCreateObjectFileImageFromMemory` API. [APT38](https://attack.mitre.org/groups/G0082) has also reflectively loaded .NET DLLs to bypass disk-based detection.

## How you would notice

- **Windows:** Detect anomalous chains of memory allocation and execution inside the same process (e.g., VirtualAlloc → memcpy → VirtualProtect → CreateThread). Unlike process injection, reflective code loading does not perform cross-process memory writes — the suspicious activity occurs entirely within the process’s own PID context.
- **Linux:** Monitor for in-process mmap + mprotect + execve/execveat activity where memory permissions are changed from writable to executable inside the same process without a corresponding ELF on disk.
- **macOS:** Suspicious calls to dlopen(), dlsym(), or mmap with RWX flags in processes that do not typically perform dynamic module loading. Monitor anonymous memory regions executed by user processes.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1620](https://attack.mitre.org/techniques/T1620) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
