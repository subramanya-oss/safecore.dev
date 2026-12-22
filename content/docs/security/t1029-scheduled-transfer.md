---
title: Scheduled Transfer
subtitle: They send data out on a timetable, to blend in with normal hours.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
clock:waits
file:data
globe:sent quietly
:::

## How it works

Attackers may schedule data exfiltration to be performed only at certain times of day or at certain intervals. This could be done to blend traffic patterns with normal activity or availability.

When scheduled exfiltration is used, other exfiltration techniques likely apply as well to transfer the information out of the network, such as [Exfiltration Over C2 Channel](/docs/security/t1041-exfiltration-over-c2-channel) or [Exfiltration Over Alternative Protocol](/docs/security/t1048-exfiltration-over-alternative-protocol).

## The flow

```mermaid
flowchart TD
    A(["Attacker: waits"]) --> B["data"]
    B --> C["sent quietly"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Network Intrusion Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) can set its Beacon payload to reach out to the C2 server on an arbitrary and random interval. |
| [Machete](https://attack.mitre.org/software/S0409) | Malware | [Machete](https://attack.mitre.org/software/S0409) sends stolen data to the C2 server every 10 minutes. |
| [Kazuar](https://attack.mitre.org/software/S0265) | Malware | [Kazuar](https://attack.mitre.org/software/S0265) can sleep for a specific time and be set to communicate at specific intervals. |
| [Ninja](https://attack.mitre.org/software/S1100) | Malware | [Ninja](https://attack.mitre.org/software/S1100) can configure its agent to work only in specific time frames. |
| [jRAT](https://attack.mitre.org/software/S0283) | Malware | [jRAT](https://attack.mitre.org/software/S0283) can be configured to reconnect at certain intervals. |

## What to collect so you can see it

- Process Creation
- Scheduled Job Metadata
- Network Connection Creation
- Network Traffic Flow

## Where it has shown up

- [Higaisa](https://attack.mitre.org/groups/G0126) sent the victim computer identifier in a User-Agent string back to the C2 server every 10 minutes.
- [ADVSTORESHELL](https://attack.mitre.org/software/S0045) collects, compresses, encrypts, and exfiltrates data to the C2 server every 10 minutes.
- [Chrommme](https://attack.mitre.org/software/S0667) can set itself to sleep before requesting a new command from C2.

## How you would notice

- **Windows:** Recurring network exfiltration initiated by scheduled or script-based processes exhibiting time-based regularity and consistent external destinations.
- **Linux:** Detection of cron-based or script-based recurring transfers where the same script, user, or destination reappears at predictable intervals.
- **macOS:** LaunchAgent or launchd recurring jobs initiating data transfer to consistent external IPs or domains with repeat timing signatures.

## What helps

- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker command and control infrastructure and malware can be used to mitigate activity at the network level. Signatures are often for unique indicators within protocols and may be based on the specific obfuscation technique used by a particular attacker or tool, and will likely be different across various malware families and versions. Attackers will likely change tool command and control signatures over time or construct protocols in such a way to avoid detection by common defensive tools.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1029](https://attack.mitre.org/techniques/T1029) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
