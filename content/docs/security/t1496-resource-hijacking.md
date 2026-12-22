---
title: Resource Hijacking
subtitle: They use your computing power or bandwidth for their own profit.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:hijacks
server:your resources
money:their gain
:::

## How it works

Attackers may use the resources of co-opted systems to complete resource-intensive tasks, which may impact system and/or hosted service availability.

Resource hijacking may take a number of different forms. For example, attackers may:

::: details The longer story
* Leverage compute resources to mine cryptocurrency

* Sell network bandwidth to proxy networks

* Generate SMS traffic for profit

* Abuse cloud-based messaging services to send large quantities of spam messages

In some cases, attackers may use multiple types of Resource Hijacking at once.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: hijacks"]) --> B["your resources"]
    B --> C["their gain"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Imminent Monitor](https://attack.mitre.org/software/S0434) | Tool | [Imminent Monitor](https://attack.mitre.org/software/S0434) has the capability to run a cryptocurrency miner on the victim machine. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) can deploy follow-on cryptocurrency mining payloads. |
| [Hildegard](https://attack.mitre.org/software/S0601) | Malware | [Hildegard](https://attack.mitre.org/software/S0601) has used xmrig to mine cryptocurrency. |
| [Lucifer](https://attack.mitre.org/software/S0532) | Malware | [Lucifer](https://attack.mitre.org/software/S0532) can use system resources to mine cryptocurrency, dropping XMRig to mine Monero. |
| [LoudMiner](https://attack.mitre.org/software/S0451) | Malware | [LoudMiner](https://attack.mitre.org/software/S0451) harvested system resources to mine cryptocurrency, using XMRig to mine Monero. |

## What to collect so you can see it

- Process Creation
- Host Status
- Network Traffic Flow
- Network Connection Creation

## The different ways

- **Compute Hijacking** (T1496.001): Attackers may use the compute resources of co-opted systems to complete resource-intensive tasks, which may impact system and/or hosted service availability.
- **Bandwidth Hijacking** (T1496.002): Attackers may use the network bandwidth resources of co-opted systems to complete resource-intensive tasks, which may impact system and/or hosted service availability.
- **SMS Pumping** (T1496.003): Attackers may use messaging services for SMS pumping, which may impact system and/or hosted service availability.
- **Cloud Service Hijacking** (T1496.004): Attackers may use compromised software-as-a-service (SaaS) applications to complete resource-intensive tasks, which may impact hosted service availability.

## How you would notice

- **Windows:** Persistent high CPU utilization combined with suspicious command-line execution (e.g., mining tools or obfuscated scripts) and outbound connections to mining/proxy networks.
- **Linux:** Abnormal CPU/memory usage by unauthorized processes with outbound connections to known mining pools or using cron jobs/scripts to maintain persistence.
- **macOS:** Background launch agents/daemons with high CPU use and network access to external mining services.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1496](https://attack.mitre.org/techniques/T1496) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, IaaS, Linux, macOS, Containers, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
