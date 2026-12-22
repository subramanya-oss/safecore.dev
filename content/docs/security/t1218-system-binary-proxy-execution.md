---
title: System Binary Proxy Execution
subtitle: They use a trusted built-in program to run their code.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:their code
gear:system program
shield:trusted
:::

## How it works

Attackers may bypass process and/or signature-based defenses by proxying execution of malicious content with signed, or otherwise trusted, binaries. Binaries used in this technique are often Microsoft-signed files, indicating that they have been either downloaded from Microsoft or are already native in the operating system. Binaries signed with trusted digital certificates can typically execute on Windows systems protected by digital signature validation. Several Microsoft signed binaries that are default on Windows installations can be used to proxy execution of other files or commands.

Similarly, on Linux systems attackers may abuse trusted binaries such as `split` to proxy execution of malicious commands.

## The flow

```mermaid
flowchart TD
    A(["Attacker: their code"]) --> B["system program"]
    B --> C["trusted"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Koadic](https://attack.mitre.org/software/S0250) | Tool | [Koadic](https://attack.mitre.org/software/S0250) can use Rundll32 to execute additional payloads. |
| [PcShare](https://attack.mitre.org/software/S1050) | Tool | [PcShare](https://attack.mitre.org/software/S1050) has used `rundll32.exe` for execution. |
| [Covenant](https://attack.mitre.org/software/S1155) | Tool | [Covenant](https://attack.mitre.org/software/S1155) can create launchers via an InstallUtil XML file to install new Grunt listeners. |
| [RemoteUtilities](https://attack.mitre.org/software/S0592) | Tool | [RemoteUtilities](https://attack.mitre.org/software/S0592) can use Msiexec to install a service. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) can use `rundll32.exe` to load DLL from the command line. |

## What to collect so you can see it

- Process Creation
- Network Connection Creation
- Module Load

## The different ways

- **Compiled HTML File** (T1218.001): Attackers may abuse Compiled HTML files (.chm) to conceal malicious code.
- **Control Panel** (T1218.002): Attackers may abuse control.exe to proxy execution of malicious payloads.
- **CMSTP** (T1218.003): Attackers may abuse CMSTP to proxy execution of malicious code.
- **InstallUtil** (T1218.004): Attackers may use InstallUtil to proxy execution of code through a trusted Windows utility.
- **Mshta** (T1218.005): Attackers may abuse mshta.exe to proxy execution of malicious .hta files and Javascript or VBScript through a trusted Windows utility.
- **Msiexec** (T1218.007): Attackers may abuse msiexec.exe to proxy execution of malicious payloads.
- **Odbcconf** (T1218.008): Attackers may abuse odbcconf.exe to proxy execution of malicious payloads.
- **Regsvcs/Regasm** (T1218.009): Attackers may abuse Regsvcs and Regasm to proxy execution of code through a trusted Windows utility.
- **Regsvr32** (T1218.010): Attackers may abuse Regsvr32.exe to proxy execution of malicious code.
- **Rundll32** (T1218.011): Attackers may abuse rundll32.exe to proxy execution of malicious code.
- **Verclsid** (T1218.012): Attackers may abuse verclsid.exe to proxy execution of malicious code.
- **Mavinject** (T1218.013): Attackers may abuse mavinject.exe to proxy execution of malicious code.
- **MMC** (T1218.014): Attackers may abuse mmc.exe to proxy execution of malicious .msc files.
- **Electron Applications** (T1218.015): Attackers may abuse components of the Electron framework to execute malicious code.

## Where it has shown up

- [Lazarus Group](https://attack.mitre.org/groups/G0032) lnk files used for persistence have abused the Windows Update Client (`wuauclt.exe`) to execute a malicious DLL.
- [Volt Typhoon](https://attack.mitre.org/groups/G1017) has used native tools and processes including living off the land binaries or “LOLBins" to maintain and expand access to the victim networks.

## How you would notice

- **Windows:** Execution of trusted, Microsoft-signed binaries such as `rundll32.exe`, `msiexec.exe`, or `regsvr32.exe` used to execute externally hosted, unsigned, or suspicious payloads through command-line parameters or network retrieval.
- **Linux:** Execution of trusted system binaries (e.g., `split`, `tee`, `bash`, `env`) used in uncommon sequences or chained behaviors to execute malicious payloads or perform actions inconsistent with normal system or script behavior.
- **macOS:** Use of system binaries such as `osascript`, `bash`, or `curl` to download or execute unsigned code or files in conjunction with application proxying.

## What helps

- **Disable or Remove Feature or Program:** Many native binaries may not be necessary within a given environment.
- **Execution Prevention:** Consider using application control to prevent execution of binaries that are susceptible to abuse and not required for a given system or network.
- **Exploit Protection:** Microsoft's Enhanced Mitigation Experience Toolkit (EMET) Attack Surface Reduction (ASR) feature can be used to block methods of using using trusted binaries to bypass application control.
- **Filter Network Traffic:** Use network appliances to filter ingress or egress traffic and perform protocol-based filtering. Configure software on endpoints to filter network traffic.
- **Privileged Account Management:** Restrict execution of particularly vulnerable binaries to privileged accounts or groups that need to use it to lessen the opportunities for malicious usage.
- **Restrict Web-Based Content:** Restrict use of certain websites, block downloads/attachments, block Javascript, restrict browser extensions, etc.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1218](https://attack.mitre.org/techniques/T1218) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Executable Allowlisting, Executable Denylisting, Network Traffic Filtering, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
