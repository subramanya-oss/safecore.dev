---
title: Phishing
subtitle: They send a message designed to fool you.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
mail:bait
people:you
key:they get in
:::

## How it works

Attackers may send phishing messages to gain access to victim systems. All forms of phishing are electronically delivered social engineering. Phishing can be targeted, known as spearphishing. In spearphishing, a specific individual, company, or industry will be targeted by the attacker. More generally, attackers can conduct non-targeted phishing, such as in mass malware spam campaigns.

Attackers may send victims emails containing malicious attachments or links, typically to execute malicious code on victim systems. Phishing may also be conducted via third-party services (like social media platforms) or delivered via calendar invites. Phishing may also involve social engineering techniques, such as posing as a trusted source, as well as evasive techniques such as removing or manipulating emails or metadata/headers from compromised accounts being abused to send messages (e.g., [Email Hiding Rules](/docs/security/t1564-hide-artifacts)). Another way to accomplish this is by [Email Spoofing](/docs/security/t1684-social-engineering) the identity of the sender, which can be used to fool both the human recipient as well as automated security tools, or by including the intended target as a party to an existing email thread that includes malicious files or links (i.e., "thread hijacking").

::: details The longer story
Victims may also receive phishing messages that instruct them to call a phone number where they are directed to visit a malicious URL, download malware, or install attacker-accessible remote management tools onto their computer (i.e., [User Execution](/docs/security/t1204-user-execution)).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: bait"]) --> B["you"]
    B --> C["they get in"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Antivirus/Antimalware"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) has been spread through emails containing malicious documents. |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can send "consent phishing" emails containing malicious links designed to steal users’ access tokens. |
| [AsyncRAT](https://attack.mitre.org/software/S1087) | Tool | [AsyncRAT](https://attack.mitre.org/software/S1087) has been delivered via malicious email attachments. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) has spread through emails with malicious links. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) is distributed in phishing emails containing links to distribute malicious VBS or MSI files. [DarkGate](https://attack.mitre.org/software/S1111) uses applications such as Microsoft Teams for distributing links to payloads. |

## What to collect so you can see it

- Application Log Content
- Process Creation
- File Creation
- Logon Session Creation

## The different ways

- **Spearphishing Attachment** (T1566.001): Attackers may send spearphishing emails with a malicious attachment in an attempt to gain access to victim systems.
- **Spearphishing Link** (T1566.002): Attackers may send spearphishing emails with a malicious link in an attempt to gain access to victim systems.
- **Spearphishing via Service** (T1566.003): Attackers may send spearphishing messages via third-party services in an attempt to gain access to victim systems.
- **Spearphishing Voice** (T1566.004): Attackers may use voice communications to ultimately gain access to victim systems.

## Where it has shown up

- [AppleJeus](https://attack.mitre.org/groups/G1049) has used spearphishing emails to distribute malicious payloads.
- [Axiom](https://attack.mitre.org/groups/G0001) has used spear phishing to initially compromise victims.
- [GOLD SOUTHFIELD](https://attack.mitre.org/groups/G0115) has conducted malicious spam (malspam) campaigns to gain access to victim's machines.

## How you would notice

- **Windows:** Unusual inbound email activity where attachments or embedded URLs are delivered to users followed by execution of new processes or suspicious document behavior. Detection involves correlating email metadata, file creation, and network activity after a phishing message is received.
- **Linux:** Monitor for malicious payload delivery through phishing where attachments or URLs in email clients (e.g., Thunderbird, mutt) result in unusual file creation or outbound network connections. Focus on correlation between mail logs, file writes, and execution activity.
- **macOS:** Detection of phishing through anomalous Mail app activity, such as attachments saved to disk and immediately executed, or Safari/Preview launching URLs and files linked from email messages. Correlate UnifiedLogs events with subsequent process execution.

## What helps

- **Antivirus/Antimalware:** Anti-virus can automatically quarantine suspicious files.
- **Audit:** Perform audits or scans of systems, permissions, insecure software, insecure configurations, etc. to identify potential weaknesses.
- **Network Intrusion Prevention:** Network intrusion prevention systems and systems designed to scan and remove malicious email attachments or links can be used to block activity.
- **Restrict Web-Based Content:** Determine if certain websites or attachment types (ex: .scr, .exe, .pif, .cpl, etc.) that can be used for phishing are necessary for business operations and consider blocking access if activity cannot be monitored well or if it poses a significant risk.
- **Software Configuration:** Use anti-spoofing and email authentication mechanisms to filter messages based on validity checks of the sender domain (using SPF) and integrity of messages (using DKIM). Enabling these mechanisms within an organization (through policies such as DMARC) may enable recipients (intra-org and cross domain) to perform similar message filtering and validation.
- **User Training:** Users can be trained to identify social engineering techniques and phishing emails.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1566](https://attack.mitre.org/techniques/T1566) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | File Analysis, Platform Monitoring, Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | [Phishing](https://atlas.mitre.org/techniques/AML.T0052) |
| **Platforms** | Identity Provider, Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
