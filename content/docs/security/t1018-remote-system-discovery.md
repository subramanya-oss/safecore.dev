---
title: Remote System Discovery
subtitle: They look for other computers they can reach from here.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:looks around
server:neighbours
list:next targets
:::

## How it works

Attackers may attempt to get a listing of other systems by IP address, hostname, or other logical identifier on a network that may be used for Lateral Movement from the current system. Functionality could exist within remote access tools to enable this, but utilities available on the operating system could also be used such as  [Ping](https://attack.mitre.org/software/S0097), `net view` using [Net](https://attack.mitre.org/software/S0039), or, on ESXi servers, `esxcli network diag ping`.

Attackers may also analyze data from local host files (ex: `C:\Windows\System32\Drivers\etc\hosts` or `/etc/hosts`) or other passive means (such as local [Arp](https://attack.mitre.org/software/S0099) cache entries) to discover the presence of remote systems in an environment.

::: details The longer story
Attackers may also target discovery of network infrastructure as well as use [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) commands on network devices to gather detailed information about systems within a network (e.g. `show cdp neighbors`, `show arp`).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: looks around"]) --> B["neighbours"]
    B --> C["next targets"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can enumerate and collect the properties of domain computers. |
| [CrackMapExec](https://attack.mitre.org/software/S0488) | Tool | [CrackMapExec](https://attack.mitre.org/software/S0488) can discover active IP addresses, along with the machine name, within a targeted network. |
| [Net](https://attack.mitre.org/software/S0039) | Tool | Commands such as `net view` can be used in [Net](https://attack.mitre.org/software/S0039) to gather information about available remote systems. |
| [BloodHound](https://attack.mitre.org/software/S0521) | Tool | [BloodHound](https://attack.mitre.org/software/S0521) can enumerate and collect the properties of domain computers, including domain controllers. |
| [ROADTools](https://attack.mitre.org/software/S0684) | Tool | [ROADTools](https://attack.mitre.org/software/S0684) can enumerate Azure AD systems and devices. |

## What to collect so you can see it

- Process Creation
- Network Connection Creation
- Command Execution
- File Access

## Where it has shown up

- During the [2015 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0028), [Sandworm Team](https://attack.mitre.org/groups/G0034) remotely discovered systems over LAN connections. OT systems were visible from the IT network   as well, giving attackers the ability to discover operational assets.
- During the [2016 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0025), [Sandworm Team](https://attack.mitre.org/groups/G0034) checked for connectivity to resources within the network and used LDAP to query Active Directory, discovering information about computers listed in AD.
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker used Claude Code to request [BACKUPOSINT v9.0 APEX PREDATOR](https://attack.mitre.org/software/S9045) to perform remote system discovery mapping harvested credentials to systems within the victim environment. During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code with enumerating additional lateral movement targets which included the discovery of a vNode industrial gateway and Supervisory Control and Data Acquisition (SCADA)/Industrial Internet of Things (IIoT) management platform.

## How you would notice

- **Windows:** Execution of network enumeration utilities (e.g., net.exe, ping.exe, tracert.exe) in short succession, often chained with lateral movement tools or system enumeration commands.
- **Linux:** Use of bash scripts or interactive shells to issue sequential ping, arp, or traceroute commands to map remote hosts.
- **macOS:** Execution of built-in or AppleScript-based system enumeration via `arp`, `netstat`, `ping`, and discovery of `/etc/hosts` contents.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1018](https://attack.mitre.org/techniques/T1018) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
