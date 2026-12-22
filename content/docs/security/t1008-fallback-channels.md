---
title: Fallback Channels
subtitle: If one line to their server is cut, they switch to a spare.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wifi:main line
shield:blocked
link:backup line
:::

## How it works

Attackers may use fallback or alternate communication channels if the primary channel is compromised or inaccessible to maintain reliable command and control and to avoid data transfer thresholds.

## The flow

```mermaid
flowchart TD
    A(["Attacker: main line"]) --> B["blocked"]
    B --> C["backup line"]
    B -. "you can notice it in" .-> D[/"Network Connection Creation"/]
    A -. "you can limit it with" .-> E{{"Network Intrusion Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Mythic](https://attack.mitre.org/software/S0699) | Tool | [Mythic](https://attack.mitre.org/software/S0699) can use a list of C2 URLs as fallback mechanisms in case one IP or domain gets blocked. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) has been configured with several servers available for alternate C2 communications. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has established Fallback Channels to exfiltrate data to Github when other configured infrastructure is found to be unreachable. |
| [TrickBot](https://attack.mitre.org/software/S0266) | Malware | [TrickBot](https://attack.mitre.org/software/S0266) can use secondary C2 servers for communication after establishing connectivity and relaying victim information to primary C2 servers. |
| [Bazar](https://attack.mitre.org/software/S0534) | Malware | [Bazar](https://attack.mitre.org/software/S0534) has the ability to use an alternative C2 server if the primary server fails. |

## What to collect so you can see it

- Network Connection Creation
- Network Traffic Flow

## Where it has shown up

- During [Night Dragon](https://attack.mitre.org/campaigns/C0002), threat actors used company extranet servers as secondary C2 servers.
- [APT41](https://attack.mitre.org/groups/G0096) used the Steam community page as a fallback mechanism for C2.
- [FIN7](https://attack.mitre.org/groups/G0046)'s Harpy backdoor malware can use DNS as a backup channel for C2 if HTTP fails.

## How you would notice

- **Windows:** Establishing network connections on uncommon ports or protocols following C2 disruption or blocking. Often executed by processes that typically exhibit no network activity.
- **Linux:** Creation of outbound connections on alternate ports or using covert transport (e.g., ICMP, DNS) from non-network-intensive processes, following known disruption or blocked traffic.
- **macOS:** Outbound fallback traffic from low-profile or background launch agents using unusual protocols or destinations after primary channel inactivity.

## What helps

- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate activity at the network level. Signatures are often for unique indicators within protocols and may be based on the specific protocol used by a particular attacker or tool, and will likely be different across various malware families and versions. Attackers will likely change tool C2 signatures over time or construct protocols in such a way as to avoid detection by common defensive tools.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1008](https://attack.mitre.org/techniques/T1008) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
