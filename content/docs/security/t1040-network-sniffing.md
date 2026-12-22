---
title: Network Sniffing
subtitle: They listen to network traffic to pick out secrets.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wifi:listens
chat:traffic
key:secrets
:::

## How it works

Attackers may passively sniff network traffic to capture information about an environment, including authentication material passed over the network. Network sniffing refers to using the network interface on a system to monitor or capture information sent over a wired or wireless connection. An attacker may place a network interface into promiscuous mode to passively access data in transit over the network, or use span ports to capture a larger amount of data.

Data captured via this technique may include user credentials, especially those sent over an insecure, unencrypted protocol. Techniques for name service resolution poisoning, such as [Name Resolution Poisoning and SMB Relay](/docs/security/t1557-adversary-in-the-middle), can also be used to capture credentials to websites, proxies, and internal systems by redirecting traffic to an attacker.

::: details The longer story
Network sniffing may reveal configuration details, such as running services, version numbers, and other network characteristics (e.g. IP addresses, hostnames, VLAN IDs) necessary for subsequent [Lateral Movement](https://attack.mitre.org/tactics/TA0008) and/or [Stealth](https://attack.mitre.org/tactics/TA0005) activities. Attackers may likely also use network sniffing during [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle) (AiTM) to passively gain additional knowledge about the environment.

In cloud-based environments, attackers may still be able to use traffic mirroring services to sniff network traffic from virtual machines. For example, AWS Traffic Mirroring, GCP Packet Mirroring, and Azure vTap allow users to define specified instances to collect traffic from and specified targets to send collected traffic to. Often, much of this traffic will be in cleartext due to the use of TLS termination at the load balancer level to reduce the strain of encrypting and decrypting traffic. The attacker can then use exfiltration techniques such as Transfer Data to Cloud Account to access the sniffed traffic.

On network devices, attackers may perform network captures using [Network Device CLI](/docs/security/t1059-command-and-scripting-interpreter) commands such as `monitor capture`.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: listens"]) --> B["traffic"]
    B --> C["secrets"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Encrypt Sensitive Information"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can be used to conduct packet captures on target hosts. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains a module for taking packet captures on compromised hosts. |
| [Impacket](https://attack.mitre.org/software/S0357) | Tool | [Impacket](https://attack.mitre.org/software/S0357) can be used to sniff network traffic via an interface or raw socket. |
| [NBTscan](https://attack.mitre.org/software/S0590) | Tool | [NBTscan](https://attack.mitre.org/software/S0590) can dump and print whole packet content. |
| [Responder](https://attack.mitre.org/software/S0174) | Tool | [Responder](https://attack.mitre.org/software/S0174) captures hashes and credentials that are sent to the system after the name services have been poisoned. |

## What to collect so you can see it

- Process Creation
- Command Execution
- Network Traffic Content
- Service Creation

## Where it has shown up

- During the [2015 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0028), [Sandworm Team](https://attack.mitre.org/groups/G0034) used [BlackEnergy](https://attack.mitre.org/software/S0089)’s network sniffer module to discover user credentials being sent over the network between the local LAN and the power grid’s industrial control systems.
- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) included network packet capture and sniffing for data collection in victim environments.
- During [RedPenguin](https://attack.mitre.org/campaigns/C0056), [UNC3886](https://attack.mitre.org/groups/G1048) used a passive backdoor to act as a libpcap-based packet sniffer.

## How you would notice

- **Windows:** Detects suspicious execution of network monitoring tools (e.g., Wireshark, tshark, Microsoft Message Analyzer), driver loading indicative of promiscuous mode, or non-admin user privilege escalation to access NICs for capture.
- **Linux:** Correlates interface mode changes to promiscuous with execution of sniffing tools like tcpdump, tshark, or custom pcap libraries. Detects abnormal NIC configurations and unauthorized sniffing from non-root sessions.
- **macOS:** Detects enabling of interface sniffing via packet capture tools or AppleScript triggering `tcpdump`. Leverages Unified Logs and process lineage to identify suspicious use of `pfctl`, `tcpdump`, or `libpcap` libraries.

## What helps

- **Encrypt Sensitive Information:** Ensure that all wired and/or wireless traffic is encrypted appropriately. Use best practices for authentication protocols, such as Kerberos, and ensure web traffic that may contain credentials is protected by SSL/TLS.
- **Multi-factor Authentication:** Use multi-factor authentication wherever possible.
- **Network Segmentation:** Deny direct access of broadcasts and multicast sniffing, and prevent attacks such as [Name Resolution Poisoning and SMB Relay](/docs/security/t1557-adversary-in-the-middle)
- **User Account Management:** In cloud environments, ensure that users are not granted permissions to create or modify traffic mirrors unless this is explicitly required.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1040](https://attack.mitre.org/techniques/T1040) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access), [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | PR.DS Data security, PR.AA Identity and access control, PR.IR Infrastructure resilience |
| **D3FEND** | File Encryption, Disk Encryption, Message Encryption, Multi-factor Authentication, Network Isolation, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
