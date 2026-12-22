---
title: Exfiltration Over Alternative Protocol
subtitle: They sneak data out over a protocol you were not watching.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:data
pipe:other protocol
globe:gone
:::

## How it works

Attackers may steal data by exfiltrating it over a different protocol than that of the existing command and control channel. The data may also be sent to an alternate network location from the main command and control server.

Alternate protocols include FTP, SMTP, HTTP/S, DNS, SMB, or any other network protocol not being used as the main command and control channel. Attackers may also opt to encrypt and/or obfuscate these alternate channels.

::: details The longer story
[Exfiltration Over Alternative Protocol](/docs/security/t1048-exfiltration-over-alternative-protocol) can be done using various common operating system utilities such as [Net](https://attack.mitre.org/software/S0039)/SMB or FTP. On macOS and Linux `curl` may be used to invoke protocols such as HTTP/S or FTP/S to exfiltrate data from a system.

Many IaaS and SaaS platforms (such as Microsoft Exchange, Microsoft SharePoint, GitHub, and AWS S3) support the direct download of files, emails, source code, and other sensitive information via the web console or [Cloud API](/docs/security/t1059-command-and-scripting-interpreter).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: data"]) --> B["other protocol"]
    B --> C["gone"]
    B -. "you can notice it in" .-> D[/"Network Connection Creation"/]
    A -. "you can limit it with" .-> E{{"Data Loss Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can directly download cloud user data such as OneDrive files. |
| [Rclone](https://attack.mitre.org/software/S1040) | Tool | [Rclone](https://attack.mitre.org/software/S1040) can exfiltrate data over SFTP or HTTPS via WebDAV. |
| [BITSAdmin](https://attack.mitre.org/software/S0190) | Tool | [BITSAdmin](https://attack.mitre.org/software/S0190) can be used to create [BITS Jobs](/docs/security/t1197-bits-jobs) to upload files from a compromised host. |
| [ftp](https://attack.mitre.org/software/S0095) | Tool | [ftp](https://attack.mitre.org/software/S0095) may be used to exfiltrate data separate from the main command and control protocol. |
| [KONNI](https://attack.mitre.org/software/S0356) | Malware | [KONNI](https://attack.mitre.org/software/S0356) has used FTP to exfiltrate reconnaissance data out. |

## What to collect so you can see it

- Network Connection Creation
- Process Creation
- File Creation
- Network Traffic Flow

## The different ways

- **Exfiltration Over Symmetric Encrypted Non-C2 Protocol** (T1048.001): Attackers may steal data by exfiltrating it over a symmetrically encrypted network protocol other than that of the existing command and control channel.
- **Exfiltration Over Asymmetric Encrypted Non-C2 Protocol** (T1048.002): Attackers may steal data by exfiltrating it over an asymmetrically encrypted network protocol other than that of the existing command and control channel.
- **Exfiltration Over Unencrypted Non-C2 Protocol** (T1048.003): Attackers may steal data by exfiltrating it over an un-encrypted network protocol other than that of the existing command and control channel.

## Where it has shown up

- [Play](https://attack.mitre.org/groups/G1040) has used WinSCP to exfiltrate data to actor-controlled accounts.
- [TeamTNT](https://attack.mitre.org/groups/G0139) has sent locally staged files with collected credentials to C2 servers using cURL.
- [AADInternals](https://attack.mitre.org/software/S0677) can directly download cloud user data such as OneDrive files.

## How you would notice

- **Windows:** Detects unusual outbound file transfer behavior using protocols like FTP, SMB, SMTP, or DNS, involving non-standard processes, off-hour activity, or uncommonly high volume.
- **Linux:** Detects file exfiltration using tools like curl, scp, or custom binaries over protocols such as FTP, HTTP/S, or DNS tunneling, especially outside baseline user behavior.
- **macOS:** Detects non-native file transfer via curl, Python scripts, or AppleScript using uncommon protocols like FTP, SMTP, or DNS exfiltration through mDNSResponder abuse.

## What helps

- **Data Loss Prevention:** Data loss prevention can detect and block sensitive data being uploaded via web browsers.
- **Filter Network Traffic:** Enforce proxies and use dedicated servers for services such as DNS and only allow those systems to communicate over respective ports/protocols, instead of all systems within a network. Cloud service providers support IP-based restrictions when accessing cloud resources. Consider using IP allowlisting along with user account management to ensure that data access is restricted not only to valid users but only from expected IP ranges to mitigate the use of stolen credentials to access data.
- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker command and control infrastructure and malware can be used to mitigate activity at the network level.
- **Network Segmentation:** Follow best practices for network firewall configurations to allow only necessary ports and traffic to enter and exit the network.
- **Restrict File and Directory Permissions:** Use access control lists on cloud storage systems and objects.
- **User Account Management:** Configure user permissions groups and roles for access to cloud storage. Implement strict Identity and Access Management (IAM) controls to prevent access to storage solutions except for the applications, users, and services that require access. Ensure that temporary access tokens are issued rather than permanent credentials, especially when access is being granted to entities outside of the internal security boundary.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1048](https://attack.mitre.org/techniques/T1048) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | PR.DS Data security, PR.IR Infrastructure resilience, DE.CM Continuous monitoring, PR.AA Identity and access control |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering, Network Isolation, Local File Permissions, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, IaaS, Linux, macOS, Network Devices, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
