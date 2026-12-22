---
title: Exfiltration Over Web Service
subtitle: They upload data to a popular web service.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:data
globe:trusted site
cloud:their copy
:::

## How it works

Attackers may use an existing, legitimate external Web service to exfiltrate data rather than their primary command and control channel. Popular Web services acting as an exfiltration mechanism may give a significant amount of cover due to the likelihood that hosts within a network are already communicating with them prior to compromise. Firewall rules may also already exist to permit traffic to these services.

Web service providers also commonly use SSL/TLS encryption, giving attackers an added level of protection.

## The flow

```mermaid
flowchart TD
    A(["Attacker: data"]) --> B["trusted site"]
    B --> C["their copy"]
    B -. "you can notice it in" .-> D[/"File Access"/]
    A -. "you can limit it with" .-> E{{"Data Loss Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use GitHub for data exfiltration. |
| [Rclone](https://attack.mitre.org/software/S1040) | Tool | [Rclone](https://attack.mitre.org/software/S1040) can exfiltrate data to cloud storage services such as Dropbox, Google Drive, Amazon S3, and MEGA. |
| [ngrok](https://attack.mitre.org/software/S0508) | Tool | [ngrok](https://attack.mitre.org/software/S0508) has been used by threat actors to configure servers for data exfiltration. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has exfiltrated data through the use of the victim’s own GitHub repository by creating a new public repository using a unique naming convention from a curated list of key words or themes. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) can create a repository in the victim's GitHub account using the victim's own GITHUB_TOKEN to upload stolen credentials. |

## What to collect so you can see it

- File Access
- Process Creation
- Network Connection Creation
- Network Traffic Content

## The different ways

- **Exfiltration to Code Repository** (T1567.001): Attackers may exfiltrate data to a code repository rather than over their primary command and control channel.
- **Exfiltration to Cloud Storage** (T1567.002): Attackers may exfiltrate data to a cloud storage service rather than over their primary command and control channel.
- **Exfiltration to Text Storage Sites** (T1567.003): Attackers may exfiltrate data to text storage sites instead of their primary command and control channel.
- **Exfiltration Over Webhook** (T1567.004): Attackers may exfiltrate data to a webhook endpoint rather than over their primary command and control channel.

## Where it has shown up

- During [APT28 Nearest Neighbor Campaign](https://attack.mitre.org/campaigns/C0051), [APT28](https://attack.mitre.org/groups/G0007) exfiltrated data over public-facing webservers – such as Google Drive.
- During the [Anthropic AI-orchestrated Campaign](https://attack.mitre.org/campaigns/C0062), the attacker used Claude Code to generate a detailed summary report of collected data, which is then reviewed and approved by the attacker prior to exfiltration of data over Claude.
- During [C0017](https://attack.mitre.org/campaigns/C0017), [APT41](https://attack.mitre.org/groups/G0096) used Cloudflare services for data exfiltration.

## How you would notice

- **Windows:** Processes that normally do not initiate network communications suddenly making outbound HTTPS connections with high outbound-to-inbound data ratios. Defender view: correlation between process creation logs (e.g., Word, Excel, PowerShell) and subsequent anomalous network traffic volumes toward common web services (Dropbox, Google Drive, OneDrive).
- **Linux:** Processes (tar, curl, python scripts) accessing large file sets and initiating outbound HTTPS POST requests with payload sizes inconsistent with baseline activity. Defender perspective: detect abnormal sequence of file archival followed by encrypted uploads to external web services.
- **macOS:** Office apps or scripts writing files followed by xattr manipulation (to evade quarantine) and subsequent HTTPS uploads. Defender perspective: anomalous file modification + outbound TLS traffic originating from non-networking apps (Word, Excel, Preview).

## What helps

- **Data Loss Prevention:** Data loss prevention can be detect and block sensitive data being uploaded to web services via web browsers.
- **Restrict Web-Based Content:** Web proxies can be used to enforce an external network communication policy that prevents use of unauthorized external services.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1567](https://attack.mitre.org/techniques/T1567) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | PR.DS Data security, PR.PS Platform security |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
