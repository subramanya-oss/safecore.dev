---
title: Hide Infrastructure
subtitle: They hide their servers behind other services.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
server:their server
cloud:front service
mask:hard to find
:::

## How it works

Attackers may manipulate network traffic to hide and evade detection of their C2 infrastructure. This can be accomplished by identifying and filtering traffic from defensive tools, masking malicious domains to obfuscate the true destination from both automated scanning tools and security researchers, and otherwise hiding malicious artifacts to delay discovery and prolong the effectiveness of attacker infrastructure that could otherwise be identified, blocked, or taken down entirely.

C2 networks may include the use of [Proxy](/docs/security/t1090-proxy) or VPNs to disguise IP addresses, which can allow attackers to blend in with normal network traffic and bypass conditional access policies or anti-abuse protections. For example, an attacker may use a virtual private cloud to spoof their IP address to closer align with a victim's IP address ranges. This may also bypass security measures relying on geolocation of the source IP address.

::: details The longer story
Attackers may also attempt to filter network traffic to evade defensive tools in numerous ways, including blocking/redirecting common incident responder or security appliance user agents. Filtering traffic based on IP and geo-fencing may also avoid automated sandboxing or researcher activity (i.e., [Virtualization/Sandbox Evasion](/docs/security/t1497-virtualization-sandbox-evasion)).

Hiding C2 infrastructure may also be supported by [Resource Development](https://attack.mitre.org/tactics/TA0042) activities such as [Acquire Infrastructure](/docs/security/t1583-acquire-infrastructure) and [Compromise Infrastructure](/docs/security/t1584-compromise-infrastructure). For example, using widely trusted hosting services or domains such as prominent URL shortening providers or marketing services for C2 networks may enable attackers to present benign content that later redirects victims to malicious web pages or infrastructure once specific conditions are met.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: their server"]) --> B["front service"]
    B --> C["hard to find"]
    B -. "you can notice it in" .-> D[/"Domain Registration"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) command and control includes hard-coded domains in the malware masquerading as legitimate services such as Akamai CDN or Amazon Web Services. |
| [UPSTYLE](https://attack.mitre.org/software/S1164) | Malware | [UPSTYLE](https://attack.mitre.org/software/S1164) attempts to retrieve a non-existent webpage from the command and control server resulting in hidden commands sent via resulting error messages. |
| [JumbledPath](https://attack.mitre.org/software/S1206) | Malware | [JumbledPath](https://attack.mitre.org/software/S1206) can use a chain of jump hosts to communicate with compromised devices to obscure actor infrastructure. |

## What to collect so you can see it

- Domain Registration
- Process Creation
- Network Traffic Content
- Network Connection Creation

## Where it has shown up

- During [Operation Digital Eye](https://attack.mitre.org/campaigns/C0061), threat actors used public Cloud infrastructure to mask malicious activity.
- [Quad7 Activity](https://attack.mitre.org/campaigns/C0055) has rotated the compromised SOHO IPs used in password spraying activity to hamper detection and network blocking activities by defenders.
- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) set the hostnames of their C2 infrastructure to match legitimate hostnames in the victim environment. They also used IP addresses originating from the same country as the victim for their VPN infrastructure.

## How you would notice

- **Windows:** Monitor DNS queries, proxy logs, and user-agent strings for anomalous patterns associated with attacker attempts to hide infrastructure. Defenders may observe DNS resolutions to short-lived domains, abnormal WHOIS registration data, or filtering of known defensive/responder IP addresses.
- **Linux:** Detect attackers filtering traffic or modifying server responses to evade scanning. Monitor iptables, nftables, or proxy configurations that deny or redirect requests from known scanning agents or defensive tools.
- **macOS:** Monitor unified logs for manipulation of proxy configurations, DNS resolution, or filtering rules. Attackers may redirect responses or use trusted domains that later resolve to malicious C2 infrastructure.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1665](https://attack.mitre.org/techniques/T1665) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
