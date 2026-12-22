---
title: Disable or Modify Tools
subtitle: They switch off or cripple your security tools.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:disables
shield:your defences
eye:blind
:::

## How it works

Attackers may disable, degrade, or tamper with security tools or applications (e.g., endpoint detection and response (EDR) tools, intrusion detection systems (IDS), antivirus, logging agents, sensors, etc.) to impair or reduce visibility of defensive capabilities. This may include stopping specific services, killing processes, modifying or deleting tool configuration files and Registry keys, or preventing tools from updating. This may also include impairing defenses more broadly by disrupting preventative, detection, and response mechanisms across host, network, and cloud environments.

In addition to directly targeting tools, attackers may block or manipulate indicators and telemetry used for detection. This includes maliciously disabling or redirecting sensors such as Event Tracing for Windows (ETW), modifying event log configurations (e.g., redirecting Security logs), or interfering with logging pipelines and forwarding mechanisms (e.g., SIEM ingestion).

::: details The longer story
More advanced techniques include leveraging legitimate drivers or debugging mechanisms to render tools non-functional, bypassing anti-tampering protections, and targeting specific defenses such as Sysmon or cloud monitoring agents. Attackers may also disrupt broader defensive operations, including update mechanisms, logging infrastructure (e.g., syslog), or event aggregation, further degrading an organization’s ability to detect and respond to malicious activity.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: disables"]) --> B["your defences"]
    B --> C["blind"]
    B -. "you can notice it in" .-> D[/"Service Metadata"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692)'s `amsiPatch.py` module can disable Antimalware Scan Interface (AMSI) functions. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) has a module to clear event logs with PowerShell. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has the ability to hide memory artifacts and to patch Event Tracing for Windows (ETW) and the Anti Malware Scan Interface (AMSI). |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can disable or otherwise restrict various AWS logging services, such as AWS CloudTrail and VPC flow logs. |
| [Donut](https://attack.mitre.org/software/S0695) | Tool | [Donut](https://attack.mitre.org/software/S0695) can patch Antimalware Scan Interface (AMSI), Windows Lockdown Policy (WLDP), as well as exit-related [Native API](/docs/security/t1106-native-api) functions to avoid process termination. |

## What to collect so you can see it

- Service Metadata
- Process Creation
- Service Creation
- Process Termination

## The different ways

- **Disable or Modify Windows Event Log** (T1685.001): Attackers may disable or modify the Windows Event Log to limit data that can be leveraged for detections and audits.
- **Disable or Modify Cloud Log** (T1685.002): An attacker may disable or modify cloud logging capabilities and integrations to limit what data is collected on their activities and avoid detection.
- **Modify or Spoof Tool UI** (T1685.003): Attackers may spoof or manipulate security tool user interfaces (UIs) to falsely indicate tools are functioning normally and delay detection and response.
- **Disable or Modify Linux Audit System Log** (T1685.004): Attackers may disable or modify the Linux Audit system to hide malicious activity and avoid detection.
- **Clear Windows Event Logs** (T1685.005): Attackers may clear Windows Event Logs to hide the activity of an intrusion.
- **Clear Linux or Mac System Logs** (T1685.006): Attackers may clear system logs to hide evidence of an intrusion. macOS and Linux both keep track of system or user-initiated actions via system logs.
- **Impair Autonomous Defenses** (T1685.007): Attackers may use methods like Indirect Prompt Injection to disrupt, disable, or otherwise impair autonomous defensive capabilities such as LLM-assisted processing of malware, artifacts, or activity.

## Where it has shown up

- During the [2015 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0028), [Sandworm Team](https://attack.mitre.org/groups/G0034) modified in-registry internet settings to lower internet security.
- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) modified the Authentication, Authorization, and Accounting (AAA) function of targeted Cisco ASA appliances to allow the threat actor to bypass normal AAA operations.
- During [Cutting Edge](https://attack.mitre.org/campaigns/C0029), threat actors disabled logging and modified the `compcheckresult.cgi` component to edit the Ivanti Connect Secure built-in Integrity Checker exclusion list to evade detection.

## How you would notice

- **Windows:** Detection of attacker behavior that disables or modifies security tools, including killing AV/EDR processes, stopping services, altering Sysmon registry keys, or tampering with exclusion lists. Defenders observe process/service termination, registry modification, and abnormal absence of expected telemetry.
- **Linux:** Detects kill/systemctl/service commands against EDR, auditd, falco, osquery, rsyslog, journald, or agent processes; configuration edits disabling startup; module unload attempts; abrupt cessation of logs after privileged shell execution.
- **macOS:** Detection of attacker disabling endpoint security tools by unloading launch agents/daemons, modifying configuration profiles, or disabling Gatekeeper/XProtect/logging settings, or removing endpoint agents followed by telemetry loss.

## What helps

- **Audit:** Periodically verify that tools are functioning appropriately – for example, that all expected hosts with EDRs or monitoring agents are checking in to the central console. Check EDRs to ensure that no unexpected exclusion paths have been added. In Microsoft Defender for Endpoint, exclusions can be reviewed with the `Get-MpPreference` cmdlet.
- **Disable or Remove Feature or Program:** Consider removing previous versions of tools that are unnecessary to the environment when possible.
- **Execution Prevention:** Use application control where appropriate, especially regarding the execution of tools outside of the organization's security policies (such as rootkit removal tools) that have been abused to impair system defenses. Ensure that only approved security applications are used and running on enterprise systems.
- **Restrict File and Directory Permissions:** Ensure proper process and file permissions are in place to prevent attackers from disabling or interfering with security services.
- **Restrict Registry Permissions:** Ensure proper Registry permissions are in place to prevent attackers from disabling or interfering with security services.
- **Software Configuration:** Consider automatically relaunching forwarding mechanisms at recurring intervals (ex: temporal, on-logon, etc.) as well as applying appropriate change management to firewall rules and other related system configurations.
- **User Account Management:** Ensure proper user permissions are in place to prevent attackers from disabling or interfering with security services.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1685](https://attack.mitre.org/techniques/T1685) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, Executable Allowlisting, Executable Denylisting, Local File Permissions, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, ESXi, IaaS, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
