---
title: System Script Proxy Execution
subtitle: They use a trusted signed script to run their own code.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:their code
gear:signed script
shield:allowed
:::

## How it works

Attackers may use trusted scripts, often signed with certificates, to proxy the execution of malicious files. Several Microsoft signed scripts that have been downloaded from Microsoft or are default on Windows installations can be used to proxy execution of other files. This behavior may be abused by attackers to execute malicious files that could bypass application control and signature validation on systems.

## The flow

```mermaid
flowchart TD
    A(["Attacker: their code"]) --> B["signed script"]
    B --> C["allowed"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Execution Prevention"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Process Creation
- Command Execution
- Module Load
- Process Access

## The different ways

- **PubPrn** (T1216.001): Attackers may use PubPrn to proxy execution of malicious remote files.
- **SyncAppvPublishingServer** (T1216.002): Attackers may abuse SyncAppvPublishingServer.vbs to proxy execution of malicious PowerShell commands.

## How you would notice

- **Windows:** Execution of Microsoft-signed scripts (e.g., pubprn.vbs, installutil.exe, wscript.exe, cscript.exe) used to proxy execution of untrusted or external binaries. Behavior is detected through command-line process lineage, child process spawning, and unsigned payload execution from signed parent.

## What helps

- **Execution Prevention:** Certain signed scripts that can be used to execute other programs may not be necessary within a given environment. Use application control configured to block execution of these scripts if they are not required for a given system or network to prevent potential misuse by attackers.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1216](https://attack.mitre.org/techniques/T1216) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | Executable Allowlisting, Executable Denylisting |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
