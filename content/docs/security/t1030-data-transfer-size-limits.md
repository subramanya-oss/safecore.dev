---
title: Data Transfer Size Limits
subtitle: They send data in small pieces to stay under alarm limits.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:big file
box:small chunks
globe:under the radar
:::

## How it works

An attacker may exfiltrate data in fixed size chunks instead of whole files or limit packet sizes below certain thresholds. This approach may be used to avoid triggering network data transfer threshold alerts.

## The flow

```mermaid
flowchart TD
    A(["Attacker: big file"]) --> B["small chunks"]
    B --> C["under the radar"]
    B -. "you can notice it in" .-> D[/"Network Connection Creation"/]
    A -. "you can limit it with" .-> E{{"Network Intrusion Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Mythic](https://attack.mitre.org/software/S0699) | Tool | [Mythic](https://attack.mitre.org/software/S0699) supports custom chunk sizes used to upload/download files. |
| [Rclone](https://attack.mitre.org/software/S1040) | Tool | The [Rclone](https://attack.mitre.org/software/S1040) "chunker" overlay supports splitting large files in smaller chunks during upload to circumvent size limits. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) will break large data sets into smaller chunks for exfiltration. |
| [AppleSeed](https://attack.mitre.org/software/S0622) | Malware | [AppleSeed](https://attack.mitre.org/software/S0622) has divided files if the size is 0x1000000 bytes or more. |
| [LunarWeb](https://attack.mitre.org/software/S1141) | Malware | [LunarWeb](https://attack.mitre.org/software/S1141) can split exfiltrated data that exceeds 1.33 MB in size into multiple random sized parts between 384 and 512 KB. |

## What to collect so you can see it

- Network Connection Creation
- Network Traffic Flow

## Where it has shown up

- During [C0015](https://attack.mitre.org/campaigns/C0015), the threat actors limited [Rclone](https://attack.mitre.org/software/S1040)'s bandwidth setting during exfiltration.
- During [C0026](https://attack.mitre.org/campaigns/C0026), the threat actors split encrypted archives containing stolen files and information into 3MB parts prior to exfiltration.
- [APT28](https://attack.mitre.org/groups/G0007) has split archived exfiltration files into chunks smaller than 1MB.

## How you would notice

- **Windows:** Attacker uses a process to establish outbound connections that transmit uniform packet sizes at a consistent interval, avoiding threshold-based network alerts.
- **Linux:** Outbound connections from non-network-facing processes repeatedly send similarly sized payloads within uniform time intervals.
- **macOS:** Processes on macOS initiate external connections that consistently transmit data in fixed sizes using LaunchAgents or unexpected users.

## What helps

- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker command and control infrastructure and malware can be used to mitigate activity at the network level.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1030](https://attack.mitre.org/techniques/T1030) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows, ESXi |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
