---
title: Data Obfuscation
subtitle: They disguise their messages so the traffic looks like ordinary noise.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
mask:disguise
chat:message
eye:looks harmless
:::

## How it works

Attackers may obfuscate command and control traffic to make it more difficult to detect. Command and control (C2) communications are hidden (but not necessarily encrypted) in an attempt to make the content more difficult to discover or decipher and to make the communication less conspicuous and hide commands from being seen. This encompasses many methods, such as adding junk data to protocol traffic, using steganography, or impersonating legitimate protocols.

## The flow

```mermaid
flowchart TD
    A(["Attacker: disguise"]) --> B["message"]
    B --> C["looks harmless"]
    B -. "you can notice it in" .-> D[/"Network Traffic Content"/]
    A -. "you can limit it with" .-> E{{"Network Intrusion Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Sliver](https://attack.mitre.org/software/S0633) | Tool | [Sliver](https://attack.mitre.org/software/S0633) can encode binary data into a .PNG file for C2 communication. |
| [evilginx2](https://attack.mitre.org/software/S9003) | Tool | [evilginx2](https://attack.mitre.org/software/S9003) can modify the Origin and Referrer fields in HTTPS headers it relays between intended victims and legitimate websites to comply with cross-origin resource sharing (CORS) restrictions. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) can use the HTTP protocol for C2 communication, while hiding the actual data in either an HTTP header, URI parameter, the transaction body, or appending it to the URI. [Cobalt Strike](https://attack.mitre.org/software/S0154) has also added Host: ocsp.verisign.com to HTTP headers to mimic Online Certificate Status Protocol (OCSP) traffic. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can mimic HTTP protocol with custom HTTP “verbs” HIDE, ZVVP, and NOP. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) will retrieved encrypted commands from its command and control server for follow-on actions such as cryptocurrency mining. |

## What to collect so you can see it

- Network Traffic Content
- Network Connection Creation
- Process Creation

## The different ways

- **Junk Data** (T1001.001): Attackers may add junk data to protocols used for command and control to make detection more difficult.
- **Steganography** (T1001.002): Attackers may use steganographic techniques to hide command and control traffic to make detection efforts more difficult.
- **Protocol or Service Impersonation** (T1001.003): Attackers may impersonate legitimate protocols or web service traffic to disguise command and control activity and thwart analysis efforts.

## Where it has shown up

- During [Operation Wocao](https://attack.mitre.org/campaigns/C0014), threat actors encrypted IP addresses used for "Agent" proxy hops with RC4.
- [Gamaredon Group](https://attack.mitre.org/groups/G0047) has used obfuscated VBScripts with randomly generated variable names and concatenated strings.
- [DarkGate](https://attack.mitre.org/software/S1111) will retrieved encrypted commands from its command and control server for follow-on actions such as cryptocurrency mining.

## How you would notice

- **Windows:** Detects excessive outbound traffic to remote host over HTTP(S) from uncommon or previously unseen processes.
- **Linux:** Identifies custom or previously unseen userland processes initiating high-volume HTTP connections with low response volume.
- **macOS:** Flags unexpected user applications initiating long-lived HTTP(S) sessions with irregular traffic patterns.

## What helps

- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate some obfuscation activity at the network level.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1001](https://attack.mitre.org/techniques/T1001) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
