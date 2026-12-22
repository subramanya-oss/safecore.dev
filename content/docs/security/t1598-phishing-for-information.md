---
title: Phishing for Information
subtitle: They trick people into handing over information.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
mail:a friendly question
people:you answer
list:they learn
:::

## How it works

Attackers may send phishing messages to elicit sensitive information that can be used during targeting. Phishing for information is an attempt to trick targets into divulging information, frequently credentials or other actionable information. Phishing for information is different from [Phishing](/docs/security/t1566-phishing) in that the objective is gathering data from the victim rather than executing malicious code.

All forms of phishing are electronically delivered social engineering. Phishing can be targeted, known as spearphishing. In spearphishing, a specific individual, company, or industry will be targeted by the attacker. More generally, attackers can conduct non-targeted phishing, such as in mass credential harvesting campaigns.

::: details The longer story
Attackers may also try to obtain information directly through the exchange of emails, instant messages, or other electronic conversation means. Victims may also receive phishing messages that direct them to call a phone number where the attacker attempts to collect confidential information.

Phishing for information frequently involves social engineering techniques, such as posing as a source with a reason to collect information (ex: [Establish Accounts](/docs/security/t1585-establish-accounts) or [Compromise Accounts](/docs/security/t1586-compromise-accounts)) and/or sending multiple, seemingly urgent messages. Another way to accomplish this is by [Email Spoofing](/docs/security/t1684-social-engineering) the identity of the sender, which can be used to fool both the human recipient as well as automated security tools.

Phishing for information may also involve evasive techniques, such as removing or manipulating emails or metadata/headers from compromised accounts being abused to send messages (e.g., [Email Hiding Rules](/docs/security/t1564-hide-artifacts)).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: a friendly question"]) --> B["you answer"]
    B --> C["they learn"]
    B -. "you can notice it in" .-> D[/"Network Traffic Content"/]
    A -. "you can limit it with" .-> E{{"Software Configuration"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can send phishing emails containing malicious links designed to collect users’ credentials. |
| [evilginx2](https://attack.mitre.org/software/S9003) | Tool | [evilginx2](https://attack.mitre.org/software/S9003) can generate and display phishing URLs including hidden tracking pixels and can also embed URLs within iframes for browser-in-the-browser phishing. |
| [SMOKEDHAM](https://attack.mitre.org/software/S0649) | Malware | [SMOKEDHAM](https://attack.mitre.org/software/S0649) has been delivered via malicious links in phishing emails. |

## What to collect so you can see it

- Network Traffic Content
- Application Log Content
- Network Traffic Flow

## The different ways

- **Spearphishing Service** (T1598.001): Attackers may send spearphishing messages via third-party services to elicit sensitive information that can be used during targeting.
- **Spearphishing Attachment** (T1598.002): Attackers may send spearphishing messages with a malicious attachment to elicit sensitive information that can be used during targeting.
- **Spearphishing Link** (T1598.003): Attackers may send spearphishing messages with a malicious link to elicit sensitive information that can be used during targeting.
- **Spearphishing Voice** (T1598.004): Attackers may use voice communications to elicit sensitive information that can be used during targeting.

## Where it has shown up

- [APT28](https://attack.mitre.org/groups/G0007) has used spearphishing to compromise credentials.
- [Kimsuky](https://attack.mitre.org/groups/G0094) has used tailored spearphishing emails to gather victim information including contat lists to identify additional targets.
- [Moonstone Sleet](https://attack.mitre.org/groups/G1036) has interacted with victims to gather information via email.

## How you would notice

- **PRE:** Monitor and analyze traffic patterns and packet inspection associated to protocol(s) that do not follow the expected protocol standards and traffic flows (e.g extraneous packets that do not belong to established flows, gratuitous or anomalous traffic patterns, anomalous syntax, or structure). Consider correlation with process monitoring and command line to detect anomalous processes execution and command line arguments associated to traffic patterns (e.g. monitor anomalies in use of files that do not normally initiate connections for respective protocol(s)). Depending on the specific method of phishing, the detections can vary. Monitor for suspicious email activity, such as numerous accounts receiving messages from a single unusual/unknown sender. Filtering based on DKIM+SPF or header analysis can help detect when the email sender is spoofed. When it comes to following links, monitor for references to uncategorized or known-bad sites. URL inspection within email (including expanding shortened links) can also help detect links leading to known malicious sites. Monitor social media traffic for suspicious activity, including messages requesting information as well as abnormal file or data transfers (especially those involving unknown, or otherwise suspicious accounts). Monitor call logs from corporate devices to identify patterns of potential voice phishing, such as calls to/from known malicious phone numbers. Monitor network data for uncommon data flows. Processes utilizing the network that do not normally have network communication or have never been seen before are suspicious.

## What helps

- **Software Configuration:** Use anti-spoofing and email authentication mechanisms to filter messages based on validity checks of the sender domain (using SPF) and integrity of messages (using DKIM). Enabling these mechanisms within an organization (through policies such as DMARC) may enable recipients (intra-org and cross domain) to perform similar message filtering and validation.
- **User Training:** Users can be trained to identify social engineering techniques and spearphishing attempts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1598](https://attack.mitre.org/techniques/T1598) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
