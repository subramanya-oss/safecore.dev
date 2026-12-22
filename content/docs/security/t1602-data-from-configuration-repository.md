---
title: Data from Configuration Repository
subtitle: They pull the configuration of network devices.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:requests
server:device config
key:passwords and layout
:::

## How it works

Attackers may collect data related to managed devices from configuration repositories. Configuration repositories are used by management systems to configure, manage, and control data on remote systems. Configuration repositories may also facilitate remote access and administration of devices.

Attackers may target these repositories to collect large quantities of sensitive system administration data. Data from configuration repositories may be exposed by various protocols and software and can store a wide variety of data, much of which may align with attacker Discovery objectives.

## The flow

```mermaid
flowchart TD
    A(["Attacker: requests"]) --> B["device config"]
    B --> C["passwords and layout"]
    B -. "you can notice it in" .-> D[/"Network Connection Creation"/]
    A -. "you can limit it with" .-> E{{"Encrypt Sensitive Information"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [GlassWorm](https://attack.mitre.org/software/S9010) | Malware | [GlassWorm](https://attack.mitre.org/software/S9010) has gathered data pertaining to VPN configurations.  [GlassWorm](https://attack.mitre.org/software/S9010) has also targeted locally stored data on macOS located in `/Library/Application Support/Fortinet/FortiClient/conf/vpn.plist`. |

## What to collect so you can see it

- Network Connection Creation
- Network Traffic Content

## The different ways

- **SNMP (MIB Dump)** (T1602.001): Attackers may target the Management Information Base (MIB) to collect and/or mine valuable information in a network managed using Simple Network Management Protocol (SNMP).
- **Network Device Configuration Dump** (T1602.002): Attackers may access network configuration files to collect sensitive data about the device and the network.

## How you would notice

- **Network Devices:** Defenders may observe attacker attempts to extract configuration data from management repositories by monitoring for anomalous SNMP queries, API calls, or protocol requests (e.g., NETCONF, RESTCONF) that enumerate system configuration. Suspicious sequences include repeated queries from untrusted IPs, abnormal query types requesting sensitive configuration data, or repository access occurring outside of normal administrative maintenance windows. Abnormal authentication attempts, sudden enumeration of device inventory, or bulk data transfer of configuration files may also be observed.

## What helps

- **Encrypt Sensitive Information:** Configure SNMPv3 to use the highest level of security (authPriv) available.
- **Filter Network Traffic:** Apply extended ACLs to block unauthorized protocols outside the trusted network.
- **Network Intrusion Prevention:** Configure intrusion prevention devices to detect SNMP queries and commands from unauthorized sources.
- **Network Segmentation:** Segregate SNMP traffic on a separate management network.
- **Software Configuration:** Allowlist MIB objects and implement SNMP views.
- **Update Software:** Keep system images and software updated and migrate to SNMPv3.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1602](https://attack.mitre.org/techniques/T1602) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | PR.DS Data security, PR.IR Infrastructure resilience, DE.CM Continuous monitoring, PR.PS Platform security |
| **D3FEND** | File Encryption, Disk Encryption, Message Encryption, Network Traffic Filtering, Network Traffic Analysis, Network Isolation, Software Update |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Network Devices |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
