---
title: Process Injection
subtitle: They slip their code inside another running program.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:their code
gear:trusted program
mask:hides there
:::

## How it works

Attackers may inject code into processes to evade process-based defenses as well as possibly elevate privileges. Process injection is a method of executing arbitrary code in the address space of a separate live process. Running code in the context of another process may allow access to the process's memory, system/network resources, and possibly elevated privileges. Execution via process injection may also evade detection from security products since the execution is masked under a legitimate process.

There are many different ways to inject code into a process, many of which abuse legitimate functionalities. These implementations exist for every major OS but are typically platform specific.

::: details The longer story
More sophisticated samples may perform multiple process injections to segment modules and further evade detection, utilizing named pipes or other inter-process communication (IPC) mechanisms as a communication channel.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: their code"]) --> B["trusted program"]
    B --> C["hides there"]
    B -. "you can notice it in" .-> D[/"Process Access"/]
    A -. "you can limit it with" .-> E{{"Behavior Prevention on Endpoint"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) contains multiple modules for injecting into processes, such as `Invoke-PSInject`. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can inject shellcode directly into Excel.exe or a specific process. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can migrate into another process using reflective DLL injection. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) has a command to hide itself by injecting into another process. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has injected [Latrodectus](https://attack.mitre.org/software/S1160) into the Explorer.exe process on comrpomised hosts. |

## What to collect so you can see it

- Process Access
- Module Load
- OS API Execution
- Process Creation

## The different ways

- **Dynamic-link Library Injection** (T1055.001): Attackers may inject dynamic-link libraries (DLLs) into processes to evade process-based defenses as well as possibly elevate privileges.
- **Portable Executable Injection** (T1055.002): Attackers may inject portable executables (PE) into processes to evade process-based defenses as well as possibly elevate privileges.
- **Thread Execution Hijacking** (T1055.003): Attackers may inject malicious code into hijacked processes to evade process-based defenses as well as possibly elevate privileges.
- **Asynchronous Procedure Call** (T1055.004): Attackers may inject malicious code into processes via the asynchronous procedure call (APC) queue to evade process-based defenses as well as possibly elevate privileges.
- **Thread Local Storage** (T1055.005): Attackers may inject malicious code into processes via thread local storage (TLS) callbacks to evade process-based defenses as well as possibly elevate privileges.
- **Ptrace System Calls** (T1055.008): Attackers may inject malicious code into processes via ptrace (process trace) system calls to evade process-based defenses as well as possibly elevate privileges.
- **Proc Memory** (T1055.009): Attackers may inject malicious code into processes via the /proc filesystem to evade process-based defenses as well as possibly elevate privileges.
- **Extra Window Memory Injection** (T1055.011): Attackers may inject malicious code into a process via Extra Window Memory (EWM) to evade process-based defenses as well as possibly elevate privileges.
- **Process Hollowing** (T1055.012): Attackers may inject malicious code into suspended and hollowed processes to evade process-based defenses.
- **Process Doppelgänging** (T1055.013): Attackers may inject malicious code into a process via process doppelgänging to evade process-based defenses as well as possibly elevate privileges.
- **VDSO Hijacking** (T1055.014): Attackers may inject malicious code into processes via VDSO hijacking to evade process-based defenses as well as possibly elevate privileges.
- **ListPlanting** (T1055.015): Attackers may abuse list-view controls to inject malicious code into hijacked processes to evade process-based defenses as well as possibly elevate privileges.

## Where it has shown up

- During the [2015 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0028), [Sandworm Team](https://attack.mitre.org/groups/G0034) loaded [BlackEnergy](https://attack.mitre.org/software/S0089) into svchost.exe, which then launched iexplore.exe for their C2.
- During the [3CX Supply Chain Attack](https://attack.mitre.org/campaigns/C0057), [AppleJeus](https://attack.mitre.org/groups/G1049)'s VEILEDSIGNAL uses process injection to inject the C2 communication module code in the first found process instance of Chrome, Firefox, or Edge web browsers. It also monitors the established named pipe and re-injects the C2 communication module if necessary.
- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) included injecting code into the AAA and Crash Dump processes on infected Cisco ASA devices.

## How you would notice

- **Windows:** Detects process injection by correlating memory manipulation API calls (e.g., VirtualAllocEx, WriteProcessMemory), suspicious thread creation (e.g., CreateRemoteThread), and unusual DLL loads within another process's context.
- **Linux:** Detects ptrace- or memfd-based process injection through audit logs capturing system calls (e.g., ptrace, mmap) targeting running processes along with suspicious file descriptors or memory writes.
- **macOS:** Detects memory-based injection by monitoring `task_for_pid`, `mach_vm_write`, and dylib injection patterns through `DYLD_INSERT_LIBRARIES` or manual memory mapping.

## What helps

- **Behavior Prevention on Endpoint:** Some endpoint security solutions can be configured to block some types of process injection based on common sequences of behavior that occur during the injection process. For example, on Windows 10, Attack Surface Reduction (ASR) rules may prevent Office applications from code injection.
- **Privileged Account Management:** Use Yama (ex: /proc/sys/kernel/yama/ptrace_scope) to mitigate ptrace based process injection by restricting the use of ptrace to privileged users only. Other mitigation controls involve the deployment of security kernel modules that provide advanced access control and process restrictions such as SELinux, grsecurity, and AppArmor.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1055](https://attack.mitre.org/techniques/T1055) |
| **Tactic** | [Privilege Escalation](/docs/security/tactic-privilege-escalation), [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AA Identity and access control |
| **D3FEND** | Process Analysis, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
