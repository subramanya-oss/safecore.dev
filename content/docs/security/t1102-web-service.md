---
title: Web Service
subtitle: They use popular online services to pass instructions back and forth.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:orders
cloud:popular service
mask:looks normal
:::

## How it works

Attackers may use an existing, legitimate external Web service as a means for relaying data to/from a compromised system. Popular websites, cloud services, and social media acting as a mechanism for C2 may give a significant amount of cover due to the likelihood that hosts within a network are already communicating with them prior to a compromise. Using common services, such as those offered by Google, Microsoft, or Twitter, makes it easier for attackers to hide in expected noise. Web service providers commonly use SSL/TLS encryption, giving attackers an added level of protection.

Use of Web services may also protect back-end C2 infrastructure from discovery through malware binary analysis while also enabling operational resiliency (since this infrastructure may be dynamically changed).

## The flow

```mermaid
flowchart TD
    A(["Attacker: orders"]) --> B["popular service"]
    B --> C["looks normal"]
    B -. "you can notice it in" .-> D[/"Network Connection Creation"/]
    A -. "you can limit it with" .-> E{{"Network Intrusion Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use Dropbox and GitHub for C2. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can use legitimate websites for external C2 channels including Slack, Discord, and MS Teams. |
| [ngrok](https://attack.mitre.org/software/S0508) | Tool | [ngrok](https://attack.mitre.org/software/S0508) has been used by threat actors to proxy C2 connections to ngrok service subdomains. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has leveraged GitHub commit-search API to recover fallback C2 domains stored in auto-created public Github repositories. |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | [Vidar](https://attack.mitre.org/software/S9050) has used Telegram and Steam dead drop resolvers to recover its C2 domain. |

## What to collect so you can see it

- Network Connection Creation
- Network Traffic Content
- Network Traffic Flow

## The different ways

- **Dead Drop Resolver** (T1102.001): Attackers may use an existing, legitimate external Web service to host information that points to additional command and control (C2) infrastructure.
- **Bidirectional Communication** (T1102.002): Attackers may use an existing, legitimate external Web service as a means for sending commands to and receiving output from a compromised system over the Web service channel.
- **One-Way Communication** (T1102.003): Attackers may use an existing, legitimate external Web service as a means for sending commands to a compromised system without receiving return output over the Web service channel.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker used a legitimate residential proxy provider for C2 communications.
- [APT41 DUST](https://attack.mitre.org/campaigns/C0040) used compromised Google Workspace accounts for command and control.
- During [C0017](https://attack.mitre.org/campaigns/C0017), [APT41](https://attack.mitre.org/groups/G0096) used the Cloudflare services for C2 communications.

## How you would notice

- **Windows:** Detects unusual outbound connections to web services from uncommon processes using SSL/TLS, particularly those exhibiting high outbound data volume or persistence.
- **Linux:** Detects command-line tools, agents, or scripts making outbound HTTPS connections to popular web services like Discord, Slack, Dropbox, or Graph API in an unusual context.
- **macOS:** Detects user agents or background services making unauthorized or unscheduled web API calls to cloud/web services over HTTPS.

## What helps

- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate activity at the network level.
- **Restrict Web-Based Content:** Web proxies can be used to enforce external network communication policy that prevents use of unauthorized external services.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1102](https://attack.mitre.org/techniques/T1102) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
