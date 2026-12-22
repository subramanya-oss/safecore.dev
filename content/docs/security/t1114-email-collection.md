---
title: Email Collection
subtitle: They collect your email.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:digs
mail:mailbox
file:copied mail
:::

## How it works

Attackers may target user email to collect sensitive information. Emails may contain sensitive data, including trade secrets or personal information, that can prove valuable to attackers. Emails may also contain details of ongoing incident response operations, which may allow attackers to adjust their techniques to maintain persistence or evade defenses. Attackers can collect or forward email from mail servers or clients.

## The flow

```mermaid
flowchart TD
    A(["Attacker: digs"]) --> B["mailbox"]
    B --> C["copied mail"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) has the ability to collect emails on a target system. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can interact with a victim’s Outlook session and look through folders and emails. |
| [Out1](https://attack.mitre.org/software/S0594) | Tool | [Out1](https://attack.mitre.org/software/S0594) can parse e-mails on a target machine. |
| [MailSniper](https://attack.mitre.org/software/S0413) | Tool | [MailSniper](https://attack.mitre.org/software/S0413) can be used for searching through email in Exchange and Office 365 environments. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) can target and steal locally stored emails to support thread hijacking phishing campaigns. |

## What to collect so you can see it

- Application Log Content
- Command Execution
- Network Connection Creation
- File Access

## The different ways

- **Local Email Collection** (T1114.001): Attackers may target user email on local systems to collect sensitive information.
- **Remote Email Collection** (T1114.002): Attackers may target an Exchange server, Office 365, or Google Workspace to collect sensitive information.
- **Email Forwarding Rule** (T1114.003): Attackers may set up email forwarding rules to collect sensitive information.

## Where it has shown up

- [Ember Bear](https://attack.mitre.org/groups/G1003) attempts to collect mail from accessed systems and servers.
- [Magic Hound](https://attack.mitre.org/groups/G0059) has compromised email credentials to steal sensitive data.
- [Scattered Spider](https://attack.mitre.org/groups/G1015) searched the victim’s Microsoft Exchange for emails about the intrusion and incident response.

## How you would notice

- **Windows:** Correlates creation of email forwarding rules or header anomalies (e.g., X-MS-Exchange-Organization-AutoForwarded) with suspicious process execution, file access of .pst/.ost files, and network connections to external SMTP servers.
- **Linux:** Detects file access to mbox/maildir files in conjunction with curl/wget/postfix execution, or anomalous shell scripts harvesting user mail directories.
- **macOS:** Monitors Mail.app database or maildir file access, automation via AppleScript, and abnormal mail rule creation using scripting or UI automation frameworks.

## What helps

- **Audit:** Enterprise email solutions have monitoring mechanisms that may include the ability to audit auto-forwarding rules on a regular basis. In an Exchange environment, Administrators can use Get-InboxRule to discover and remove potentially malicious auto-forwarding rules.
- **Encrypt Sensitive Information:** Use of encryption provides an added layer of security to sensitive information sent over email. Encryption using public key cryptography requires the attacker to obtain the private certificate along with an encryption key to decrypt messages.
- **Multi-factor Authentication:** Use of multi-factor authentication for public-facing webmail servers is a recommended best practice to minimize the usefulness of usernames and passwords to attackers.
- **Out-of-Band Communications Channel:** Use secure out-of-band authentication methods to verify the authenticity of critical actions initiated via email, such as password resets, financial transactions, or access requests. For highly sensitive information, use out-of-band communication channels instead of relying solely on email to prevent attackers from collecting data through compromised email accounts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1114](https://attack.mitre.org/techniques/T1114) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.DS Data security, PR.AA Identity and access control, RS.CO Response communication |
| **D3FEND** | Platform Monitoring, File Encryption, Disk Encryption, Message Encryption, Multi-factor Authentication |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, macOS, Linux, Office Suite |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
