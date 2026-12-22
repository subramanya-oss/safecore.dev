---
title: Data Encoding
subtitle: They encode their traffic so it is harder to read.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:orders
mask:encoded
globe:passes by
:::

## How it works

Attackers may encode data to make the content of command and control traffic more difficult to detect. Command and control (C2) information can be encoded using a standard data encoding system. Use of data encoding may adhere to existing protocol specifications and includes use of ASCII, Unicode, Base64, MIME, or other binary-to-text and character encoding systems. Some data encoding systems may also result in data compression, such as gzip.

## The flow

```mermaid
flowchart TD
    A(["Attacker: orders"]) --> B["encoded"]
    B --> C["passes by"]
    B -. "you can notice it in" .-> D[/"Network Traffic Content"/]
    A -. "you can limit it with" .-> E{{"Network Intrusion Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can serialize collected data with Protobuf. |
| [Sliver](https://attack.mitre.org/software/S0633) | Tool | [Sliver](https://attack.mitre.org/software/S0633) can use standard encoding techniques like gzip and hex to ASCII to encode the C2 communication payload. |
| [evilginx2](https://attack.mitre.org/software/S9003) | Tool | [evilginx2](https://attack.mitre.org/software/S9003) can randomly generate and Base64 encode parameters in phishing links to defeat static detection. |
| [Mythic](https://attack.mitre.org/software/S0699) | Tool | [Mythic](https://attack.mitre.org/software/S0699) provides various transform functions to encode and/or randomize C2 data. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) can use Base64, URL-safe Base64, or NetBIOS encoding in its C2 traffic. |

## What to collect so you can see it

- Network Traffic Content
- Command Execution
- Process Creation
- Network Connection Creation

## The different ways

- **Standard Encoding** (T1132.001): Attackers may encode data with a standard data encoding system to make the content of command and control traffic more difficult to detect.
- **Non-Standard Encoding** (T1132.002): Attackers may encode data with a non-standard data encoding system to make the content of command and control traffic more difficult to detect.

## Where it has shown up

- [Velvet Ant](https://attack.mitre.org/groups/G1047) sent commands to compromised F5 BIG-IP devices in an encoded format requiring a passkey before interpretation and execution.
- After encrypting C2 data, [BADNEWS](https://attack.mitre.org/software/S0128) converts it into a hexadecimal representation and then encodes it into base64.
- [H1N1](https://attack.mitre.org/software/S0132) obfuscates C2 traffic with an altered version of base64.

## How you would notice

- **Windows:** Atypical processes (e.g., powershell.exe, regsvr32.exe) encode large outbound traffic using Base64 or other character encodings; this traffic is sent over uncommon ports or embedded in protocol fields (e.g., HTTP cookies or headers).
- **Linux:** Custom scripts or processes encode outbound traffic using gzip, Base64, or hex prior to exfiltration via curl, wget, or custom sockets. Encoding typically occurs before or during outbound connections from non-network daemons.
- **macOS:** Processes use built-in encoding utilities (e.g., `base64`, `xxd`, or `plutil`) to encode file contents followed by HTTP/HTTPS transfer via curl or custom applications.

## What helps

- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate activity at the network level. Signatures are often for unique indicators within protocols and may be based on the specific obfuscation technique used by a particular attacker or tool, and will likely be different across various malware families and versions. Attackers will likely change tool C2 signatures over time or construct protocols in such a way as to avoid detection by common defensive tools.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1132](https://attack.mitre.org/techniques/T1132) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
