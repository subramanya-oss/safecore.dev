---
title: Content Injection
subtitle: They inject harmful content into traffic on its way to you.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:injects
pipe:in transit
laptop:you receive it
:::

## How it works

Attackers may gain access and continuously communicate with victims by injecting malicious content into systems through online network traffic. Rather than luring victims to malicious payloads hosted on a compromised website (i.e., [Drive-by Target](/docs/security/t1608-stage-capabilities) followed by [Drive-by Compromise](/docs/security/t1189-drive-by-compromise)), attackers may initially access victims through compromised data-transfer channels where they can manipulate traffic and/or inject their own content. These compromised online network channels may also be used to deliver additional payloads (i.e., [Ingress Tool Transfer](/docs/security/t1105-ingress-tool-transfer)) and other data to already compromised systems.

Attackers may inject content to victim systems in various ways, including:

::: details The longer story
* From the middle, where the attacker is in-between legitimate online client-server communications (**Note:** this is similar but distinct from [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle), which describes AiTM activity solely within an enterprise environment)

* From the side, where malicious content is injected and races to the client as a fake response to requests of a legitimate online server

Content injection is often the result of compromised upstream communication channels, for example at the level of an internet service provider (ISP) as is the case with "lawful interception."
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: injects"]) --> B["in transit"]
    B --> C["you receive it"]
    B -. "you can notice it in" .-> D[/"File Creation"/]
    A -. "you can limit it with" .-> E{{"Encrypt Sensitive Information"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Disco](https://attack.mitre.org/software/S1088) | Malware | [Disco](https://attack.mitre.org/software/S1088) has achieved initial access and execution through content injection into DNS,  HTTP, and SMB replies to targeted hosts that redirect them to download malicious files. |

## What to collect so you can see it

- File Creation
- Network Traffic Content
- Process Creation
- Command Execution

## Where it has shown up

- [MoustachedBouncer](https://attack.mitre.org/groups/G1019) has injected content into DNS, HTTP, and SMB replies to redirect specifically-targeted victims to a fake Windows Update page to download malware.
- [Disco](https://attack.mitre.org/software/S1088) has achieved initial access and execution through content injection into DNS,  HTTP, and SMB replies to targeted hosts that redirect them to download malicious files.

## How you would notice

- **Windows:** Detect suspicious file creations and process executions triggered by browser activity (e.g., injected payloads written to %AppData% or Temp directories, then executed). Correlate network anomalies with subsequent local process creation or script execution.
- **Linux:** Detect curl/wget commands saving executable/script payloads to /tmp or /var/tmp followed by execution. Monitor packet captures or IDS/IPS alerts for injected responses or mismatched content types.
- **macOS:** Monitor unified logs for processes spawned from Safari or other browsers that immediately load scripts or executables. Detect file drops in ~/Library/Caches or ~/Downloads that execute shortly after being written.

## What helps

- **Encrypt Sensitive Information:** Where possible, ensure that online traffic is appropriately encrypted through services such as trusted VPNs.
- **Restrict Web-Based Content:** Consider blocking download/transfer and execution of potentially uncommon file types known to be used in attacker campaigns.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1659](https://attack.mitre.org/techniques/T1659) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access), [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | PR.DS Data security, PR.PS Platform security |
| **D3FEND** | File Encryption, Disk Encryption, Message Encryption, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
