---
title: Cloud Storage Object Discovery
subtitle: They list what is inside your cloud storage.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:lists
cloud:buckets
file:what to take
:::

## How it works

Attackers may enumerate objects in cloud storage infrastructure. Attackers may use this information during automated discovery to shape follow-on behaviors, including requesting all or specific objects from cloud storage.  Similar to [File and Directory Discovery](/docs/security/t1083-file-and-directory-discovery) on a local host, after identifying available storage services (i.e. [Cloud Infrastructure Discovery](/docs/security/t1580-cloud-infrastructure-discovery)) attackers may access the contents/objects stored in cloud infrastructure.

Cloud service providers offer APIs allowing users to enumerate objects stored within cloud storage. Examples include ListObjectsV2 in AWS and List Blobs in Azure.

## The flow

```mermaid
flowchart TD
    A(["Attacker: lists"]) --> B["buckets"]
    B --> C["what to take"]
    B -. "you can notice it in" .-> D[/"Cloud Storage Enumeration"/]
    A -. "you can limit it with" .-> E{{"User Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can enumerate AWS storage services, such as S3 buckets and Elastic Block Store volumes. |
| [TruffleHog](https://attack.mitre.org/software/S9009) | Tool | [TruffleHog](https://attack.mitre.org/software/S9009) can enumerate cloud storage environments including Amazon Web Service (AWS) S3 buckets and Google Cloud Storage buckets. |
| [Peirates](https://attack.mitre.org/software/S0683) | Tool | [Peirates](https://attack.mitre.org/software/S0683) can list AWS S3 buckets. |

## What to collect so you can see it

- Cloud Storage Enumeration
- Cloud Storage Access

## Where it has shown up

- [ShinyHunters](https://attack.mitre.org/groups/G1057) has used Amazon Simple Storage Service (S3) Browser and WinSCP to access S3 objects.
- [Pacu](https://attack.mitre.org/software/S1091) can enumerate AWS storage services, such as S3 buckets and Elastic Block Store volumes.
- [Peirates](https://attack.mitre.org/software/S0683) can list AWS S3 buckets.

## How you would notice

- **IaaS:** Detection of suspicious enumeration of cloud storage objects via API calls such as AWS S3 ListObjectsV2, Azure List Blobs, or GCP ListObjects. Correlate access with account role, user context, and prior authentication activity to identify anomalous usage patterns (e.g., unusual account, unexpected regions, or large-scale enumeration in short time windows).

## What helps

- **User Account Management:** Restrict granting of permissions related to listing objects in cloud storage to necessary accounts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1619](https://attack.mitre.org/techniques/T1619) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
