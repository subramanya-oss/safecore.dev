---
title: Safe Mode Boot
subtitle: They reboot into Safe Mode, where many protections are off.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:sets boot
power:safe mode
shield:guards asleep
:::

## How it works

Attackers may abuse Windows safe mode to disable endpoint defenses. Safe mode starts up the Windows operating system with a limited set of drivers and services. Third-party security software such as endpoint detection and response (EDR) tools may not start after booting Windows in safe mode. There are two versions of safe mode: Safe Mode and Safe Mode with Networking. It is possible to start additional services after a safe mode boot.

Attackers may abuse safe mode to disable endpoint defenses that may not start with a limited boot. Hosts can be forced into safe mode after the next reboot via modifications to Boot Configuration Data (BCD) stores, which are files that manage boot application settings.

::: details The longer story
Attackers may also add their malicious applications to the list of minimal services that start in safe mode by modifying relevant Registry values (i.e. [Modify Registry](/docs/security/t1112-modify-registry)). Malicious [Component Object Model](/docs/security/t1559-inter-process-communication) (COM) objects may also be registered and loaded in safe mode.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: sets boot"]) --> B["safe mode"]
    B --> C["guards asleep"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Privileged Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) can reboot targeted systems in safe mode to avoid detection. |
| [REvil](https://attack.mitre.org/software/S0496) | Malware | [REvil](https://attack.mitre.org/software/S0496) can force a reboot in safe mode with networking. |
| [LockBit 3.0](https://attack.mitre.org/software/S1202) | Malware | [LockBit 3.0](https://attack.mitre.org/software/S1202) can reboot the infected host into Safe Mode. |
| [Black Basta](https://attack.mitre.org/software/S1070) | Malware | [Black Basta](https://attack.mitre.org/software/S1070) can reboot victim machines in safe mode with networking via `bcdedit /set safeboot network`. |
| [Embargo](https://attack.mitre.org/software/S1247) | Malware | [Embargo](https://attack.mitre.org/software/S1247) has used a DLL variant of MDeployer to disable security solutions through Safe Mode. |

## What to collect so you can see it

- Process Creation
- Windows Registry Key Modification
- Windows Registry Key Creation

## Where it has shown up

- [AvosLocker](https://attack.mitre.org/software/S1053) can restart a compromised machine in safe mode.
- [Black Basta](https://attack.mitre.org/software/S1070) can reboot victim machines in safe mode with networking via `bcdedit /set safeboot network`.
- [Embargo](https://attack.mitre.org/software/S1247) has used a DLL variant of MDeployer to disable security solutions through Safe Mode.

## How you would notice

- **Windows:** Abuse of safe mode via BCD modification, boot configuration utilities (bcdedit.exe, bootcfg.exe), and registry persistence under SafeBoot keys. Defender view: suspicious boot configuration changes correlated with registry edits that enable attacker persistence or disable defenses.

## What helps

- **Privileged Account Management:** Restrict administrator accounts to as few individuals as possible, following least privilege principles, that may be abused to remotely boot a machine in safe mode.
- **Software Configuration:** Ensure that endpoint defenses run in safe mode.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1688](https://attack.mitre.org/techniques/T1688) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.PS Platform security |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
