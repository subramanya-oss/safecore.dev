---
title: Exfiltration Over C2 Channel
subtitle: They send stolen data back along the same line they use to control you.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:data
link:control line
server:their server
:::

## How it works

Attackers may steal data by exfiltrating it over an existing command and control channel. Stolen data is encoded into the normal communications channel using the same protocol as command and control communications.

## The flow

```mermaid
flowchart TD
    A(["Attacker: data"]) --> B["control line"]
    B --> C["their server"]
    B -. "you can notice it in" .-> D[/"Network Traffic Content"/]
    A -. "you can limit it with" .-> E{{"Data Loss Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can send data gathered from a target through the command and control channel. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can transfer files from an infected host to the C2 server. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can send screenshots files, keylogger data, files, and recorded audio back to the C2 server. |
| [Sliver](https://attack.mitre.org/software/S0633) | Tool | [Sliver](https://attack.mitre.org/software/S0633) can exfiltrate files from the victim using the `download` command. |
| [PcShare](https://attack.mitre.org/software/S1050) | Tool | [PcShare](https://attack.mitre.org/software/S1050) can upload files and information from a compromised host to its C2 servers. |

## What to collect so you can see it

- Network Traffic Content
- Process Creation
- Network Traffic Flow
- Network Connection Creation

## Where it has shown up

- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) included use of existing command and control channels for data exfiltration.
- During [C0017](https://attack.mitre.org/campaigns/C0017), [APT41](https://attack.mitre.org/groups/G0096) used its Cloudflare services C2 channels for data exfiltration.
- During [Frankenstein](https://attack.mitre.org/campaigns/C0001), the threat actors collected information via [Empire](https://attack.mitre.org/software/S0363), which sent the data back to the attacker's C2.

## How you would notice

- **Windows:** Identifies suspicious outbound traffic volume mismatches from processes that typically do not generate network activity, particularly over C2 protocols like HTTPS, DNS, or custom TCP/UDP ports, following file or data access.
- **Linux:** Monitors for processes reading sensitive files then immediately initiating unusual outbound connections or bulk transfer sessions over persistent sockets, particularly with encrypted or binary payloads.
- **macOS:** Detects unauthorized applications or scripts accessing sensitive data followed by establishing encrypted outbound communication to rare external destinations or with abnormal byte ratios.

## What helps

- **Data Loss Prevention:** Data loss prevention can detect and block sensitive data being sent over unencrypted protocols.
- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate activity at the network level. Signatures are often for unique indicators within protocols and may be based on the specific obfuscation technique used by a particular attacker or tool, and will likely be different across various malware families and versions. Attackers will likely change tool command and control signatures over time or construct protocols in such a way to avoid detection by common defensive tools.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1041](https://attack.mitre.org/techniques/T1041) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | PR.DS Data security, DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
