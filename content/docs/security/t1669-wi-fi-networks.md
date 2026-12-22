---
title: Wi-Fi Networks
subtitle: They use nearby wireless networks to get in or move data.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wifi:nearby
key:joins
server:your network
:::

## How it works

Attackers may gain initial access to target systems by connecting to wireless networks. They may accomplish this by exploiting open Wi-Fi networks used by target devices or by accessing secured Wi-Fi networks — requiring [Valid Accounts](/docs/security/t1078-valid-accounts) — belonging to a target organization. Establishing a connection to a Wi-Fi access point requires a certain level of proximity to both discover and maintain a stable network connection.

Attackers may establish a wireless connection through various methods, such as by physically positioning themselves near a Wi-Fi network to conduct close access operations. To bypass the need for physical proximity, attackers may attempt to remotely compromise nearby third-party systems that have both wired and wireless network connections available (i.e., dual-homed systems). These third-party compromised devices can then serve as a bridge to connect to a target’s Wi-Fi network.

::: details The longer story
Once an initial wireless connection is achieved, attackers may use this access for follow-on activities in the victim network or further targeting of specific devices on the network. Attackers may perform [Network Sniffing](/docs/security/t1040-network-sniffing) or [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle) activities for [Credential Access](https://attack.mitre.org/tactics/TA0006) or [Discovery](https://attack.mitre.org/tactics/TA0007).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: nearby"]) --> B["joins"]
    B --> C["your network"]
    B -. "you can notice it in" .-> D[/"Network Connection Creation"/]
    A -. "you can limit it with" .-> E{{"Encrypt Sensitive Information"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Network Connection Creation
- Network Traffic Flow
- User Account Authentication
- Firewall Rule Modification

## Where it has shown up

- During [APT28 Nearest Neighbor Campaign](https://attack.mitre.org/campaigns/C0051), [APT28](https://attack.mitre.org/groups/G0007) established wireless connections to secure, enterprise Wi-Fi networks belonging to a target organization for initial access into the environment.
- [APT28](https://attack.mitre.org/groups/G0007) has exploited open Wi-Fi access points for initial access to target devices using the network.

## How you would notice

- **Windows:** Detects anomalous wireless connections such as unexpected SSID associations, failed or repeated authentication attempts, and connections outside of known geofenced networks. Defenders should monitor wireless connection logs and event codes for network discovery, authentication, and association events.
- **Linux:** Detects unauthorized wireless associations by monitoring wpa_supplicant logs, NetworkManager events, and system calls related to interface state changes. Anomalies include repeated association failures, new SSIDs outside baselined values, and rogue AP connections.
- **macOS:** Detects unauthorized Wi-Fi associations and SSID scanning activity using unified logs and airport command telemetry. Anomalies include rapid SSID switching, connections to unapproved SSIDs, or repeated authentication failures.

## What helps

- **Encrypt Sensitive Information:** Ensure that all wired and/or wireless traffic is encrypted appropriately. Use best practices for authentication protocols, such as Kerberos, and ensure that web traffic that may contain credentials is protected by SSL/TLS.
- **Multi-factor Authentication:** Harden access requirements for Wi-Fi networks through using two or more pieces of evidence to authenticate, such as a username and password in addition to a token from a physical smart card or token generator.
- **Network Segmentation:** Network segmentation can be used to isolate infrastructure components that do not require broad network access. Separate networking environments for Wi-Fi and Ethernet-wired networks, particularly where Ethernet-based networks allow for access to sensitive resources.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1669](https://attack.mitre.org/techniques/T1669) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access) |
| **NIST CSF 2.0** | PR.DS Data security, PR.AA Identity and access control, PR.IR Infrastructure resilience |
| **D3FEND** | File Encryption, Disk Encryption, Message Encryption, Multi-factor Authentication, Network Isolation |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, Network Devices, Windows, macOS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
