---
title: ESXi Administration Command
subtitle: They use ESXi's management tools to control virtual machines.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:orders
server:ESXi host
box:all its VMs
:::

## How it works

Attackers may abuse ESXi administration services to execute commands on guest machines hosted within an ESXi virtual environment. Persistent background services on ESXi-hosted VMs, such as the VMware Tools Daemon Service, allow for remote management from the ESXi server. The tools daemon service runs as `vmtoolsd.exe` on Windows guest operating systems, `vmware-tools-daemon` on macOS, and `vmtoolsd ` on Linux.

Attackers may use a variety of tools to execute commands on ESXi-hosted VMs – for example, by using the vSphere Web Services SDK to programmatically execute commands and scripts via APIs such as `StartProgramInGuest`, `ListProcessesInGuest`,  `ListFileInGuest`, and `InitiateFileTransferFromGuest`. This may enable follow-on behaviors on the guest VMs, such as [File and Directory Discovery](/docs/security/t1083-file-and-directory-discovery), [Data from Local System](/docs/security/t1005-data-from-local-system), or [OS Credential Dumping](/docs/security/t1003-os-credential-dumping).

## The flow

```mermaid
flowchart TD
    A(["Attacker: orders"]) --> B["ESXi host"]
    B --> C["all its VMs"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"User Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has used ESXi administration commands to include `vmkfstools` to modify the compromised system. |
| [VIRTUALPITA](https://attack.mitre.org/software/S1217) | Malware | [VIRTUALPITA](https://attack.mitre.org/software/S1217) can execute commands on guest virtual machines from compromised ESXi hypervisors. |

## What to collect so you can see it

- Application Log Content

## Where it has shown up

- [UNC3886](https://attack.mitre.org/groups/G1048) used `vmtoolsd.exe` to run commands on guest virtual machines from a compromised ESXi host.
- [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has used ESXi administration commands to include `vmkfstools` to modify the compromised system.
- [VIRTUALPITA](https://attack.mitre.org/software/S1217) can execute commands on guest virtual machines from compromised ESXi hypervisors.

## How you would notice

- **ESXi:** Detects anomalous usage of ESXi Guest Operations APIs such as StartProgramInGuest, ListProcessesInGuest, ListFileInGuest, or InitiateFileTransferFromGuest. Defender perspective focuses on unusual frequency of guest API calls, invocation from unexpected management accounts, or execution outside of business hours. These correlated signals indicate adversarial abuse of ESXi administrative services to run commands on guest VMs.

## What helps

- **User Account Management:** If not required, restrict the permissions of users to perform Guest Operations on ESXi-hosted VMs.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1675](https://attack.mitre.org/techniques/T1675) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
