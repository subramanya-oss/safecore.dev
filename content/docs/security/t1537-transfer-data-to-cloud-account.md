---
title: Transfer Data to Cloud Account
subtitle: They copy your data into their own cloud account.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
cloud:your account
link:copy
cloud:their account
:::

## How it works

Attackers may exfiltrate data by transferring the data, including through sharing/syncing and creating backups of cloud environments, to another cloud account they control on the same service.

A defender who is monitoring for large transfers to outside the cloud environment through normal file transfers or over command and control channels may not be watching for data transfers to another account within the same cloud provider. Such transfers may use existing cloud provider APIs and the internal address space of the cloud provider to blend into normal traffic or avoid data transfers over external network interfaces.

::: details The longer story
Attackers may also use cloud-native mechanisms to share victim data with attacker-controlled cloud accounts, such as creating anonymous file sharing links or, in Azure, a shared access signature (SAS) URI.

Incidents have been observed where attackers have created backups of cloud instances and transferred them to separate accounts.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: your account"]) --> B["copy"]
    B --> C["their account"]
    B -. "you can notice it in" .-> D[/"Cloud Storage Modification"/]
    A -. "you can limit it with" .-> E{{"Data Loss Prevention"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Cloud Storage Modification
- Cloud Storage Metadata
- Snapshot Modification
- Snapshot Creation

## Where it has shown up

- [INC Ransom](https://attack.mitre.org/groups/G1032) has used Megasync to exfiltrate data to the cloud.
- [RedCurl](https://attack.mitre.org/groups/G1039) has used cloud storage to exfiltrate data, in particular the megatools utilities were used to exfiltrate data to Mega, a file storage service.
- [Storm-0501](https://attack.mitre.org/groups/G1053) has copied data from the victims environment to their own infrastructure leveraging AzCopy CLI.

## How you would notice

- **IaaS:** Detects snapshot sharing, backup exports, or data object transfers from victim-owned cloud accounts to other cloud identities within the same provider (e.g., AWS, Azure) using snapshot sharing, S3 bucket policy updates, or SAS URI generation.
- **Office Suite:** Detects user activity that shares or syncs files with external domains via link generation, OneDrive external sharing, or file transfer actions involving non-whitelisted partner tenants.
- **SaaS:** Detects use of built-in SaaS sharing mechanisms to transfer ownership or share access of critical data to external tenants or untrusted users through API calls or link generation features.

## What helps

- **Data Loss Prevention:** Data loss prevention can prevent and block sensitive data from being shared with individuals outside an organization.
- **Filter Network Traffic:** Implement network-based filtering restrictions to prohibit data transfers to untrusted VPCs.
- **Software Configuration:** Configure appropriate data sharing restrictions in cloud services. For example, external sharing in Microsoft SharePoint and Google Drive can be turned off altogether, blocked for certain domains, or restricted to certain users.
- **User Account Management:** Limit user account and IAM policies to the least privileges required.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1537](https://attack.mitre.org/techniques/T1537) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | PR.DS Data security, PR.IR Infrastructure resilience, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Network Traffic Analysis, Network Traffic Filtering, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS, Office Suite, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
