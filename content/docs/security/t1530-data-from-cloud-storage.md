---
title: Data from Cloud Storage
subtitle: They take data straight from cloud storage.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:access
cloud:storage bucket
file:downloaded
:::

## How it works

Attackers may access data from cloud storage.

Many IaaS providers offer solutions for online data object storage such as Amazon S3, Azure Storage, and Google Cloud Storage. Similarly, SaaS enterprise platforms such as Office 365 and Google Workspace provide cloud-based document storage to users through services such as OneDrive and Google Drive, while SaaS application providers such as Slack, Confluence, Salesforce, and Dropbox may provide cloud storage solutions as a peripheral or primary use case of their platform.

::: details The longer story
In some cases, as with IaaS-based cloud storage, there exists no overarching application (such as SQL or Elasticsearch) with which to interact with the stored objects: instead, data from these solutions is retrieved directly through the [Cloud API](/docs/security/t1059-command-and-scripting-interpreter). In SaaS applications, attackers may be able to collect this data directly from APIs or backend cloud storage objects, rather than through their front-end application or interface (i.e., [Data from Information Repositories](/docs/security/t1213-data-from-information-repositories)).

Attackers may collect sensitive data from these cloud storage solutions. Providers typically offer security guides to help end users configure systems, though misconfigurations are a common problem. There have been numerous incidents where cloud storage has been improperly secured, typically by unintentionally allowing public access to unauthenticated users, overly-broad access by all users, or even access for any anonymous person outside the control of the Identity Access Management system without even needing basic user permissions.

This open access may expose various types of sensitive data, such as credit cards, personally identifiable information, or medical records.

Attackers may also obtain then abuse leaked credentials from source repositories, logs, or other means as a way to gain access to cloud storage objects.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: access"]) --> B["storage bucket"]
    B --> C["downloaded"]
    B -. "you can notice it in" .-> D[/"Cloud Storage Access"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | AADInternals can collect files from a user’s OneDrive. |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can enumerate and download files stored in AWS storage services, such as S3 buckets. |
| [TruffleHog](https://attack.mitre.org/software/S9009) | Tool | [TruffleHog](https://attack.mitre.org/software/S9009) has the ability to scan cloud storage services for credentials to include Amazon (AWS) S3 and Google Cloud Storage. |
| [Peirates](https://attack.mitre.org/software/S0683) | Tool | [Peirates](https://attack.mitre.org/software/S0683) can dump the contents of AWS S3 buckets. It can also retrieve service account tokens from kOps buckets in Google Cloud Storage or S3. |

## What to collect so you can see it

- Cloud Storage Access
- User Account Metadata
- Network Traffic Content
- User Account Authentication

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers  leveraged stolen credentials within cloud services to download targeted data from SharePoint, and Teams.
- During [C0027](https://attack.mitre.org/campaigns/C0027), [Scattered Spider](https://attack.mitre.org/groups/G1015) accessed victim OneDrive environments to search for VPN and MFA enrollment information, help desk instructions, and new hire guides.
- [APT42](https://attack.mitre.org/groups/G1044) has collected data from Microsoft 365 environments.

## How you would notice

- **IaaS:** Spike in object access from new IAM user or role followed by data exfiltration to external IPs
- **SaaS:** OAuth token granted to external app followed by download of high-volume files in OneDrive/Google Drive
- **Office Suite:** Internal user account accesses shared links outside org followed by mass file download

## What helps

- **Audit:** Frequently check permissions on cloud storage to ensure proper permissions are set to deny open or unprivileged access to resources.
- **Encrypt Sensitive Information:** Encrypt data stored at rest in cloud storage. Managed encryption keys can be rotated by most providers. At a minimum, ensure an incident response plan to storage breach includes rotating the keys and test for impact on client applications.
- **Filter Network Traffic:** Cloud service providers support IP-based restrictions when accessing cloud resources. Consider using IP allowlisting along with user account management to ensure that data access is restricted not only to valid users but only from expected IP ranges to mitigate the use of stolen credentials to access data.
- **Multi-factor Authentication:** Consider using multi-factor authentication to restrict access to resources and cloud storage APIs.
- **Restrict File and Directory Permissions:** Use access control lists on storage systems and objects.
- **User Account Management:** Configure user permissions groups and roles for access to cloud storage. Implement strict Identity and Access Management (IAM) controls to prevent access to storage solutions except for the applications, users, and services that require access. Ensure that temporary access tokens are issued rather than permanent credentials, especially when access is being granted to entities outside of the internal security boundary.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1530](https://attack.mitre.org/techniques/T1530) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.DS Data security, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, File Encryption, Disk Encryption, Message Encryption, Network Traffic Filtering, Multi-factor Authentication, Local File Permissions, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS, Office Suite, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
