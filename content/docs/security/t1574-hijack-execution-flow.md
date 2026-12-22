---
title: Hijack Execution Flow
subtitle: They make a normal program load their code instead of the real one.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:fake part
gear:normal program
bug:runs theirs
:::

## How it works

Attackers may execute their own malicious payloads by hijacking the way operating systems run programs. Hijacking execution flow can be for the purposes of persistence, since this hijacked execution may reoccur over time. Attackers may also use these mechanisms to elevate privileges or evade defenses, such as application control or other restrictions on execution.

There are many ways an attacker may hijack the flow of execution, including by manipulating how the operating system locates programs to be executed. How the operating system locates libraries to be used by a program can also be intercepted. Locations where the operating system looks for programs/resources, such as file directories and in the case of Windows the Registry, could also be poisoned to include malicious payloads.

## The flow

```mermaid
flowchart TD
    A(["Attacker: fake part"]) --> B["normal program"]
    B --> C["runs theirs"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Application Developer Guidance"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) contains modules that can discover and exploit path interception opportunities in the PATH environment variable. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has used search order hijacking to load a malicious payload DLL as a dependency to a benign application packaged in the same ISO. [Brute Ratel C4](https://attack.mitre.org/software/S1063) has loaded a malicious DLL by spoofing the name of the legitimate Version.DLL and placing it in the same folder as the digitally-signed Microsoft binary OneDriveUpdater.exe. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194) contains a collection of Privesc-PowerUp modules that can discover and exploit path interception opportunities in the PATH environment variable. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can be launched by using DLL search order hijacking in which the wrapper DLL is placed in the same folder as explorer.exe and loaded during startup into the Windows Explorer process instead of the legitimate library. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) has the ability to use DLL side-loading for execution. |

## What to collect so you can see it

- Process Creation
- Module Load
- File Modification
- Windows Registry Key Modification

## The different ways

- **DLL** (T1574.001): Attackers may abuse dynamic-link library files (DLLs) to achieve persistence, escalate privileges, and evade defenses.
- **Dylib Hijacking** (T1574.004): Attackers may execute their own payloads by placing a malicious dynamic library (dylib) with an expected name in a path a victim application searches at runtime.
- **Executable Installer File Permissions Weakness** (T1574.005): Attackers may execute their own malicious payloads by hijacking the binaries used by an installer.
- **Dynamic Linker Hijacking** (T1574.006): Attackers may execute their own malicious payloads by hijacking environment variables the dynamic linker uses to load shared libraries.
- **Path Interception by PATH Environment Variable** (T1574.007): Attackers may execute their own malicious payloads by hijacking environment variables used to load libraries.
- **Path Interception by Search Order Hijacking** (T1574.008): Attackers may execute their own malicious payloads by hijacking the search order used to load other programs.
- **Path Interception by Unquoted Path** (T1574.009): Attackers may execute their own malicious payloads by hijacking vulnerable file path references.
- **Services File Permissions Weakness** (T1574.010): Attackers may execute their own malicious payloads by hijacking the binaries used by services.
- **Services Registry Permissions Weakness** (T1574.011): Attackers may execute their own malicious payloads by hijacking the Registry entries used by services.
- **COR_PROFILER** (T1574.012): Attackers may use the COR_PROFILER environment variable to hijack the execution flow of programs that load the .NET CLR.
- **KernelCallbackTable** (T1574.013): Attackers may abuse the KernelCallbackTable of a process to hijack its execution flow to run their own payloads.
- **AppDomainManager** (T1574.014): Attackers may execute their own malicious payloads by hijacking how the .NET AppDomainManager loads assemblies.

## Where it has shown up

- During [C0017](https://attack.mitre.org/campaigns/C0017), [APT41](https://attack.mitre.org/groups/G0096) established persistence by loading malicious libraries via modifications to the Import Address Table (IAT) within legitimate Microsoft binaries.
- [Pikabot Distribution February 2024](https://attack.mitre.org/campaigns/C0036) used a tampered legitimate executable, `grepWinNP3.exe`, for its first stage [Pikabot](https://attack.mitre.org/software/S1145) loader, modifying the open-source tool to execute malicious code when launched.
- [COATHANGER](https://attack.mitre.org/software/S1105) will remove and write malicious shared objects associated with legitimate system functions such as `read(2)`.

## How you would notice

- **Windows:** Unusual modifications to service binary paths, registry keys, or DLL load paths resulting in alternate execution flow. Defender observes registry key modifications, suspicious file writes into system directories, and processes loading libraries from abnormal paths.
- **Linux:** Attacker manipulation of shared library paths, environment variables, or replacement of service binaries. Defender observes suspicious modifications in /etc/ld.so.preload, service config changes, or file writes replacing existing executables.
- **macOS:** Abuse of DYLD_INSERT_LIBRARIES or hijacking framework paths for malicious libraries. Defender observes processes invoking abnormal dylibs, modified plist files, or persistence entries pointing to altered binaries.

## What helps

- **Application Developer Guidance:** When possible, include hash values in manifest files to help prevent side-loading of malicious libraries.
- **Audit:** Use auditing tools capable of detecting hijacking opportunities on systems within an enterprise and correct them. Toolkits like the PowerSploit framework contain PowerUp modules that can be used to explore systems for hijacking weaknesses. Use the program sxstrace.exe that is included with Windows along with manual inspection to check manifest files for side-loading vulnerabilities in software. Find and eliminate path interception weaknesses in program configuration files, scripts, the PATH environment variable, services, and in shortcuts by surrounding PATH variables with quotation marks when functions allow for them. Be aware of the search order Windows uses for executing or loading binaries and use fully qualified paths wherever appropriate. Clean up old Windows Registry keys when software is uninstalled to avoid keys with no associated legitimate binaries. Periodically search for and correct or report path interception weaknesses on systems that may have been introduced using custom or available tools that report software using insecure path configurations.
- **Behavior Prevention on Endpoint:** Some endpoint security solutions can be configured to block some types of behaviors related to process injection/memory tampering based on common sequences of indicators (ex: execution of specific API functions).
- **Execution Prevention:** Attackers may use new payloads to execute this technique. Identify and block potentially malicious software executed through hijacking by using application control solutions also capable of blocking libraries loaded by legitimate software.
- **Restrict File and Directory Permissions:** Install software in write-protected locations. Set directory access controls to prevent file writes to the search paths for applications, both in the folders where applications are run from and the standard library folders.
- **Restrict Library Loading:** Disallow loading of remote DLLs. This is included by default in Windows Server 2012+ and is available by patch for XP+ and Server 2003+. Enable Safe DLL Search Mode to force search for system DLLs in directories with greater restrictions (e.g. `%SYSTEMROOT%`)to be used before local directory DLLs (e.g. a user's home directory) The Safe DLL Search Mode can be enabled via Group Policy at Computer Configuration > [Policies] > Administrative Templates > MSS (Legacy): MSS: (SafeDllSearchMode) Enable Safe DLL search mode. The associated Windows Registry key for this is located at `HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\SafeDLLSearchMode`
- **Restrict Registry Permissions:** Ensure proper permissions are set for Registry hives to prevent users from modifying keys for system components that may lead to privilege escalation.
- **Update Software:** Update software regularly to include patches that fix DLL side-loading vulnerabilities.
- **User Account Control:** Turn off UAC's privilege elevation for standard users `[HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System]` to automatically deny elevation requests, add: `"ConsentPromptBehaviorUser"=dword:00000000`. Consider enabling installer detection for all users by adding: `"EnableInstallerDetection"=dword:00000001`. This will prompt for a password for installation and also log the attempt. To disable installer detection, instead add: `"EnableInstallerDetection"=dword:00000000`. This may prevent potential elevation of privileges through exploitation during the process of UAC detecting the installer, but will allow the installation process to continue without being logged.
- **User Account Management:** Limit privileges of user accounts and groups so that only authorized administrators can interact with service changes and service binary target path locations. Deny execution from user directories such as file download directories and temp directories where able. Ensure that proper permissions and directory access control are set to deny users the ability to write files to the top-level directory `C:` and system directories, such as `C:\Windows\`, to reduce places where malicious files could be placed for execution.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1574](https://attack.mitre.org/techniques/T1574) |
| **Tactic** | [Execution](/docs/security/tactic-execution), [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.PS Platform security, DE.CM Continuous monitoring, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, Process Analysis, Executable Allowlisting, Executable Denylisting, Local File Permissions, Software Update, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
