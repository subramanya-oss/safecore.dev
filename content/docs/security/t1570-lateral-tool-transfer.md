---
title: Lateral Tool Transfer
subtitle: They copy their tools from one machine to the next.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
box:tools
link:inside network
server:next machine
:::

## How it works

Attackers may transfer tools or other files between systems in a compromised environment. Once brought into the victim environment (i.e., [Ingress Tool Transfer](/docs/security/t1105-ingress-tool-transfer)) files may then be copied from one system to another to stage attacker tools or other files over the course of an operation.

Attackers may copy files between internal victim systems to support lateral movement using inherent file sharing protocols such as file sharing over [SMB/Windows Admin Shares](/docs/security/t1021-remote-services) to connected network shares or with authenticated connections via [Remote Desktop Protocol](/docs/security/t1021-remote-services).

::: details The longer story
Files can also be transferred using native or otherwise present tools on the victim system, such as scp, rsync, curl, sftp, and [ftp](https://attack.mitre.org/software/S0095). In some cases, attackers may be able to use [Web Service](/docs/security/t1102-web-service)s such as Dropbox or OneDrive to copy files from one machine to another via shared, automatically synced folders.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: tools"]) --> B["inside network"]
    B --> C["next machine"]
    B -. "you can notice it in" .-> D[/"File Creation"/]
    A -. "you can limit it with" .-> E{{"Filter Network Traffic"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Impacket](https://attack.mitre.org/software/S0357) | Tool | [Impacket](https://attack.mitre.org/software/S0357) has used its `wmiexec` command, leveraging Windows Management Instrumentation, to remotely stage and execute payloads in victim networks. |
| [cmd](https://attack.mitre.org/software/S0106) | Tool | [cmd](https://attack.mitre.org/software/S0106) can be used to copy files to/from a remotely connected internal system. |
| [esentutl](https://attack.mitre.org/software/S0404) | Tool | [esentutl](https://attack.mitre.org/software/S0404) can be used to copy files to/from a remote share. |
| [PsExec](https://attack.mitre.org/software/S0029) | Tool | [PsExec](https://attack.mitre.org/software/S0029) can be used to download or upload a file over a network share. |
| [BITSAdmin](https://attack.mitre.org/software/S0190) | Tool | [BITSAdmin](https://attack.mitre.org/software/S0190) can be used to create [BITS Jobs](/docs/security/t1197-bits-jobs) to upload and/or download files from SMB file servers. |

## What to collect so you can see it

- File Creation
- Process Creation
- Command Execution
- Network Share Access

## Where it has shown up

- During the [2015 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0028), [Sandworm Team](https://attack.mitre.org/groups/G0034) moved their tools laterally within the corporate network and between the ICS and corporate network.
- During the [2016 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0025), [Sandworm Team](https://attack.mitre.org/groups/G0034) used `move` to transfer files to a network share.
- During the [2022 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0034), [Sandworm Team](https://attack.mitre.org/groups/G0034) used a Group Policy Object (GPO) to copy [CaddyWiper](https://attack.mitre.org/software/S0693)'s executable `msserver.exe` from a staging server to a local hard drive before deployment.

## How you would notice

- **Windows:** Correlate suspicious file transfers over SMB or Admin$ shares with process creation events (e.g., cmd.exe, powershell.exe, certutil.exe) that do not align with normal administrative behavior. Detect remote file writes followed by execution of transferred binaries.
- **Linux:** Monitor scp, rsync, curl, sftp, or ftp processes initiating transfers to internal systems combined with file creation events in unusual directories. Correlate transfer activity with subsequent execution of those binaries.
- **macOS:** Detect anomalous use of scp, rsync, curl, or third-party sync apps transferring executables into user directories. Correlate new file creation with immediate execution events.

## What helps

- **Filter Network Traffic:** Consider using the host firewall to restrict file sharing communications such as SMB.
- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware or unusual data transfer over known tools and protocols like FTP can be used to mitigate activity at the network level. Signatures are often for unique indicators within protocols and may be based on the specific obfuscation technique used by a particular attacker or tool, and will likely be different across various malware families and versions.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1570](https://attack.mitre.org/techniques/T1570) |
| **Tactic** | [Lateral Movement](/docs/security/tactic-lateral-movement) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Filtering, Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
