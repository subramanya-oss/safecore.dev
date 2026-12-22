---
title: Exfiltration
subtitle: The attacker takes data out.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
box:your data
pipe:a way out
cloud:their storage
:::

## The idea

The attacker is trying to steal data.

Exfiltration consists of techniques that attackers may use to steal data from your network. Once they’ve collected data, attackers often package it to avoid detection while removing it. This can include compression and encryption. Techniques for getting data out of a target network typically include transferring it over their command and control channel or an alternate channel and may also include putting size limits on the transmission.

## The 10 techniques

| Technique | In plain words |
| --- | --- |
| [AI-Enabled Exfiltration](/docs/security/t1700-ai-enabled-exfiltration) | They get an AI system to carry your data out. |
| [Automated Exfiltration](/docs/security/t1020-automated-exfiltration) | They let a script ship the data out on its own. |
| [Data Transfer Size Limits](/docs/security/t1030-data-transfer-size-limits) | They send data in small pieces to stay under alarm limits. |
| [Exfiltration Over Alternative Protocol](/docs/security/t1048-exfiltration-over-alternative-protocol) | They sneak data out over a protocol you were not watching. |
| [Exfiltration Over C2 Channel](/docs/security/t1041-exfiltration-over-c2-channel) | They send stolen data back along the same line they use to control you. |
| [Exfiltration Over Other Network Medium](/docs/security/t1011-exfiltration-over-other-network-medium) | They send data out over a second route, such as Bluetooth or a phone link. |
| [Exfiltration Over Physical Medium](/docs/security/t1052-exfiltration-over-physical-medium) | They carry data out physically, on a drive or a phone. |
| [Exfiltration Over Web Service](/docs/security/t1567-exfiltration-over-web-service) | They upload data to a popular web service. |
| [Scheduled Transfer](/docs/security/t1029-scheduled-transfer) | They send data out on a timetable, to blend in with normal hours. |
| [Transfer Data to Cloud Account](/docs/security/t1537-transfer-data-to-cloud-account) | They copy your data into their own cloud account. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
