---
title: Data Destruction
subtitle: They destroy data for good.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
trash:deletes
db:your data
flame:gone
:::

## How it works

Attackers may destroy data and files on specific systems or in large numbers on a network to interrupt availability to systems, services, and network resources. Data destruction is likely to render stored data irrecoverable by forensic techniques through overwriting files or data on local and remote drives. Common operating system file deletion commands such as `del` and `rm` often only remove pointers to files without wiping the contents of the files themselves, making the files recoverable by proper forensic methodology. This behavior is distinct from [Disk Content Wipe](/docs/security/t1561-disk-wipe) and [Disk Structure Wipe](/docs/security/t1561-disk-wipe) because individual files are destroyed rather than sections of a storage disk or the disk's logical structure.

Attackers may attempt to overwrite files and directories with randomly generated data to make it irrecoverable. In some cases politically oriented image files have been used to overwrite data.

::: details The longer story
To maximize impact on the target organization in operations where network-wide availability interruption is the goal, malware designed for destroying data may have worm-like features to propagate across a network by leveraging additional techniques like [Valid Accounts](/docs/security/t1078-valid-accounts), [OS Credential Dumping](/docs/security/t1003-os-credential-dumping), and [SMB/Windows Admin Shares](/docs/security/t1021-remote-services).

In cloud environments, attackers may use access to delete cloud storage objects, machine images, database instances, and other infrastructure crucial to operations to damage an organization or their customers. Similarly, they may delete virtual machines from on-prem virtualized environments.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: deletes"]) --> B["your data"]
    B --> C["gone"]
    B -. "you can notice it in" .-> D[/"File Deletion"/]
    A -. "you can limit it with" .-> E{{"Data Backup"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [RawDisk](https://attack.mitre.org/software/S0364) | Tool | [RawDisk](https://attack.mitre.org/software/S0364) was used in [Shamoon](https://attack.mitre.org/software/S0140) to write to protected system locations such as the MBR and disk partitions in an effort to destroy data. |
| [SDelete](https://attack.mitre.org/software/S0195) | Tool | [SDelete](https://attack.mitre.org/software/S0195) deletes data in a way that makes it unrecoverable. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has wiped data on devices that fall within specified parameters to include those that resolve to specific geolocations including Iran and Israel. [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has also implemented a dead-man’s switch that wipes the victims home directory if the operator revokes a GitHub token created by the attacker. |
| [REvil](https://attack.mitre.org/software/S0496) | Malware | [REvil](https://attack.mitre.org/software/S0496) has the capability to destroy files and folders. |
| [Shai-Hulud](https://attack.mitre.org/software/S9008) | Malware | [Shai-Hulud](https://attack.mitre.org/software/S9008) has destroyed the victim’s home directory by overwriting and deleting every writable file within the user's home folder. [Shai-Hulud](https://attack.mitre.org/software/S9008) has also used the `shred` command on Linux devices. |

## What to collect so you can see it

- File Deletion
- Process Creation
- File Creation
- Process Termination

## The different ways

- **Lifecycle-Triggered Deletion** (T1485.001): Attackers may modify the lifecycle policies of a cloud storage bucket to destroy all objects stored within.

## Where it has shown up

- During the [2022 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0034), [Sandworm Team](https://attack.mitre.org/groups/G0034) deployed [CaddyWiper](https://attack.mitre.org/software/S0693) on the victim’s IT environment systems to wipe files related to the OT capabilities, along with mapped drives, and physical drive partitions.
- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers used wiper malware to overwrite files using a 16-byte buffer that fully overwrites files 16 bytes or smaller or partially overwrites files greater than 16 bytes to speed up the process.
- [APT38](https://attack.mitre.org/groups/G0082) has used a custom secure delete function to make deleted files unrecoverable.

## How you would notice

- **Windows:** Attacker spawns command-line tools (e.g., del, cipher /w, SDelete) or scripts to recursively delete or overwrite user/system files. This may be correlated with abnormal file IO activity, registry writes, or tampering in critical system directories.
- **Linux:** Massive recursive deletions or overwrites via `rm -rf`, `shred`, `dd`, or wiper binaries. May include unlink syscalls, deletion of known config/data paths, or sequential overwrite patterns.
- **macOS:** Destruction via `rm -rf`, overwrite with `dd` or `srm`, often executed by script in /tmp or /private/tmp, may also involve file overwrite to political or decoy image data.

## What helps

- **Data Backup:** Consider implementing IT disaster recovery plans that contain procedures for taking regular data backups that can be used to restore organizational data. Ensure backups are stored off system and protected from common methods attackers may use to gain access and destroy the backups to prevent recovery.
- **Multi-factor Authentication:** Implement multi-factor authentication (MFA) delete for cloud storage resources, such as AWS S3 buckets, to prevent unauthorized deletion of critical data and infrastructure. MFA delete requires additional authentication steps, making it significantly more difficult for attackers to destroy data without proper credentials. This additional security layer helps protect against the impact of data destruction in cloud environments by ensuring that only authenticated actions can irreversibly delete storage or machine images.
- **User Account Management:** In cloud environments, limit permissions to modify cloud bucket lifecycle policies (e.g., `PutLifecycleConfiguration` in AWS) to only those accounts that require it. In AWS environments, consider using Service Control policies to limit the use of the `PutBucketLifecycle` API call.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1485](https://attack.mitre.org/techniques/T1485) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | PR.DS Data security, PR.AA Identity and access control |
| **D3FEND** | Multi-factor Authentication, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, ESXi, IaaS, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
