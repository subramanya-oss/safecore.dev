---
title: Non-Standard Port
subtitle: They use an unusual port for a familiar protocol.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:orders
door:odd port
eye:slips by
:::

## How it works

Attackers may communicate using a protocol and port pairing that are typically not associated (for example, HTTPS over port 8088 or port 587 as opposed to the traditional port 443). Attackers may make changes to the standard port used by a protocol to bypass filtering or muddle analysis/parsing of network data.

Attackers may also make changes to victim systems to abuse non-standard ports. For example, Registry keys and other configuration settings can be used to modify protocol and port pairings.

## The flow

```mermaid
flowchart TD
    A(["Attacker: orders"]) --> B["odd port"]
    B --> C["slips by"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Network Intrusion Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [QuasarRAT](https://attack.mitre.org/software/S0262) | Tool | [QuasarRAT](https://attack.mitre.org/software/S0262) can use port 4782 on the compromised host for TCP callbacks. |
| [Covenant](https://attack.mitre.org/software/S1155) | Tool | [Covenant](https://attack.mitre.org/software/S1155) listeners and controllers can be configured to use non-standard ports. |
| [TrickBot](https://attack.mitre.org/software/S0266) | Malware | Some [TrickBot](https://attack.mitre.org/software/S0266) samples have used HTTP over ports 447 and 8082 for C2. Newer versions of [TrickBot](https://attack.mitre.org/software/S0266) have been known to use a custom communication protocol which sends the data unencrypted over port 443. |
| [PlugX](https://attack.mitre.org/software/S0013) | Malware | [PlugX](https://attack.mitre.org/software/S0013) has used random, high-number, non-standard ports to listen for subsequent actions and C2 activities. |
| [Emotet](https://attack.mitre.org/software/S0367) | Malware | [Emotet](https://attack.mitre.org/software/S0367) has used HTTP over ports such as 20, 22, 443, 7080, and 50000, in addition to using ports commonly associated with HTTP/S. |

## What to collect so you can see it

- Process Creation
- Network Traffic Flow
- Network Connection Creation
- Application Log Content

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers had created a Reverse SOCKS Proxy and communicated over the non-standard port 8008.
- During [C0018](https://attack.mitre.org/campaigns/C0018), the threat actors opened a variety of ports, including ports 28035, 32467, 41578, and 46892, to establish RDP connections.
- During the [C0032](https://attack.mitre.org/campaigns/C0032) campaign, [TEMP.Veles](https://attack.mitre.org/groups/G0088) used port-protocol mismatches on ports such as 443, 4444, 8531, and 50501 during C2.

## How you would notice

- **Windows:** Processes initiating outbound connections on uncommon ports or using protocols inconsistent with the assigned port. Correlating process creation with subsequent network connections reveals anomalies such as svchost.exe or Office applications using high, atypical ports.
- **Linux:** Unusual daemons or user processes binding/listening on ports outside of standard ranges, or initiating client connections using mismatched protocol/port pairings.
- **macOS:** Applications making outbound connections on non-standard ports or launchd services bound to ports inconsistent with system baselines.

## What helps

- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate activity at the network level.
- **Network Segmentation:** Properly configure firewalls and proxies to limit outgoing traffic to only necessary ports for that particular network segment.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1571](https://attack.mitre.org/techniques/T1571) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.IR Infrastructure resilience |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering, Network Isolation |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
