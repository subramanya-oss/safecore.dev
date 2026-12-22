---
title: Financial Theft
subtitle: They steal money, through fraud or extortion.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:deceives
people:your finance team
money:paid out
:::

## How it works

Attackers may steal monetary resources from targets through extortion, social engineering, technical theft, or other methods aimed at their own financial gain at the expense of the availability of these resources for victims. Financial theft is the ultimate objective of several popular campaign types including extortion by ransomware, business email compromise (BEC) and fraud, "pig butchering," bank hacking, and exploiting cryptocurrency networks.

Attackers may [Compromise Accounts](/docs/security/t1586-compromise-accounts) to conduct unauthorized transfers of funds. In the case of business email compromise or email fraud, an attacker may use [Impersonation](/docs/security/t1684-social-engineering) of a trusted entity. Once the social engineering is successful, victims can be deceived into sending money to financial accounts controlled by an attacker. This creates the potential for multiple victims (i.e., compromised accounts as well as the ultimate monetary loss) in incidents involving financial theft.

::: details The longer story
Extortion by ransomware may occur, for example, when an attacker demands payment from a victim after [Data Encrypted for Impact](/docs/security/t1486-data-encrypted-for-impact) and [Exfiltration](https://attack.mitre.org/tactics/TA0010) of data, followed by threatening to leak sensitive data to the public unless payment is made to the attacker. Attackers may use dedicated leak sites to distribute victim data.

Due to the potentially immense business impact of financial theft, an attacker may abuse the possibility of financial theft and seeking monetary gain to divert attention from their true goals such as [Data Destruction](/docs/security/t1485-data-destruction) and business disruption.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: deceives"]) --> B["your finance team"]
    B --> C["paid out"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"User Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) can deploy payloads capable of capturing credentials related to cryptocurrency wallets. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) can search filesystems for cryptocurrency wallets such as Bitcoin, Litecoin, Dogecoin, Zcash, Dash, Ripple, and Monero. |
| [GlassWorm](https://attack.mitre.org/software/S9010) | Malware | [GlassWorm](https://attack.mitre.org/software/S9010) has the ability to steal credentials for cryptocurrency wallets. |
| [InvisibleFerret](https://attack.mitre.org/software/S1245) | Malware | [InvisibleFerret](https://attack.mitre.org/software/S1245) has searched the victim device credentials and files commonly associated with cryptocurrency wallets. |
| [RedLine Stealer](https://attack.mitre.org/software/S1240) | Malware | [RedLine Stealer](https://attack.mitre.org/software/S1240) has collected data from cryptocurrency wallets and harvested credit cards details from browsers. |

## What to collect so you can see it

- Application Log Content
- Process Creation
- Logon Session Creation
- Command Execution

## Where it has shown up

- During [SharePoint ToolShell Exploitation](https://attack.mitre.org/campaigns/C0058), threat actors demanded ransom payments to unencrypt filesystems and to refrain from publishing sensitive data exfiltrated from victim networks.
- [APT38](https://attack.mitre.org/groups/G0082) has conducted cryptocurrency theft.
- [Akira](https://attack.mitre.org/groups/G1024) engages in double-extortion ransomware, exfiltrating files then encrypting them, to prompt victims to pay a ransom.

## How you would notice

- **Windows:** Monitor for anomalous access to financial applications, browser-based banking sessions, or enterprise ERP systems from Windows endpoints. Detect mass emailing of payment instructions, sudden rule changes in Outlook for financial staff, or use of clipboard data exfiltration tied to cryptocurrency wallet addresses.
- **Linux:** Monitor server and endpoint logs for unusual outbound network connections to cryptocurrency nodes, unauthorized scripts accessing financial systems, or automation targeting payment file formats. Detect curl/wget activity aimed at exfiltrating transaction data or credentials from financial apps.
- **macOS:** Monitor unified logs for access to payment applications, browser plug-ins, or Apple Pay services from non-standard processes. Detect anomalous use of Automator scripts or keychain extraction targeting financial account credentials.

## What helps

- **User Account Management:** Limit access/authority to execute sensitive transactions, and switch to systems and procedures designed to authenticate/approve payments and purchase requests outside of insecure communication lines such as email.
- **User Training:** Train and encourage users to identify social engineering techniques used to enable financial theft. Also consider training users on procedures to prevent and respond to swatting and doxing, acts increasingly deployed by financially motivated groups to further coerce victims into satisfying ransom/extortion demands.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1657](https://attack.mitre.org/techniques/T1657) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.AT Awareness and training |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
