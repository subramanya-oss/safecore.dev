---
title: Shared Modules
subtitle: They make a program load their shared library.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:their library
gear:a program
bug:runs inside
:::

## How it works

Attackers may execute malicious payloads via loading shared modules. Shared modules are executable files that are loaded into processes to provide access to reusable code, such as specific custom functions or invoking OS API functions (i.e., [Native API](/docs/security/t1106-native-api)).

Attackers may use this functionality as a way to execute arbitrary payloads on a victim system. For example, attackers can modularize functionality of their malware into shared objects that perform various functions such as managing C2 network communications or execution of specific actions on objective.

::: details The longer story
The Linux & macOS module loader can load and execute shared objects from arbitrary local paths. This functionality resides in `dlfcn.h` in functions such as `dlopen` and `dlsym`. Although macOS can execute `.so` files, common practice uses `.dylib` files.

The Windows module loader can be instructed to load DLLs from arbitrary local paths and arbitrary Universal Naming Convention (UNC) network paths. This functionality resides in `NTDLL.dll` and is part of the Windows [Native API](/docs/security/t1106-native-api) which is called from functions like `LoadLibrary` at run time.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: their library"]) --> B["a program"]
    B --> C["runs inside"]
    B -. "you can notice it in" .-> D[/"Module Load"/]
    A -. "you can limit it with" .-> E{{"Execution Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | [Vidar](https://attack.mitre.org/software/S9050) has loaded and executed common Windows DLLs during execution. |
| [Metamorfo](https://attack.mitre.org/software/S0455) | Malware | [Metamorfo](https://attack.mitre.org/software/S0455) had used AutoIt to load and execute the DLL payload. |
| [Stuxnet](https://attack.mitre.org/software/S0603) | Malware | [Stuxnet](https://attack.mitre.org/software/S0603) calls LoadLibrary then executes exports from a DLL. |
| [Bumblebee](https://attack.mitre.org/software/S1039) | Malware | [Bumblebee](https://attack.mitre.org/software/S1039) can use `LoadLibrary` to attempt to execute GdiPlus.dll. |
| [Astaroth](https://attack.mitre.org/software/S0373) | Malware | [Astaroth](https://attack.mitre.org/software/S0373) uses the LoadLibraryExW() function to load additional modules. |

## What to collect so you can see it

- Module Load
- Process Creation
- Process Metadata
- File Creation

## Where it has shown up

- [Mustang Panda](https://attack.mitre.org/groups/G0129) has leveraged `LoadLibrary` to load DLLs.
- [Astaroth](https://attack.mitre.org/software/S0373) uses the LoadLibraryExW() function to load additional modules.
- [Attor](https://attack.mitre.org/software/S0438)'s dispatcher can execute additional plugins by loading the respective DLLs.

## How you would notice

- **Windows:** A process (often LOLBin or user-launched program) loads a DLL from a user-writable/UNC/Temp path or unsigned/invalid signer. Within a short window the DLL is (a) newly written to disk, (b) spawned as follow-on execution (rundll32/regsvr32), or (c) establishes outbound C2.
- **Linux:** A process loads a shared object (.so) via dlopen/LD_PRELOAD/open from non-standard or temporary locations (e.g., /tmp, /dev/shm), especially shortly after that .so is written or fetched, or linked via manipulated environment variables (LD_PRELOAD/LD_LIBRARY_PATH).
- **macOS:** A process loads a non-system .dylib/.so via dyld (dlopen/dlsym) from user-writable locations (~/Library, /tmp) or after the library was recently created/downloaded, often followed by network egress or persistence.

## What helps

- **Execution Prevention:** Identify and block potentially malicious software executed through this technique by using application control tools capable of preventing unknown modules from being loaded.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1129](https://attack.mitre.org/techniques/T1129) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | Executable Allowlisting, Executable Denylisting |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
