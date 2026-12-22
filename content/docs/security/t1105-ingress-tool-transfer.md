---
title: Ingress Tool Transfer
subtitle: Once inside, they download more of their tools.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
cloud:their tools
pipe:download
laptop:your machine
:::

## How it works

Attackers may transfer tools or other files from an external system into a compromised environment. Tools or files may be copied from an external attacker-controlled system to the victim network through the command and control channel or through alternate protocols such as [ftp](https://attack.mitre.org/software/S0095). Once present, attackers may also transfer/spread tools between victim devices within a compromised environment (i.e. [Lateral Tool Transfer](/docs/security/t1570-lateral-tool-transfer)).

On Windows, attackers may use various utilities to download tools, such as `copy`, `finger`, [certutil](https://attack.mitre.org/software/S0160), and [PowerShell](/docs/security/t1059-command-and-scripting-interpreter) commands such as `IEX(New-Object Net.WebClient).downloadString()` and `Invoke-WebRequest`. On Linux and macOS systems, a variety of utilities also exist, such as `curl`, `scp`, `sftp`, `tftp`, `rsync`, `finger`, and `wget`.  A number of these tools, such as `wget`, `curl`, and `scp`, also exist on ESXi. After downloading a file, a threat actor may attempt to verify its integrity by checking its hash value (e.g., via `certutil -hashfile`).

::: details The longer story
Attackers may also abuse installers and package managers, such as `yum` or `winget`, to download tools to victim hosts. Attackers have also abused file application features, such as the Windows `search-ms` protocol handler, to deliver malicious files to victims through remote file searches invoked by [User Execution](/docs/security/t1204-user-execution) (typically after interacting with [Phishing](/docs/security/t1566-phishing) lures).

Files can also be transferred using various [Web Service](/docs/security/t1102-web-service)s as well as native or otherwise present tools on the victim system. In some cases, attackers may be able to use services that sync between a web-based and an on-premises client, such as Dropbox or OneDrive, to transfer files onto victim systems. For example, by compromising a cloud account and logging into the service's web portal, an attacker may be able to trigger an automatic syncing process that transfers the file onto the victim's machine.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: their tools"]) --> B["download"]
    B --> C["your machine"]
    B -. "you can notice it in" .-> D[/"File Creation"/]
    A -. "you can limit it with" .-> E{{"Filter Network Traffic"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can upload and download to and from a victim machine. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can load additional files and tools, including [Mimikatz](https://attack.mitre.org/software/S0002). |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can upload and download to/from a victim machine. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can upload and download files to and from the victim’s machine. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can download files to compromised hosts. |

## What to collect so you can see it

- File Creation
- Network Connection Creation
- Process Creation
- Command Execution

## Where it has shown up

- During the [2015 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0028), [Sandworm Team](https://attack.mitre.org/groups/G0034) pushed additional malicious tools onto an infected system to steal user credentials, move laterally, and destroy data.
- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers downloaded malicious payloads to the victim server.
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker had instructed Claude Code to use vulnerability tools to include PetitPotam which Claude Code sought to download to use in the victim environment.

## How you would notice

- **Windows:** Unusual or uncommon processes initiate network connections to external destinations followed by file creation (tools downloaded).
- **Linux:** Shell-based tools (curl, wget, scp) initiate connections to external domains followed by creation of executable files on disk.
- **macOS:** Process execution of curl or wget followed by a network connection and a file created in temporary or user-specific directories.

## What helps

- **Filter Network Traffic:** Use network filtering to block outbound traffic from compromised systems to unapproved external destinations. Restricting access to known, trusted IP addresses and protocols can prevent attackers from downloading malicious tools or payloads onto compromised servers after gaining initial access.
- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware or unusual data transfer over known protocols like FTP can be used to mitigate activity at the network level. Signatures are often for unique indicators within protocols and may be based on the specific obfuscation technique used by a particular attacker or tool, and will likely be different across various malware families and versions. Attackers will likely change tool C2 signatures over time or construct protocols in such a way as to avoid detection by common defensive tools.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1105](https://attack.mitre.org/techniques/T1105) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Filtering, Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
