---
title: Application Layer Protocol
subtitle: They hide their commands inside everyday web, mail or DNS traffic.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:orders
globe:normal traffic
mask:blends in
:::

## How it works

Attackers may communicate using OSI application layer protocols to avoid detection/network filtering by blending in with existing traffic. Commands to the remote system, and often the results of those commands, will be embedded within the protocol traffic between the client and server.

Attackers may use many different protocols, including those used for web browsing, transferring files, electronic mail, DNS, or publishing/subscribing. For connections that occur internally within an enclave (such as those between a proxy or pivot node and other nodes), commonly used protocols are SMB, SSH, or RDP.

## The flow

```mermaid
flowchart TD
    A(["Attacker: orders"]) --> B["normal traffic"]
    B --> C["blends in"]
    B -. "you can notice it in" .-> D[/"Network Traffic Content"/]
    A -. "you can limit it with" .-> E{{"Filter Network Traffic"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can conduct command and control over protocols like HTTP and HTTPS. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can communicate over HTTP for C2. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can use DNS over HTTPS for C2. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can use protocols like HTTP/HTTPS for command and control traffic. |
| [Koadic](https://attack.mitre.org/software/S0250) | Tool | [Koadic](https://attack.mitre.org/software/S0250) has used HTTP for C2 communications. |

## What to collect so you can see it

- Network Traffic Content
- Network Connection Creation
- Process Creation
- Network Traffic Flow

## The different ways

- **Web Protocols** (T1071.001): Attackers may communicate using application layer protocols associated with web traffic to avoid detection/network filtering by blending in with existing traffic.
- **File Transfer Protocols** (T1071.002): Attackers may communicate using application layer protocols associated with transferring files to avoid detection/network filtering by blending in with existing traffic.
- **Mail Protocols** (T1071.003): Attackers may communicate using application layer protocols associated with electronic mail delivery to avoid detection/network filtering by blending in with existing traffic.
- **DNS** (T1071.004): Attackers may communicate using the Domain Name System (DNS) application layer protocol to avoid detection/network filtering by blending in with existing traffic.
- **Publish/Subscribe Protocols** (T1071.005): Attackers may communicate using publish/subscribe (pub/sub) application layer protocols to avoid detection/network filtering by blending in with existing traffic.

## Where it has shown up

- During [FrostyGoop Incident](https://attack.mitre.org/campaigns/C0041), the attacker initiated Layer Two Tunnelling Protocol (L2TP) connections to Moscow-based IP addresses.
- [INC Ransom](https://attack.mitre.org/groups/G1032) has used valid accounts over RDP to connect to targeted systems.
- [Magic Hound](https://attack.mitre.org/groups/G0059) malware has used IRC for C2.

## How you would notice

- **Windows:** Detects suspicious usage of common application-layer protocols (e.g., HTTP, HTTPS, DNS, SMB) by abnormal processes, with high outbound byte counts or irregular ports, possibly indicating command and control or data exfiltration.
- **Linux:** Detects suspicious curl, wget, or custom socket traffic that leverages DNS, HTTPS, or IRC-style protocols with unbalanced traffic or beacon-like intervals.
- **macOS:** Detects applications using abnormal protocols or high volume traffic not previously associated with the process image, such as Automator or AppleScript invoking curl or python sockets.

## What helps

- **Filter Network Traffic:** Use network appliances to filter ingress or egress traffic and perform protocol-based filtering. Configure software on endpoints to filter network traffic.
- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate activity at the network level.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1071](https://attack.mitre.org/techniques/T1071) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Filtering, Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows, Network Devices, ESXi |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
