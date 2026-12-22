---
title: BITS Jobs
subtitle: They misuse Windows' background download service to fetch or run things.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
cloud:their file
gear:BITS service
laptop:arrives quietly
:::

## How it works

Attackers may abuse BITS jobs to persistently execute code and perform various background tasks. Windows Background Intelligent Transfer Service (BITS) is a low-bandwidth, asynchronous file transfer mechanism exposed through [Component Object Model](/docs/security/t1559-inter-process-communication) (COM). BITS is commonly used by updaters, messengers, and other applications preferred to operate in the background (using available idle bandwidth) without interrupting other networked applications. File transfer tasks are implemented as BITS jobs, which contain a queue of one or more file operations.

The interface to create and manage BITS jobs is accessible through [PowerShell](/docs/security/t1059-command-and-scripting-interpreter) and the [BITSAdmin](https://attack.mitre.org/software/S0190) tool.

::: details The longer story
Attackers may abuse BITS to download (e.g. [Ingress Tool Transfer](/docs/security/t1105-ingress-tool-transfer)), execute, and even clean up after running malicious code (e.g. [Indicator Removal](/docs/security/t1070-indicator-removal)). BITS tasks are self-contained in the BITS job database, without new files or registry modifications, and often permitted by host firewalls. BITS enabled execution may also enable persistence by creating long-standing jobs (the default maximum lifetime is 90 days and extendable) or invoking an arbitrary program when a job completes or errors (including after system reboots).

BITS upload functionalities can also be used to perform [Exfiltration Over Alternative Protocol](/docs/security/t1048-exfiltration-over-alternative-protocol).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: their file"]) --> B["BITS service"]
    B --> C["arrives quietly"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Filter Network Traffic"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [BITSAdmin](https://attack.mitre.org/software/S0190) | Tool | [BITSAdmin](https://attack.mitre.org/software/S0190) can be used to create [BITS Jobs](/docs/security/t1197-bits-jobs) to launch a malicious process. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) can download a hosted "beacon" payload using [BITSAdmin](https://attack.mitre.org/software/S0190). |
| [Bazar](https://attack.mitre.org/software/S0534) | Malware | [Bazar](https://attack.mitre.org/software/S0534) has been downloaded via Windows BITS functionality. |
| [Egregor](https://attack.mitre.org/software/S0554) | Malware | [Egregor](https://attack.mitre.org/software/S0554) has used BITSadmin to download and execute malicious DLLs. |
| [MarkiRAT](https://attack.mitre.org/software/S0652) | Malware | [MarkiRAT](https://attack.mitre.org/software/S0652) can use BITS Utility to connect with the C2 server. |

## What to collect so you can see it

- Process Creation
- Network Connection Creation
- Command Execution
- Service Creation

## Where it has shown up

- [APT39](https://attack.mitre.org/groups/G0087) has used the BITS protocol to exfiltrate stolen data from a compromised host.
- [APT41](https://attack.mitre.org/groups/G0096) used [BITSAdmin](https://attack.mitre.org/software/S0190) to download and install payloads.
- [Leviathan](https://attack.mitre.org/groups/G0065) has used [BITSAdmin](https://attack.mitre.org/software/S0190) to download additional tools.

## How you would notice

- **Windows:** Behavioral chain: (1) An actor creates or modifies a BITS job via bitsadmin.exe, PowerShell BITS cmdlets, or COM; (2) the job performs HTTP(S)/SMB network transfers while the owning user is logged on; (3) upon job completion/error, BITS launches a notify command (SetNotifyCmdLine) from svchost.exe -k netsvcs -s BITS, often establishing persistence by keeping long-lived jobs. The strategy correlates process creation, command/script telemetry, BITS-Client operational events, and network connections initiated by BITS.

## What helps

- **Filter Network Traffic:** Modify network and/or host firewall rules, as well as other network controls, to only allow legitimate BITS traffic.
- **Operating System Configuration:** Consider reducing the default BITS job lifetime in Group Policy or by editing the `JobInactivityTimeout` and `MaxDownloadTime` Registry values in ` HKEY_LOCAL_MACHINE\Software\Policies\Microsoft\Windows\BITS`.
- **User Account Management:** Consider limiting access to the BITS interface to specific users or groups.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1197](https://attack.mitre.org/techniques/T1197) |
| **Tactic** | [Execution](/docs/security/tactic-execution), [Persistence](/docs/security/tactic-persistence), [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Network Traffic Filtering, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
