---
title: Protocol Tunneling
subtitle: They wrap one kind of traffic inside another.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:hidden traffic
pipe:tunnel
globe:through the wall
:::

## How it works

Attackers may tunnel network communications to and from a victim system within a separate protocol to avoid detection/network filtering and/or enable access to otherwise unreachable systems. Tunneling involves explicitly encapsulating a protocol within another. This behavior may conceal malicious traffic by blending in with existing traffic and/or provide an outer layer of encryption (similar to a VPN). Tunneling could also enable routing of network packets that would otherwise not reach their intended destination, such as SMB, RDP, or other traffic that would be filtered by network appliances or not routed over the Internet.

There are various means to encapsulate a protocol within another protocol. For example, attackers may perform SSH tunneling (also known as SSH port forwarding), which involves forwarding arbitrary data over an encrypted SSH tunnel.

::: details The longer story
[Protocol Tunneling](/docs/security/t1572-protocol-tunneling) may also be abused by attackers during [Dynamic Resolution](/docs/security/t1568-dynamic-resolution). Known as DNS over HTTPS (DoH), queries to resolve C2 infrastructure may be encapsulated within encrypted HTTPS packets.

Attackers may also use [Protocol Tunneling](/docs/security/t1572-protocol-tunneling) in conjunction with [Proxy](/docs/security/t1090-proxy) and/or [Protocol or Service Impersonation](/docs/security/t1001-data-obfuscation) to further conceal C2 communications and infrastructure.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: hidden traffic"]) --> B["tunnel"]
    B --> C["through the wall"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Filter Network Traffic"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can use DNS over HTTPS for C2. |
| [Mythic](https://attack.mitre.org/software/S0699) | Tool | [Mythic](https://attack.mitre.org/software/S0699) can use SOCKS proxies to tunnel traffic through another protocol. |
| [FRP](https://attack.mitre.org/software/S1144) | Tool | [FRP](https://attack.mitre.org/software/S1144) can tunnel SSH and Unix Domain Socket communications over TCP between external nodes and exposed resources behind firewalls or NAT. |
| [ngrok](https://attack.mitre.org/software/S0508) | Tool | [ngrok](https://attack.mitre.org/software/S0508) can tunnel RDP and other services securely over internet connections. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) uses a custom command and control protocol that is encapsulated in HTTP, HTTPS, or DNS. In addition, it conducts peer-to-peer communication over Windows named pipes encapsulated in the SMB protocol. All protocols use their standard assigned ports. |

## What to collect so you can see it

- Process Creation
- Network Connection Creation
- Network Traffic Content
- Application Log Content

## Where it has shown up

- During the [2022 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0034), [Sandworm Team](https://attack.mitre.org/groups/G0034) deployed the GOGETTER tunneler software to establish a “Yamux” TLS-based C2 channel with an external server(s).
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker instructed Claude Code to connect to the victim devices through SSH tunnels. During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker also used Chisel SOCKS proxies.
- During [C0027](https://attack.mitre.org/campaigns/C0027), [Scattered Spider](https://attack.mitre.org/groups/G1015) used SSH tunneling in targeted environments.

## How you would notice

- **Windows:** Processes such as plink.exe, ssh.exe, or netsh.exe establishing outbound network connections where traffic patterns show encapsulated protocols (e.g., RDP over SSH). Defender observations include anomalous process-to-network relationships, large asymmetric data flows, and port usage mismatches.
- **Linux:** sshd, socat, or custom binaries initiating port forwarding or encapsulating traffic (e.g., RDP, SMB) through SSH or HTTP. Defender sees abnormal connect/bind syscalls, encrypted traffic on ports typically used for non-encrypted services, and outlier traffic volume patterns.
- **macOS:** launchd or user-invoked processes (ssh, socat) encapsulating traffic via SSH tunnels, VPN-style tooling, or DNS-over-HTTPS clients. Defender sees outbound TLS traffic with embedded DNS or RDP payloads.

## What helps

- **Filter Network Traffic:** Consider filtering network traffic to untrusted or known bad domains and resources.
- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate activity at the network level.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1572](https://attack.mitre.org/techniques/T1572) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Filtering, Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
