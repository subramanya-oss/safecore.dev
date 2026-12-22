---
title: Dynamic Resolution
subtitle: Their malware works out new server addresses as it goes.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:asks where
globe:changing names
server:finds them
:::

## How it works

Attackers may dynamically establish connections to command and control infrastructure to evade common detections and remediations. This may be achieved by using malware that shares a common algorithm with the infrastructure the attacker uses to receive the malware's communications. These calculations can be used to dynamically adjust parameters such as the domain name, IP address, or port number the malware uses for command and control.

Attackers may use dynamic resolution for the purpose of [Fallback Channels](/docs/security/t1008-fallback-channels). When contact is lost with the primary command and control server malware may employ dynamic resolution as a means to reestablishing command and control.

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks where"]) --> B["changing names"]
    B --> C["finds them"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Network Intrusion Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) has used dynamic DNS domains in C2 communications. |
| [AsyncRAT](https://attack.mitre.org/software/S1087) | Tool | [AsyncRAT](https://attack.mitre.org/software/S1087) can be configured to use dynamic DNS. |
| [ngrok](https://attack.mitre.org/software/S0508) | Tool | [ngrok](https://attack.mitre.org/software/S0508) can provide DGA for C2 servers through the use of random URL strings that change every 12 hours. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) can use domain generation algorithms in C2 communication. |
| [Bazar](https://attack.mitre.org/software/S0534) | Malware | [Bazar](https://attack.mitre.org/software/S0534) can implement DGA using the current date as a seed variable. |

## What to collect so you can see it

- Process Creation
- Network Traffic Flow
- Network Traffic Content
- Network Connection Creation

## The different ways

- **Fast Flux DNS** (T1568.001): Attackers may use Fast Flux DNS to hide a command and control channel behind an array of rapidly changing IP addresses linked to a single domain resolution.
- **Domain Generation Algorithms** (T1568.002): Attackers may make use of Domain Generation Algorithms (DGAs) to dynamically identify a destination domain for command and control traffic rather than relying on a list of static IP addresses or domains.
- **DNS Calculation** (T1568.003): Attackers may perform calculations on addresses returned in DNS results to determine which port and IP address to use for command and control, rather than relying on a predetermined port number or the actual returned IP address.

## Where it has shown up

- During [C0026](https://attack.mitre.org/campaigns/C0026), the threat actors re-registered a ClouDNS dynamic DNS subdomain which was previously used by [ANDROMEDA](https://attack.mitre.org/software/S1074).
- During [Indian Critical Infrastructure Intrusions](https://attack.mitre.org/campaigns/C0043), [RedEcho](https://attack.mitre.org/groups/G1042) used dynamic DNS domains associated with malicious infrastructure.
- During [Night Dragon](https://attack.mitre.org/campaigns/C0002), threat actors used dynamic DNS services for C2.

## How you would notice

- **Windows:** Correlate high-frequency or anomalous DNS query activity with processes that do not normally generate network requests (e.g., Office apps, system utilities). Detect pseudo-random or high-entropy domain lookups indicative of domain generation algorithms (DGAs).
- **Linux:** Monitor /var/log/audit/audit.log and DNS resolver logs for repeated failed lookups or connections to high-entropy domain names. Correlate suspicious DNS queries with process lineage (e.g., Python, bash, or unusual system daemons).
- **macOS:** Inspect unified logs for anomalous DNS resolutions triggered by non-network applications. Flag repeated connections to newly registered or algorithmically generated domains. Correlate with endpoint process telemetry.

## What helps

- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate activity at the network level. Malware researchers can reverse engineer malware variants that use dynamic resolution and determine future C2 infrastructure that the malware will attempt to contact, but this is a time and resource intensive effort.
- **Restrict Web-Based Content:** In some cases a local DNS sinkhole may be used to help prevent behaviors associated with dynamic resolution.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1568](https://attack.mitre.org/techniques/T1568) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
