---
title: Trusted Developer Utilities Proxy Execution
subtitle: They run their code through a trusted developer tool.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:their code
wrench:build tool
shield:trusted, so allowed
:::

## How it works

Attackers may take advantage of trusted developer utilities to proxy execution of malicious payloads. There are many utilities used for software development related tasks that can be used to execute code in various forms to assist in development, debugging, and reverse engineering. These utilities may often be signed with legitimate certificates that allow them to execute on a system and proxy execution of malicious code through a trusted process that effectively bypasses application control solutions.

Smart App Control is a feature of Windows that blocks applications it considers potentially malicious from running by verifying unsigned applications against a known safe list from a Microsoft cloud service before executing them. However, attackers may use "reputation hijacking" to abuse an operating system’s trust of safe, signed applications that support the execution of arbitrary code. By leveraging [Trusted Developer Utilities Proxy Execution](/docs/security/t1127-trusted-developer-utilities-proxy-execution) to run their malicious code, attackers may bypass Smart App Control protections.

## The flow

```mermaid
flowchart TD
    A(["Attacker: their code"]) --> B["build tool"]
    B --> C["trusted, so allowed"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use built-in modules to abuse trusted utilities like MSBuild.exe. |
| [PlugX](https://attack.mitre.org/software/S0013) | Malware | A version of [PlugX](https://attack.mitre.org/software/S0013) loads as shellcode within a .NET Framework project using msbuild.exe, presumably to bypass application control techniques. |
| [NOOPLDR](https://attack.mitre.org/software/S9025) | Malware | [NOOPLDR](https://attack.mitre.org/software/S9025) can be executed via MSBuild. |

## What to collect so you can see it

- Process Creation
- Module Load
- File Creation
- Network Connection Creation

## The different ways

- **MSBuild** (T1127.001): Attackers may use MSBuild to proxy execution of code through a trusted Windows utility.
- **ClickOnce** (T1127.002): Attackers may use ClickOnce applications (.appref-ms and .application files) to proxy execution of code through a trusted Windows utility.
- **JamPlus** (T1127.003): Attackers may use JamPlus to proxy the execution of a malicious script.

## How you would notice

- **Windows:** A trusted/signed developer utility (parent) is executed in a non-developer context and (a) spawns suspicious children (e.g., powershell.exe, cmd.exe, rundll32.exe, regsvr32.exe, wscript.exe), (b) loads unsigned/user-writable DLLs, (c) writes and then runs a new PE from user-writable paths, and/or (d) immediately makes outbound network connections.

## What helps

- **Disable or Remove Feature or Program:** Specific developer utilities may not be necessary within a given environment and should be removed if not used.
- **Execution Prevention:** Certain developer utilities should be blocked or restricted if not required.
- **Restrict Web-Based Content:** Consider disabling software installation or execution from the internet via developer utilities.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1127](https://attack.mitre.org/techniques/T1127) |
| **Tactic** | [Execution](/docs/security/tactic-execution), [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | Executable Allowlisting, Executable Denylisting, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
