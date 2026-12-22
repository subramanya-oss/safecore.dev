---
title: Data from Information Repositories
subtitle: They mine wikis, code and document stores for useful information.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:digs
db:knowledge base
file:secrets
:::

## How it works

Attackers may use information repositories to mine valuable information. Information repositories are tools that allow for storage of information, typically to facilitate collaboration or information sharing between users, and can store a wide variety of data that may aid attackers in further objectives, such as Credential Access, Lateral Movement, or Defense Evasion, or direct access to the target information. Attackers may also abuse external sharing features to share sensitive documents with recipients outside of the organization (i.e., [Transfer Data to Cloud Account](/docs/security/t1537-transfer-data-to-cloud-account)).

The following is a brief list of example information that may hold potential value to an attacker and may also be found on an information repository:

::: details The longer story
* Policies, procedures, and standards

* Physical / logical network diagrams

* System architecture diagrams

* Technical system documentation

* Testing / development credentials (i.e., [Unsecured Credentials](/docs/security/t1552-unsecured-credentials))

* Work / project schedules

* Source code snippets

* Links to network shares and other internal resources

* Contact or other sensitive information about business partners and customers, including personally identifiable information (PII)

Information stored in a repository may vary based on the specific instance or environment. Specific common information repositories include the following:

* Storage services such as IaaS databases, enterprise databases, and more specialized platforms such as customer relationship management (CRM) databases

* Collaboration platforms such as SharePoint, Confluence, and code repositories

* Messaging platforms such as Slack and Microsoft Teams

In some cases, information repositories have been improperly secured, typically by unintentionally allowing for overly-broad access by all users or even public access to unauthenticated users. This is particularly common with cloud-native or cloud-hosted services, such as AWS Relational Database Service (RDS), Redis, or ElasticSearch.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: digs"]) --> B["knowledge base"]
    B --> C["secrets"]
    B -. "you can notice it in" .-> D[/"Network Share Access"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [TruffleHog](https://attack.mitre.org/software/S9009) | Tool | [TruffleHog](https://attack.mitre.org/software/S9009) has searched SharePoint for data and credentials. |
| [spwebmember](https://attack.mitre.org/software/S0227) | Tool | [spwebmember](https://attack.mitre.org/software/S0227) is used to enumerate and dump information from Microsoft SharePoint. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has gathered and downloaded data stored on both compromised and publicly accessible code repositories. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) can extract credentials from multiple database configuration files including ~/.pgpass, ~/.my.cnf, ~/.mongorc.js, and /etc/mysql/my.cnf. |
| [GlassWorm](https://attack.mitre.org/software/S9010) | Malware | [GlassWorm](https://attack.mitre.org/software/S9010) has collected data from macOS devices through the gathering of Apple Notes related files by targeting `/Library/Group Containers/group.com.apple.notes/NoteStore.sqlite`,  `/Library/Group Containers/group.com.apple.notes/NoteStore.sqlite-wal`, and `/Library/Group Containers/group.com.apple.notes/NoteStore.sqlite-shm`. |

## What to collect so you can see it

- Network Share Access
- Cloud Storage Access
- Command Execution
- Network Connection Creation

## The different ways

- **Confluence** (T1213.001): Attackers may use Confluence repositories to mine valuable information.
- **Sharepoint** (T1213.002): Attackers may use the SharePoint repository as a source to mine valuable information.
- **Code Repositories** (T1213.003): Attackers may use code repositories to collect valuable information.
- **Customer Relationship Management Software** (T1213.004): Attackers may use Customer Relationship Management (CRM) software to mine valuable information.
- **Messaging Applications** (T1213.005): Attackers may use chat and messaging applications, such as Microsoft Teams, Google Chat, and Slack, to mine valuable information.
- **Databases** (T1213.006): Attackers may use databases to mine valuable information.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code to gather and exfiltrate data stored in victim repositories to include sensitive government and civilian records.
- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) accessed victims' internal knowledge repositories (wikis) to view sensitive corporate information on products, services, and internal business operations.
- [APT28](https://attack.mitre.org/groups/G0007) has collected files from various information repositories.

## How you would notice

- **Windows:** Programmatic or excessive access to file shares, SharePoint, or database repositories by users not typically interacting with them. This includes abnormal access by privileged accounts, enumeration of large numbers of files, or downloads of sensitive content in bursts.
- **Linux:** Command-line tools (e.g., curl, rsync, wget, or custom Python scripts) used to scrape documentation systems or internal REST APIs. Unusual access patterns to knowledge base folders or shared team drives.
- **SaaS:** Abuse of SaaS platforms such as Confluence, GitHub, SharePoint Online, or Slack to access excessive internal documentation or export source code/data. Includes use of tokens or browser automation from unapproved IPs.

## What helps

- **Audit:** Consider periodic review of accounts and privileges for critical and sensitive repositories. Ensure that repositories such as cloud-hosted databases are not unintentionally exposed to the public, and that security groups assigned to them permit only necessary and authorized hosts.
- **Encrypt Sensitive Information:** Encrypt data stored at rest in databases.
- **Multi-factor Authentication:** Use two or more pieces of evidence to authenticate to a system; such as username and password in addition to a token from a physical smart card or token generator.
- **Out-of-Band Communications Channel:** Create plans for leveraging a secure out-of-band communications channel, rather than existing in-network chat applications, in case of a security incident.
- **Software Configuration:** Consider implementing data retention policies to automate periodically archiving and/or deleting data that is no longer needed.
- **User Account Management:** Enforce the principle of least-privilege. Consider implementing access control mechanisms that include both authentication and authorization.
- **User Training:** Develop and publish policies that define acceptable information to be stored in repositories.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1213](https://attack.mitre.org/techniques/T1213) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.DS Data security, PR.AA Identity and access control, RS.CO Response communication, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | Platform Monitoring, File Encryption, Disk Encryption, Message Encryption, Multi-factor Authentication, User Account Permissions |
| **ATLAS** | [Data from Information Repositories](https://atlas.mitre.org/techniques/AML.T0036) |
| **Platforms** | Linux, Windows, macOS, SaaS, IaaS, Office Suite |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
