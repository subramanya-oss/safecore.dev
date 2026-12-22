---
title: Cloud Infrastructure Discovery
subtitle: They list the servers, disks and snapshots in your cloud.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:asks
cloud:your cloud
list:inventory
:::

## How it works

An attacker may attempt to discover infrastructure and resources that are available within an infrastructure-as-a-service (IaaS) environment. This includes compute service resources such as instances, virtual machines, and snapshots as well as resources of other services including the storage and database services.

Cloud providers offer methods such as APIs and commands issued through CLIs to serve information about infrastructure. For example, AWS provides a `DescribeInstances` API within the Amazon EC2 API that can return information about one or more instances within an account, the `ListBuckets` API that returns a list of all buckets owned by the authenticated sender of the request, the `HeadBucket` API to determine a bucket’s existence along with access permissions of the request sender, or the `GetPublicAccessBlock` API to retrieve access block configuration for a bucket. Similarly, GCP's Cloud SDK CLI provides the `gcloud compute instances list` command to list all Google Compute Engine instances in a project, and Azure's CLI command `az vm list` lists details of virtual machines. In addition to API commands, attackers can use open source tools to discover cloud storage infrastructure through [Wordlist Scanning](/docs/security/active-scanning).

::: details The longer story
An attacker may enumerate resources using a compromised user's access keys to determine which are available to that user. The discovery of these available resources may help attackers determine their next steps in the Cloud environment, such as establishing Persistence.An attacker may also use this information to change the configuration to make the bucket publicly accessible, allowing data to be accessed without authentication. Attackers have also may use infrastructure discovery APIs such as `DescribeDBInstances` to determine size, owner, permissions, and network ACLs of database resources. Attackers can use this information to determine the potential value of databases and discover the requirements to access them. Unlike in [Cloud Service Discovery](/docs/security/t1526-cloud-service-discovery), this technique focuses on the discovery of components of the provided services rather than the services themselves.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["your cloud"]
    B --> C["inventory"]
    B -. "you can notice it in" .-> D[/"Instance Metadata"/]
    A -. "you can limit it with" .-> E{{"User Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can enumerate AWS infrastructure, such as EC2 instances. |
| [TruffleHog](https://attack.mitre.org/software/S9009) | Tool | [TruffleHog](https://attack.mitre.org/software/S9009) can enumerate AWS Infrastructure to include EC2 instances. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) has the ability to search for generic GitHub runners. |

## What to collect so you can see it

- Instance Metadata
- Cloud Storage Enumeration
- Instance Enumeration

## Where it has shown up

- [Scattered Spider](https://attack.mitre.org/groups/G1015) enumerates cloud environments including Amazon Web Services (AWS) S3 buckets to identify server and backup management infrastructure, resource access, databases and storage containers .
- [ShinyHunters](https://attack.mitre.org/groups/G1057) has used Amazon Simple Storage Service (S3) Browser and WinSCP to collect information on S3 bucket configurations.
- [Storm-0501](https://attack.mitre.org/groups/G1053) has enumerated compromised cloud environments to identify critical assets, data stores, and back resources.

## How you would notice

- **IaaS:** Defenders should monitor for suspicious enumeration of cloud infrastructure components via APIs or CLI tools. Observable behaviors include repeated listing or description operations for compute instances, snapshots, storage buckets, and volumes. From a defender’s perspective, risky activity is often identified by new or untrusted identities making discovery calls (e.g., DescribeInstances, ListBuckets, az vm list, gcloud compute instances list), enumeration from unusual geolocations or IPs, or rapid multi-service discovery in sequence. Correlating discovery API usage with later snapshot creation or instance modification provides further context of attacker behavior.

## What helps

- **User Account Management:** Limit permissions to discover cloud infrastructure in accordance with least privilege. Organizations should limit the number of users within the organization with an IAM role that has administrative privileges, strive to reduce all permanent privileged role assignments, and conduct periodic entitlement reviews on IAM users, roles and policies.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1580](https://attack.mitre.org/techniques/T1580) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
