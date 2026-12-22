---
title: Network Service Discovery
subtitle: They check which services on the network will answer.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:probes
server:hosts
list:open services
:::

## How it works

Attackers may attempt to get a listing of services running on remote hosts and local network infrastructure devices, including those that may be vulnerable to remote software exploitation. Common methods to acquire this information include port, vulnerability, and/or wordlist scans using tools that are brought onto a system.

Within cloud environments, attackers may attempt to discover services running on other cloud hosts. Additionally, if the cloud environment is connected to an on-premises environment, attackers may be able to identify services running on non-cloud systems as well.

::: details The longer story
Within macOS environments, attackers may use the native Bonjour application to discover services running on other macOS hosts within a network. The Bonjour mDNSResponder daemon automatically registers and advertises a host’s registered services on the network. For example, attackers can use a mDNS query (such as `dns-sd -B _ssh._tcp .`) to find other systems broadcasting the ssh service.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: probes"]) --> B["hosts"]
    B --> C["open services"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can perform port scans from an infected host. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can scan for open ports on a compromised machine. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) has a built-in module for port scanning. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can conduct port scanning against targeted systems. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can perform port scans from an infected host. |

## What to collect so you can see it

- Process Creation
- Network Connection Creation
- Network Traffic Flow
- Network Traffic Content

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers used Ping, the Advanced Port Scanner and Advanced IP Scanner to enumerate network devices.
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker instructed Claude Code to use [BACKUPOSINT v9.0 APEX PREDATOR](https://attack.mitre.org/software/S9045) to enumerate ports on victim devices and fed it into OpenAI’s GPT-4.1 API for analysis along with other system information.
- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker used Claude Code to enumerate internal network services and endpoints across targeted environments using browser automation via MCP, including databases, container registries, admin interfaces, and workflow orchestration platforms.

## How you would notice

- **Windows:** Detects processes performing network enumeration (e.g., port scans, service probing) by correlating process creation, socket connections, and sequential destination IP probing within a time window.
- **Linux:** Detects use of network scanning utilities or scripts performing rapid connections to multiple services or hosts using auditd and netflow/pcap telemetry.
- **macOS:** Detects Bonjour-based mDNS enumeration or use of system tools (e.g., dns-sd, nmap) to find active services via multicast probing or targeted scans.

## What helps

- **Disable or Remove Feature or Program:** Ensure that unnecessary ports and services are closed to prevent risk of discovery and potential exploitation.
- **Network Intrusion Prevention:** Use network intrusion detection/prevention systems to detect and prevent remote service scans.
- **Network Segmentation:** Ensure proper network segmentation is followed to protect critical servers and devices.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1046](https://attack.mitre.org/techniques/T1046) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | PR.PS Platform security, DE.CM Continuous monitoring, PR.IR Infrastructure resilience |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering, Network Isolation |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, IaaS, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
