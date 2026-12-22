---
title: Data Encrypted for Impact
subtitle: They lock your files with encryption and demand payment.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:ransomware
lock:files locked
money:pay up
:::

## How it works

Attackers may encrypt data on target systems or on large numbers of systems in a network to interrupt availability to system and network resources. They can attempt to render stored data inaccessible by encrypting files or data on local and remote drives and withholding access to a decryption key. This may be done to extract monetary compensation from a victim in exchange for decryption or a decryption key (ransomware) or to render data permanently inaccessible in cases where the key is not saved or transmitted.

In the case of ransomware, it is typical that common user files like Office documents, PDFs, images, videos, audio, text, and source code files will be encrypted (and often renamed and/or tagged with specific file markers). Attackers may need to first employ other behaviors, such as [File and Directory Permissions Modification](/docs/security/t1222-file-and-directory-permissions-modification) or [System Shutdown/Reboot](/docs/security/t1529-system-shutdown-reboot), to unlock and/or gain access to manipulate these files. In some cases, attackers may encrypt critical system files, disk partitions, and the MBR. Attackers may also encrypt virtual machines hosted on ESXi or other hypervisors.

::: details The longer story
To maximize impact on the target organization, malware designed for encrypting data may have worm-like features to propagate across a network by leveraging other attack techniques like [Valid Accounts](/docs/security/t1078-valid-accounts), [OS Credential Dumping](/docs/security/t1003-os-credential-dumping), and [SMB/Windows Admin Shares](/docs/security/t1021-remote-services). Encryption malware may also use [Internal Defacement](/docs/security/t1491-defacement), such as changing victim wallpapers or ESXi server login messages, or otherwise intimidate victims by sending ransom notes or other messages to connected printers (known as "print bombing").

In cloud environments, storage objects within compromised accounts may also be encrypted. For example, in AWS environments, attackers may use services such as AWS’s Server-Side Encryption with Customer Provided Keys (SSE-C) to encrypt data.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: ransomware"]) --> B["files locked"]
    B --> C["pay up"]
    B -. "you can notice it in" .-> D[/"File Modification"/]
    A -. "you can limit it with" .-> E{{"Behavior Prevention on Endpoint"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) can deploy follow-on ransomware payloads. |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) can use AES-256 or ChaCha20 for domain-wide encryption of victim servers and workstations and RSA-4096 or RSA-2048 to secure generated encryption keys. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has leveraged ephemeral Curve25519 keys with XChaCha20 stream ciphers to encrypt files. |
| [REvil](https://attack.mitre.org/software/S0496) | Malware | [REvil](https://attack.mitre.org/software/S0496) can encrypt files on victim systems and demands a ransom to decrypt the files. |
| [LockBit 3.0](https://attack.mitre.org/software/S1202) | Malware | [LockBit 3.0](https://attack.mitre.org/software/S1202) can encrypt targeted data using the AES-256, ChaCha20, or RSA-2048 algorithms. |

## What to collect so you can see it

- File Modification
- Process Creation
- File Creation
- Command Execution

## Where it has shown up

- During [C0015](https://attack.mitre.org/campaigns/C0015), the threat actors used [Conti](https://attack.mitre.org/software/S0575) ransomware to encrypt a compromised network.
- During [C0018](https://attack.mitre.org/campaigns/C0018), the threat actors used [AvosLocker](https://attack.mitre.org/software/S1053) ransomware to encrypt files on the compromised network.
- During [HomeLand Justice](https://attack.mitre.org/campaigns/C0038), threat actors used [ROADSWEEP](https://attack.mitre.org/software/S1150) ransomware to encrypt files on targeted systems.

## How you would notice

- **Windows:** High-frequency file write operations using uncommon extensions, followed by ransom note creation, registry tampering, or shadow copy deletion. Often uses CLI tools like vssadmin, wbadmin, cipher, or PowerShell.
- **Linux:** Encryption via custom or open-source tools (e.g., openssl, gpg, aescrypt) recursively targeting user or system directories. Also includes overwrite of existing data and ransom note drops.
- **macOS:** Userland or kernel-level ransomware encrypting user files (Documents, Desktop) using `srm`, `gpg`, or compiled payloads. Often correlated with ransom note creation in multiple directories.

## What helps

- **Behavior Prevention on Endpoint:** On Windows 10, enable cloud-delivered protection and Attack Surface Reduction (ASR) rules to block the execution of files that resemble ransomware. In AWS environments, create an IAM policy to restrict or block the use of SSE-C on S3 buckets.
- **Data Backup:** Consider implementing IT disaster recovery plans that contain procedures for regularly taking and testing data backups that can be used to restore organizational data. Ensure backups are stored off system and is protected from common methods attackers may use to gain access and destroy the backups to prevent recovery. Consider enabling versioning in cloud environments to maintain backup copies of storage objects.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1486](https://attack.mitre.org/techniques/T1486) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.DS Data security |
| **D3FEND** | Process Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, IaaS, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
